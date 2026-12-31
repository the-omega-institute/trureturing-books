# Vacuum polarization of the ordered five-step Weyl field {#sec-ou-apph-native-weyl-quantum-response}

On a four-torus with at least one antiperiodic fermion direction, which geometry does the ordered five-step Weyl vacuum induce on a weak external gauge field? Can the six coordinate plaquettes absorb its local divergence? **The logarithm has the Weyl and flat Regge metric. The six plaquettes cannot absorb it.** In chain coordinates the negative logarithm of the vacuum contributes a positive semidefinite logarithmic Hessian with a mixed entry between the $12$ and $13$ planes. Every choice of scalar plaquette stiffnesses gives zero in that entry. The effect survives on the physical quotient.

We differentiate the complex amplitude before averaging, at identity links and a parallel Higgs direction. With the prescribed Higgs alignment and Kato transport, the phase of the amplitude has zero first and second variations there. All three poles contribute with the same sign even though the grid misses their centers. Their shifted boundary conditions can still be distinguished in the finite part.

## 1. The result and its normalization {#sec-ou-apph-native-response-result}

Take a rectangular four-torus of fixed commensurate periods $b_i>0$, sites $x=hm$, $N_i=b_i/h\in\mathbb N$, $N_i\ge5$, and let $h\downarrow0$. Let $e_i$ be the coordinate vectors and $e^i$ the dual covectors. We write both in component columns. Put $\mathcal V=\prod_i b_i$, $s=(1,1,1,1)^{\mathsf T}$ and

$$
 g=I-ss^{\mathsf T}/5,\quad G=g^{-1}=I+ss^{\mathsf T},\quad
 E=g^{1/2},\quad M=E^{-\mathsf T}=G^{1/2},\quad
 K(k)=|Mk|^2G-(Gk)(Gk)^{\mathsf T}.
 \tag{1}
$$

Use Hermitian block generators $X$ with $\operatorname{tr}_D X=0$ on $D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$, so $iX$ belongs to the Lie algebra of $G_6=S(U(3)\times U(2))$. In $R_{16}=D^*\oplus\Lambda^2D\oplus\mathbf1$ use

$$
 B(X,Y)=\operatorname{tr}_{16}(X_{16}Y_{16})=4\operatorname{tr}_D(XY).
 \tag{2}
$$

Here $X_{16}$ is the Hermitian generator. Indeed the eigenvalues contributed by the first two summands are $-x_i$ and $x_i+x_j$ for $i<j$. Summing their squares using $\sum x_i=0$ and polarizing gives (2). Thus $B$ is positive definite on real generators. For fundamental color and weak generators of trace square $1/2$ the squared norms are both $2$. For $Y_6=\operatorname{diag}(-2,-2,-2,3,3)$, $Y=Y_6/6$ and $T_3+Y$ they are $120,10/3,16/3$, with $T_3$ the weak diagonal $(1/2,-1/2)$. Traceless blocks are orthogonal to the scalar blocks. In species order $(V\otimes W,\Lambda^2V,V^*,W^*,\Lambda^2W,\mathbf1)$ the multiplicities are $(6,3,3,2,1,1)$ and the $Y_6$ charges are $(1,-4,2,-3,6,0)$. The sterile slot gives zero. There is no spin or branch factor in (2).

Use exact links for $\partial+iA$ in a periodic frame, the law of §2 and the relative vacuum $\mathcal W_h$ of §3. Set $n_*=(0,1)^{\mathsf T}$ and
$$
 \Gamma_h(A,n)=-\log\frac{\mathcal W_h(U[A],n)}{\mathcal W_h(I,n_*)},
 \qquad \Gamma_h(0,n_*)=0 .
 \tag{3}
$$
Use the local branch. Differentiate first at $A=0,n=n_*$ in real smooth directions $(A,\xi),(A',\xi')$, with unit-column tangents $\xi,\xi'$, then refine. Expand real components in $e^{ik\cdot x}$, $k_i=2\pi m_i/b_i$ for integral Fourier labels, with coefficients normalized by $1/\mathcal V$. Extend $B$ complex bilinearly when pairing opposite frequencies. Put $\eta_i=e^{2\pi i\omega_i}$ with $\omega_i=0,1/2$ for the common fermion wrap signs. For $l=0,1,-1$ put
$$
 \tau_{l,i}=\omega_i-l N_i/5\pmod1,\qquad
 \mathcal P_\tau=\{(2\pi(m_i+\tau_i)/b_i)_i:m\in\mathbb Z^4\}.
 \tag{4}
$$

::: {.theorem #thm-ou-apph-native-weyl-quantum-response title="Vacuum polarization of the ordered five-step Weyl field" status="written-proof" proof="pf-ou-apph-native-weyl-quantum-response" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4474"}

**Theorem.** Suppose at least one common wrap sign is negative. For any fixed parameters (6) and any prescribed positive radii, the vacuum in (3) is nonzero in a disk of small real amplitudes about the reference field. The disk can be chosen uniformly over bounded smooth families of direction pairs, the allowed signs and all sufficiently fine boxes. The first variation at the reference field vanishes. For every fixed inverse length $\mu>0$ the full complex Hessian there is
$$
\begin{aligned}
 D^2\Gamma_h[(A,\xi),(A',\xi')]
 &=\mathcal V\sum_{k,j,i} B(A_j(-k),A'_i(k))\,\mathcal T_{ji}(k;h)+o(1),\\
 \mathcal T(k;h)
 &=\frac{K(k)}{4\pi^2\sqrt5}
       \left(\log\frac1{h\mu}-\log\frac{|Mk|}{\mu}\right)
       +C(k)+\sum_{l=0,1,-1}\mathcal D_{\tau_l}(k).
\end{aligned}
\tag{5}
$$
At $k=0$ set the whole logarithmic term and $C(0)$ to zero. At the order displayed in (5) only the finite-volume differences $\mathcal D_\tau$ of §7 can contribute there. The real symmetric quadratic polynomial $C$ is given by convergent integrals in §6. It includes the ordered-path contacts and splits into a metric term and the square of a single linear functional of the curl in (31a). All terms are transverse at nonzero $k$. The winding terms are $O_b((1+|k|)^{-2})$ for these periods and twists. Opposite twists give the same winding tensor, so the sum is $\mathcal D_\omega+2\mathcal D_{\tau_1}$ since $2\omega$ is integral.

The error is $O_b(h(1+|\log h|))$ uniformly over these signs and residues for bounded fourth weighted Fourier norms of the potentials (§7.3). This error order is sharp. Appendix A.3 isolates the odd Fourier term responsible for it, with a real sine and cosine test in (A8). The imaginary part of the Hessian on real fields vanishes at every such spacing. No independent column term survives. The broken longitudinal potentials remain in the physical field space.

Equation (5) is a second derivative. The coefficient of $t^2$ on a single direction is half the diagonal evaluation. For $\log\mathcal W_h$ the sign reverses. In the metric volume $dV_g=d^4x/\sqrt5$ the logarithmic Hessian coefficient per $B$ is $1/(4\pi^2)$, or $1/(12\pi^2)$ per branch, multiplying the metric contraction on independent planes. With $\log(1/(h^2|Mk|^2))$ the coefficient halves again. The induced logarithm fixes the cometric (1) up to scale. Its local divergent part is outside the span of the six coordinate-plaquette Hessians even after the common changes of variables of §8. This obstructs both representing it and compensating it in the specified family.

For fully periodic signs the sterile vacuum vanishes identically and (3) is undefined. No uniform nonzero lower bound on the determinant itself, simultaneous finite-amplitude continuum limit, or integration over bosons is asserted.

:::

::: {.proof #pf-ou-apph-native-weyl-quantum-response}

The proof follows Auric and Lexa, *Omega Unification*, [original English text, §1, Theorem, §§2–9 and Appendix A](https://github.com/the-omega-institute/trureturing-books/blob/a9662cc7f99648127ef94423a2a7d1a2ed6cf8c4/books/omega-unification/en/appendix-h-native-weyl-quantum-response.md).

The phase and the physical variables come first. For the determinant calculation we adapt the separation into a momentum integral and a finite-volume difference used by Liu [11, §6 and Appendix D]. Here the two-vertex trace has three singular regions and the closing path is ordered. Subtracting the homogeneous part at each pole gives the logarithm and an integrable second derivative of the remainder. The sum minus the integral then recovers the spin and holonomy dependence. This supplies the quantum tensor needed for the comparison with [5].

## 2. Fields, strict domain and inverse estimates {#sec-ou-apph-native-response-domain}

### 2.1 The fixed law and exact transports {#sec-ou-apph-native-response-law}

On each positive edge use probability Haar on $G_6$ and on each site independent full round probability on $S^3\subset W$, with product $d\lambda$. Write $\phi_x=r_x n_x$ for arbitrary prescribed $r_x>0$. All phases of $n_x$ are retained. The link $U_{xy}=(A_{xy},B_{xy})$ transports from $y=x+he_i$ to $x$. Use its inverse on reversal. The two defects are
$$
 \epsilon_\square=\|(D^*\oplus\Lambda^2D)(U_\square)-I\|_{\rm HS},
 \qquad d_e=\|n_x-B_{xy}n_y\|,\qquad \delta=\max_e d_e ,
$$
with unnormalized Hilbert–Schmidt norm and each coordinate square counted once. There is no spin sign in either defect.

In the notation of [1, (5)–(8), Theorem 1], let $c_0$ be the minimum of the free Wilson length in (9) below. Take
$$
\begin{aligned}
 &0<c\le c_0,\quad N_*=\lceil32\pi/c\rceil,\quad g_0=c/2,\quad
 0<a_0\le c/(48N_*),\quad 0<d\le g_0/8,\\
 &L_0=252,\quad u(t)=t-\log(1+t),\quad C_0=u(L_0),\quad
 w_\nu(t)=(1-u(t)/C_0)_+^\nu,\\
 &0<\alpha,\beta<\infty,\qquad p=\alpha\beta,\qquad
 e^{-\beta S}=\prod_\square w_p(L_0\epsilon_\square/a_0)
                 \prod_e w_p(L_0d_e/d),\qquad
 d\mu_p=Z_p^{-1}e^{-\beta S}d\lambda .
\end{aligned}
\tag{6}
$$
Here the positive part is taken before exponentiation, $a_0$ is a cutoff distinct from $h$, and $Z_p$ is the integral of the weight. Fix these parameters through refinement. For the variables $(U,n)$, [1, Theorem 1, §2.5] proves bosonic reflection positivity for two site planes at every $p>0$ and for a reflection involving a link plane at $p\ge63$, including equality. Reflecting the columns $\phi$ directly requires radii invariant under that reflection. The response uses only $p>0$. Sharpness of the link-plane bound remains open in [1].

Since $u'(t)=t/(1+t)$ the density is positive precisely at $\epsilon_\square<a_0,\ d_e<d$ everywhere. The support is the closure of that open set by full support of each factor. At equality the action is infinite, even at an attainable boundary point. Identity links with $n_*$ have positive-density neighborhoods, and a weak link $-I$ with constant columns has a zero-density neighborhood, giving $0<Z_p<1$. The weight depends on directions, including their relative phases, and is independent of all positive radii. A zero radius, cutoff or power is outside (6).

For the smooth connection the link is $U(h)$ with
$$
 U(0)=I,\qquad U'(v)=U(v)i A_i(x+ve_i).
 \tag{7}
$$
It stays in the group by unitarity, block preservation and zero total trace. For a site transformation $k_x$, links transform by $k_xU_{xy}k_y^{-1}$ and columns by $W(k_x)$. Differentiating $U(v)f(x+ve_i)$ inserts $\nabla_i=\partial_i+iA_i$. Multiplication of the four transported Taylor expansions on a square gives $I+h^2[\nabla_i,\nabla_j]+O(h^3)$, since the two first-order steps cancel their reverses and the two orders of the mixed derivatives enter with opposite signs. The column defect is $h\|\nabla_i^W n\|+O(h^2)$. Thus fixed smooth fields lie strictly inside for small $h$, uniformly on bounded smooth sets. For the variations one may normalize $n_*+t\xi+t'\xi'$ to length one, with $\operatorname{Re}(n_*^\dagger\xi)=\operatorname{Re}(n_*^\dagger\xi')=0$.

### 2.2 Spectrum and sampling {#sec-ou-apph-native-response-spectrum}

Use counting measure and the usual Pauli matrices $X,Y,Z$ in spin formulas. The data of [2, H.4.2], [3, (1)–(4)] and [4, (8)–(12)] are
$$
\begin{aligned}
 (\gamma_1,\ldots,\gamma_4)&=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4=-Z\otimes Z,\qquad
 \gamma(u)=\sum_i\gamma_i u_i,\quad v_i=\gamma(Ee_i),\quad v_5=-\sum_{i=1}^4 v_i,\\
 (T_i f)(hm)&=\eta_i^{\mathbf1_{m_i=N_i-1}}R_{16}(U_{x,i})f(x+he_i),
 \quad 1\le i\le4,\qquad T_5=(T_1T_2T_3T_4)^\dagger,\\
 H&=\tfrac{61}{40}\chi+\sum_{j=1}^5
       \left(\tfrac12\chi(v_j-I)T_j+\mathrm{h.c.}\right),\\
 \varepsilon&=\operatorname{sign}H,\qquad D_{\rm ov}=1+\chi\varepsilon,\qquad
 P=(1+\varepsilon)/2,\qquad Q=(1+\chi)/2 .
\end{aligned}
\tag{8}
$$
Thus $5-139/40=61/40$ on every slot, including the free singlet. All wrap signs in the closing path are induced. Endpoint cancellation gives covariance. In formulas for the free symbol write $\theta_5=-\sum_{i=1}^4\theta_i$ and
$$
\begin{aligned}
 b(\theta)&=61/40-\sum_{j=1}^5\cos\theta_j,\qquad f(\theta)=\sum_{j=1}^5 v_j\sin\theta_j,\\
 H(\theta)&=\chi(b+if),\quad H(\theta)^2=\rho(\theta)^2 I,\quad
 \rho^2=b^2+\sum_{j=1}^5(\sin\theta_j-\bar s)^2,\\
 \bar s&=\tfrac15\sum_{j=1}^5\sin\theta_j,\qquad
 D_0(\theta)=1+(b+if)/\rho,\qquad c_0=\min_{\mathbb T^4}\rho .
\end{aligned}
\tag{9}
$$
The five Clifford vectors have Gram entries $\delta_{ij}-1/5$ by $E^2=g$ and closure. This proves the square. At $f=0$ the sines agree. With $j$ supplementary angles to a principal $\varphi\in[-\pi/2,\pi/2]$, closure requires $(5-2j)\varphi+j\pi=0\bmod 2\pi$. The cosine sum is at most one for $j\ge2$ and $3/2$ for $j=1$. For $j=0$ the angles are $0,\pm2\pi/5$ with cosine sums strictly above $61/40$. Hence $c_0>0$. On the whole support, [1, §2.2, (13)–(14)] gives the stronger input $1/1000<c_0\le1/40$, absolute Wilson gap $>g_0$ on the charged blocks and the path bound used in §3. Its hypotheses are exactly (6), the real common signs, the boxes above and (8) on those two blocks. The singlet uses (9).

The free kinetic singular values are $\sqrt{2+2b/\rho}$. They vanish exactly at $\theta_l=(2\pi l/5)s$ for $l=0,\pm1$. There $P=1-Q$ and there are two light columns and two independent rows per slot. Each free momentum block of $H$ is traceless by the Clifford relations, so $P$ always has free rank two per slot and momentum. Near a center,
$$
 D_0(\theta_l+u)=i z_l\gamma(Mu)+O(|u|^2),
 \qquad z_l=\frac{\cos(2\pi l/5)}{5\cos(2\pi l/5)-61/40}>0 .
 \tag{10}
$$
Indeed $v_i-v_5=\gamma(E(I+ss^{\mathsf T})e_i)=\gamma(Me_i)$, and $b/\rho$ has no linear term there. The projected symbol is $i z_l Q\gamma(Mu)|_{1-Q}$ by $D_{\rm ov}P=QD_{\rm ov}=2QP$. Its squared singular values are $z_l^2 |Mu|^2$. In the column order $00,11$ and row order $01,10$ the rows of $Q\gamma(w)|_{1-Q}$ are $(w_3+iw_4,w_1-iw_2)$ and $(w_1+iw_2,-w_3+iw_4)$, giving determinant $-|w|^2$. Thus the same oriented frame, with $\det M=\sqrt5$, and the same chirality occur three times. This recovers [5, (B1)–(B5)]. With counting measure, $h^{3/2}$ per smooth row and column gives coefficient $z_l$ in $d^4x$ since $D_{\rm ov}$ supplies $h$ in (10). Constant normalizations cancel from (3).

The free grid obeys $e^{iN_i\theta_i}=\eta_i$. Accordingly $(\theta-\theta_l)/h$ runs locally over (4). A negative sign in any coordinate puts that component of every $\tau_l$ at least $1/10$ from an integer. By (10) and compactness the least singular value of $D_0$ is bounded below pointwise by a positive constant times angular distance to the three centers. Thus on the sampled grid it is at least $c_b h$ for some $c_b>0$ independent of the nonperiodic spin choice and the residues.

For $\|A\|_\infty$ measured in the four represented generators, (7) changes each shift from free by at most $h\|A\|_\infty$. Telescoping the closing product and using (8) gives $\|H-H_{\rm free}\|\le16h\|A\|_\infty$. On a fixed contour enclosing the positive spectrum and separated from both signs, the resolvent identity for $P=\oint(z-H)^{-1}dz/(2\pi i)$ gives $\|D_{\rm ov}-D_{\rm free}\|\le C_b h\|A\|_\infty$. Such a contour exists for fine boxes by $c_0>0$ and the bounded hopping norms. Taking $C_b\|A\|_\infty<c_b/2$ proves invertibility and $\|(D_{\rm ov}/h)^{-1}\|\le2/c_b$. This holds with strict support for small amplitudes on fixed bounded smooth sets, uniformly on fine boxes. It also holds at each individual box in a possibly smaller neighborhood by continuity.

The continuum free operators $i z_l\gamma(Mq)$ on (4) have bounded inverses by the same fractional separation. No inverse estimate at a general continuum background is used. These kinetic estimates are separate from the Wilson gap.

For example, for any bounded family of pairs of smooth directions in §1, normalize the column as in §2.1 and take a disk in $(t,t')$ about zero so that $C_b\|t A+t'A'\|_\infty<c_b/2$ throughout. Its radius can be chosen independently of all sufficiently small $h$ and all the stated spin choices. The uniform bounds in §2.1 ensure strict support there. The path in (12) is also gapped directly on this disk, since $\delta=O(h)$ and the shift estimate above along with the path estimate in §3.2 gives a uniform positive lower bound for small $h$.

The least singular value of the Weyl restriction is at least that of the full operator, because $D_{\rm ov}P=Q D_{\rm ov}$ and the frames are isometries. Nonvanishing on the disk gives a smooth branch of (3) by lifting to the logarithm from its specified value at the center. This does not require the image to stay in a fixed slit plane as the volume in lattice sites grows.

## 3. The vacuum, its phase and its Ward identity {#sec-ou-apph-native-response-phase}

### 3.1 Which scalar is differentiated? {#sec-ou-apph-native-response-extraction}

Use $\det Q\otimes(\det P)^*$, with projectors also denoting their images. Order $D^*,\Lambda^2D,\mathbf1$ and take the fixed free paired volume on the last summand. In orthonormal column frames $p_F,q_F$ of $P,Q$ set $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$, where the linear dual takes value one on its frame. For $n_P=\operatorname{rank}P$, $m_Q=32\prod_i N_i$, take independent odd coordinates $\vartheta=(c_1,\ldots,c_{n_P},\bar c_1,\ldots,\bar c_{m_Q})$ in that order. The columns and rows are $p_F c,\bar c q_F^\dagger$. With the unit $\sigma$ below the vacuum is the ordered coefficient
$$
 \mathcal W_h=\frac{e_F}{\sigma}
 [\vartheta_1\cdots\vartheta_{n_P+m_Q}]
 \exp(-\bar c D_L c),\qquad D_L=q_F^\dagger D_{\rm ov}p_F .
 \tag{11}
$$
For equal ranks this gives $(-1)^{m_Q(m_Q-1)/2}(e_F/\sigma)\det D_L$. Each diagonal pair contributes $c_i\bar c_i$ times its entry, and collecting columns gives the sign, here $+1$. Under $p_F\mapsto p_F A_0,\ q_F\mapsto q_F B_0$ the coefficient gains $\det A_0/\det B_0$ and the frame gains its inverse. Permuting to the species order $(V\otimes W,\Lambda^2V,V^*,W^*,\Lambda^2W,\mathbf1)$ permutes both the wedges and the variables.

For independent odd sources on the left insert $\exp(\sum s_i\vartheta_i)$ and move external symbols left before extraction. The coefficient at increasing $s_I$ replaces the bracket in (11) by
$$
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\vartheta_{I^c}]\exp(-\bar c D_L c).
$$
This follows by expanding the product of $1+s_i\vartheta_i$ and restoring order. Under $\vartheta=T_0\vartheta'$ the source row becomes $sT_0$. A source written to the right of an odd row acquires a minus sign when moved to the left.

In singular frames of rank $r$ each positive pair gives $1-\sigma_i\bar c_i c_i$, $\sigma_i>0$. The $n_P-r$ null columns in $P\cap\ker Q$ and $m_Q-r$ null rows identified with $Q\cap\ker P$ all need insertion, since the map is twice the projection. Each positive pair is either supplied in full or left to the exponential. Thus the least degree is $n_P+m_Q-2r$ and inserting just the null variables gives modulus $\prod_{i=1}^r\sigma_i$. The top source survives, whereas the vacuum requires $n_P=m_Q=r$. These are the conventions of [2, H.4.1–2, H.4.5] and [4, (11)–(13)]. No sourced coefficient replaces a vanishing vacuum.

In particular, in a species basis the number of inserted columns minus rows is the rank of $P$ minus the rank of $Q$ in that species whenever the coefficient is nonzero. With ambient sources the restrictions are by $p_F$ on columns and $q_F^\dagger$ on rows, so all independent frame sources are reachable by the isometries. The even total rank follows from the pairing and transport in §3.2, so odd moments vanish. No mirror variables are integrated in (11).

Invertible $D_{\rm ov}$ bijects $P$ with $Q$ and their complements by intertwining, proving nonvanishing of (11) on the neighborhood of §2. Conversely a nonzero (11) implies equal ranks and $Q\cap\ker P=0$. The complementary block $2(1-Q)|_{1-P}$ therefore has zero kernel and equal dimensions, so the full operator is invertible too.

With periodic signs the origin is always sampled and the other centers occur exactly when $5\mid N_i$ for every $i$. Each sampled center gives two null columns and two null rows already on the free sterile slot. This persists there at every field. The nonperiodic estimate is local in amplitude. For example take the constant color entries $(-2\pi\omega_i/b_i,2\pi\omega_i/b_i,0)$ along direction $i$, with weak block zero and $n=n_*$. A color weight in $V\otimes W$ then cancels every twist on a mode, giving a zero at strict support despite a Wilson gap. All plaquettes and Higgs mismatches are trivial.

### 3.2 The fixed section {#sec-ou-apph-native-response-section}

We spell out the construction of [6, proof §§4–5], [3, §§1–4] since changing its phase would change (11). Write $\mathscr R$ for the full site representation. Set
$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\quad
 a_x=(I_3,S(n_x)^{-1}),\quad F_0=\mathscr R(a^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy}S(n_y),\\
 U'_t(xy)&=(A_{xy},\exp(t\log S(B'n_*))\operatorname{diag}(\det B',1)),
 \quad 0\le t\le1.
\end{aligned}
\tag{12}
$$
Use the principal logarithm. The unique special unitary with second column $z$ is $S(z)$, and $\|I-S(B'n_*)\|=d_e\le d<1$. The initial links fix $n_*$, and the final ones are the aligned input. The minimum absolute Wilson eigenvalue on the charged path exceeds $g_0-4d(1+\sqrt{1-d^2/4})>0$ by [1, (14)], even for $8d=g_0$ since $d>0$. For the weak change from the final link the chord is at most $\delta$. Only $W^*$ and $V\otimes W$ change. Grouping consecutive steps in pairs bounds the fifth change by $4\delta\sqrt{1-\delta^2/4}$, since two chords of length $\le\delta$ subtend at most $4\arcsin(\delta/2)$ in the real unit sphere. Each hopping pair costs at most its shift change by diagonalizing $v_i$ with eigenvalues $\pm2/\sqrt5$ after multiplying on the left by $\chi$. This explains the strict margin. The interpolation need not lie in the probability support.

At $t=0$ the group is reduced to $H_2=\{(A_0,\operatorname{diag}((\det A_0)^{-1},1)):A_0\in U(3)\}$. Write $F=V\oplus(\det V)^{-1}$, so $D=F\oplus\mathbb C n_*$. Exchange $F^*$ and $F\wedge n_*$ by Hermitian duality and its inverse, conjugate the dual singlet and the sterile singlet, and on $\Lambda^2 F$ set
$$
 u\wedge j_m v=\langle v,u\rangle\operatorname{vol}_F .
$$
The product is linear in its second slot and the ordered unit volume is invariant. Complementary pairs exchange with positive sign on double application. These maps give a residual-equivariant antiunitary involution $j_m$. Exactly $\gamma_2,\gamma_4$ are imaginary, so $j_s=\gamma_2\gamma_4\,\mathrm{conj}$ commutes with the Clifford matrices and squares to $-I$. Thus $J=j_s\otimes j_m$ preserves $P_0=P(U'_0)$ and $Q$, using common real signs and mass.

Use the unit wedges $p_0,q_0$ of paired bases $u_1,Ju_1,\ldots$ in those spaces. Indeed $u\perp Ju$, the remaining orthogonal space is invariant and a paired unitary has determinant one by conjugate eigenvalue pairing and even real eigenspaces. Projecting and orthonormalizing in pairs works smoothly locally. Each pair contributes $2\operatorname{Re}\langle u,du\rangle=0$ to the determinant connection, even when the initial links vary. Put
$$
 \dot K_t=[\dot P_t,P_t]K_t,\quad K_0=I,\quad P_t=P(U'_t),
 \qquad p_1=(\bigwedge^{\rm top}K_1|_{P_0})p_0,\qquad
 \sigma=F_0\cdot(q_0\otimes p_1^\vee).
 \tag{13}
$$
The generator is skew-Hermitian, $P_t\dot P_tP_t=0$ and $[[\dot P_t,P_t],P_t]=\dot P_t$. Thus $K_t$ transports the subspaces unitarily and in parallel. The contour formula and the finite linear equation give smooth dependence. Under a site change $k$ the new alignment satisfies $a'k=r a$ with $r$ in the residual group and weak block $\operatorname{diag}(\det W(k_x),1)$. It conjugates the exponential in (12) at its receiving site and intertwines the whole path. Pairing and uniqueness of transport give equivariance of $\sigma$ including stabilizers. For a nonperiodic spin structure at the reference point the kinetic isomorphism also intertwines $J$. Its unitary polar part takes paired bases to paired bases, so (11) is positive there. The nonzero fixed sterile factor cancels in (3).

### 3.3 Derivatives of the complex vacuum {#sec-ou-apph-native-response-derivatives}

Let $\nabla\sigma=ij\sigma$ for the relative determinant connection induced by $Q\,d,P\,d$. For a direction $\partial$, one has
$$
\begin{aligned}
 ij(\partial)&=-\operatorname{Tr}(P_1 F_0^\dagger\partial F_0)
 -\int_0^1\operatorname{Tr}\big(P_t[\dot P_t,\partial P_t]\big)\,dt,\\
 \partial\log\mathcal W_h
 &=\operatorname{Tr}\big(Q(\partial D_{\rm ov})D_{\rm ov}^{-1}\big)-ij(\partial).
\end{aligned}
\tag{14}
$$
For the first line the determinant connection in a frame $Z$ is $\operatorname{Tr} Z^\dagger dZ$, with curvature $\operatorname{Tr} P\,dP\wedge dP$ for $P=ZZ^\dagger$. In differentiating the frame form the part with $ZZ^\dagger$ inserted is a trace of a commutator, and $(1-P)dZ=dP\,Z$ gives the rest. In (13) the time component vanishes, as does the initial field component. Integrate the curvature in time, dualize and undo alignment. The $Q$ frame term vanishes because each site action has determinant one there, by $(\det D)^{-1}=(\det D)^4=1$ on the two charged summands. This gives [3, (6)]. In the second line, differentiating $\det D_L$ gives the displayed kinetic trace plus $\operatorname{tr} p_F^\dagger\partial p_F-\operatorname{tr} q_F^\dagger\partial q_F$ by intertwining. Differentiating the volume ratio cancels the frame traces and subtracts $ij$.

For any Hermitian site generator $\lambda$ let $Z_\lambda=\mathscr R_*(i\lambda)$. The joint tangent is
$$
 \delta_\lambda U_{xy}=i\lambda_x U_{xy}-U_{xy}i\lambda_y,\qquad
 \delta_\lambda n_x=i(\lambda_x)_W n_x .
$$
Equivariance gives $ij(\delta_\lambda)=\operatorname{Tr}((Q-P)Z_\lambda)$. The kinetic trace in (14) is the same by $\delta_\lambda D_{\rm ov}=[Z_\lambda,D_{\rm ov}]$. Thus the joint Ward identity is $\delta_\lambda\log\mathcal W_h=0$ wherever (14) is used. The undivided (11) is invariant even at a zero. For (7) the corresponding connection variation is $-\partial_i\lambda+i[\lambda,A_i]$.

We next evaluate the phase on the fixed slice $n=n_*$. Here $F_0=I$, and at identity links the path is constant. A first variation of the path projector is a sum of terms with one anti-Hermitian internal insertion. This follows by differentiating (12) in the real tangent space, then the shifts and the resolvent. The differentiated time tangent at the reference point has the same one-insertion form. A second variation of the physical links gives ordered pairs of insertions, possibly also a single Lie algebra insertion in nonlinear coordinates.

In the real site basis the free spin-site factors commute with $j_s$ acting with site conjugation. This holds for the signed shifts, $H,\chi,Q$, the free projectors and the kinetic inverse. It holds for the spin-site coefficients of the differentiated sign with internal insertions separated out. Indeed the marked hops have real site matrices and spin coefficients built from (8), including a real minus sign on reversing an infinitesimal link. On a conjugation-symmetric contour conjugation interchanges resolvents at $z,\bar z$ and reverses the contour together with the sign of $i$. Consequently each such spin-site trace is real. For internal insertions $\operatorname{tr}_{16} iX_{16}=0$, and $\operatorname{tr}_{16}(iX_{16}iY_{16})=-B(X,Y)$ is real in either order. This argument concerns real fields, before splitting into complex Fourier modes.

It follows that the kinetic trace in (14) vanishes at the origin and its first variation is real, including the inverse derivative and the contact. The curvature integral there is zero. Since $\dot P_t=0$ along the reference path, the first variation of that integral involves only
$$
 \operatorname{Tr}\big(P_{\rm free}[\partial'\dot P_t,\partial P_t]\big)
$$
evaluated on that path. This trace is real by the two-insertion argument and purely imaginary by Hermiticity and cyclicity. It vanishes. Hence the first variation of the vacuum logarithm is zero and its Hessian is real on this slice. No anomaly cancellation assumption supplies this conclusion. For example the local cubic trace does cancel, since $\sum_{i<j}(x_i+x_j)^3=\sum_i x_i^3$ for five traceless weights and the dual negates the cube. That identity alone gives neither (13) nor this calculation.

For invertible $D_{\rm ov}$ one also has
$$
 \log|\mathcal W_h|=\tfrac14\operatorname{Tr}\log(D_{\rm ov}^\dagger D_{\rm ov})
                  =\tfrac12\log\det D_{\rm ov}.
 \tag{15}
$$
Indeed $D_{\rm ov}$ is one plus a unitary, normal and $\chi D_{\rm ov}\chi=D_{\rm ov}^\dagger$. Its nonreal eigenvalues pair by $\chi$ with zero trace of $\chi$ on each pair of eigenspaces. The only remaining eigenvalue can be $2$, and there $\operatorname{tr}\chi=0$ too by the total trace. Thus the positive matrix $D_{\rm ov}D_{\rm ov}^\dagger$ has half its log trace on $Q$, where it represents $D_L D_L^\dagger$. The full determinant is positive. This proves (15). The phase calculation is what allows use of (15) for the complex Hessian.

For varying columns use the exact field-dependent alignment (12). At the reference point its link tangent differs from the original by a gradient. The determinant in (15) is gauge invariant in the links alone. At a stationary point its Hessian kills every infinitesimal gauge tangent in either argument, by differentiating the gauge identity and using stationarity on the derivative of the tangent. Thus the alignment gradients drop out, and its second derivatives multiply a vanishing first variation. This uses the full equivariance with the return frame in (14), including for the direction $i n_*$. It proves the asserted real Hessian on all joint tangents and **fixed-column transversality at this vacuum**.

One can also check the first line of (14) directly. In the returning frame $F_0^\dagger\partial F_0$ and its field derivative are represented site Lie algebra elements, of internal trace zero. The remaining frame variation is the trace of $\partial' P_1$ times $F_0^\dagger\partial F_0$, real by the two-insertion argument and purely imaginary by adjunction. The same reasoning applies to the curvature on the aligned path, since its first variations are still single insertions. Thus the current and its first derivative vanish at this point on joint tangents.

### 3.4 The physical variables {#sec-ou-apph-native-response-quotient}

Write $A_i^h(x)=\int_0^1 A_i(x+uhe_i)\,du$, $\Delta_i f=(f(x+he_i)-f(x))/h$ and $\mathcal B X=iX_W n_*$. Then $\dot U_{x,i}=ih A_i^h$ at zero and
$$
 (A_i^h,\xi)\longmapsto(A_i^h-\Delta_i\lambda,\xi+\mathcal B\lambda).
 \tag{16}
$$
The traceless weak generators already map onto the real three-dimensional tangent via their complex off-diagonal entry and real diagonal. Put $\mathfrak u=\ker\mathcal B$, $\mathfrak b=\mathfrak u^{\perp_B}$ of dimensions nine and three, and $J_{\mathcal B}=(\mathcal B|_{\mathfrak b})^{-1}$. Taking $\lambda=-J_{\mathcal B}\xi$ represents the orbit with zero column tangent, broken components $(A_i^h)_{\mathfrak b}+\Delta_i J_{\mathcal B}\xi$ and unbroken components modulo unbroken gradients. The constant stabilizer $H_2$ acts by simultaneous conjugation. This is the tangent description at a point with stabilizer.

Explicitly the orthogonal decomposition for (2) is given by
$$
 \mathfrak u=\{\operatorname{diag}(H_{\rm c},-\operatorname{tr}H_{\rm c},0): H_{\rm c}=H_{\rm c}^\dagger\},
 \quad
 X(z,t)=(-t I_3/4)\oplus
   \begin{pmatrix}-t/4&z\\\bar z&t\end{pmatrix}
 \ \in\mathfrak b .
$$
Here $H_{\rm c}$ is a color matrix and $z\in\mathbb C,\ t\in\mathbb R$ parametrize the whole complement, by the trace constraint, orthogonality and dimension. In particular $T_3+Y\in\mathfrak u$. On the complement $B(X,X)=8|z|^2+5t^2$ while $\|\mathcal B X\|^2=|z|^2+t^2$, since $\mathcal B X=i(z,t)^{\mathsf T}$.

Use link midpoint phases $e^{ik\cdot(x+he_i/2)}$. Differences then multiply by $i\widehat k_i$, $\widehat k_i=2\sin(hk_i/2)/h$, and the link average multiplies by $\operatorname{sinc}(hk_i/2)$, with $\operatorname{sinc} z=\sin z/z$ and value one at zero. Hence a smooth gradient maps exactly to the lattice gradient. At a nontrivial lattice character the unbroken space is divided by $\widehat k\otimes\mathfrak u$, complexified. The broken space retains all four components per generator. Its longitudinal components are null for the fermion Hessian by §3.3 but are physical in (16). At the trivial character no constant potential is an infinitesimal periodic gradient. Representative shifts by $2\pi/h$ carry the corresponding midpoint signs. This agrees with [5, (A5)–(A8)].

## 4. The exact trace and its three singular parts {#sec-ou-apph-native-response-trace}

### 4.1 Vertices for the ordered path {#sec-ou-apph-native-response-vertices}

For directions labeled $1,2$ write $D_a,D_{12}$ for derivatives of $D_{\rm ov}$ at the free field and $S_0=D_{\rm free}^{-1}$. By (14)–(15) the exact answer is
$$
 D^2\Gamma_h[1,2]=\tfrac12\operatorname{Tr}
       (S_0D_1S_0D_2-S_0D_{12}) .
 \tag{17}
$$
One obtains the relative minus sign by differentiating the inverse. The factor $1/2$ accounts for independent Weyl rows and columns. All derivatives of the projectors are included. In particular a second derivative of a source frame cannot supply a vacuum term, since the source degree is preserved by the linear pullbacks and (11) takes degree zero in the sources.

Here are explicit rules for every matrix element of (17). Work at unit step in the variables $m$, use incoming character $e^{iu\cdot m}$, and strip one factor $h$ per external leg. After taking the internal trace we can use scalar insertions of unit charge. Indeed each order of the two generators gives (2), and all zero-field factors are internal identities. This applies even to two different noncommuting polarizations. For a leg of index $i$ and frequency $v=hk$ use the one-form $e^{iv\cdot x}dx_i$ in unit-step coordinates. On an oriented path $r$ starting at zero, the marked factor is
$$
 i\int e^{iv\cdot r(t)}\,dr_i(t).
 \tag{18}
$$
Use final displacement $d_r$ to multiply by $e^{iu\cdot d_r}$, and increase the outgoing momentum by $v$. For two marks use $i^2$ times the integral of the two differentials with their exponentials over $t_1<t_2$, adding the order with the two marks exchanged. In the matrix version the earlier factor is on the left, by (7). These rules follow by iterating the integral equation on each segment, with the actual segment direction, and multiplying adjacent paths. For $T_5$ the segments are $-e_4,-e_3,-e_2,-e_1$, and for its adjoint $e_1,e_2,e_3,e_4$. This includes both marks on one segment, marks on distinct segments, and wraps through the signed character. No straight fifth edge is used.

Apply the rules to (8) to get $H_a,H_{12}$ with the indicated spin coefficients. For $R_z=(z-H_{\rm free})^{-1}$ take the respective insertions in $D_{\rm ov}$ to be $2\chi$ times the positive contour integrals, with measure $dz/(2\pi i)$, of
$$
 R_z H_a R_z,\qquad
 R_z H_{12}R_z+R_z H_1 R_z H_2 R_z+R_z H_2 R_z H_1 R_z .
 \tag{19}
$$
Each resolvent takes the momentum entering it from the right. This is the differentiated inverse in the projector formula, valid also at coincident eigenvalues. Denote the resulting spin matrices by $V_i(u;v)$ and $W_{ij}(u;v,w)$, the latter with the $i$ leg at $v$ and $j$ leg at $w$. They are periodic in $u$, smooth with bounded derivatives of every fixed order in all real momenta, since (18) has bounded path length and (9) separates the contour at every momentum. In particular, putting $D=D_0(u)$ temporarily in differential formulas,
$$
 V_i(u;0)=D_i=\partial_{u_i}D,\quad
 W_{ij}(u;v,0)=\partial_{u_j}V_i(u;v),\quad
 W_{ij}(u;0,w)=\partial_{u_i}V_j(u;w).
 \tag{20}
$$
A constant scalar connection shifts all free momenta by its value, including for the marked paths. Differentiating this statement proves (20). Subscripts on the free symbol in (20) denote momentum derivatives.

Let $S(u)=D_0(u)^{-1}$ away from the three poles, $\mathcal U_h$ the free grid and $\langle\cdot\rangle_h$ its normalized mean. Define the tensor with output index $j$ and input index $i$ by
$$
\begin{aligned}
 J_{ji}(u,v)=\tfrac12\operatorname{tr}_4\{&
 S(u)V_j(u+v;-v)S(u+v)V_i(u;v)\\
 &-S(u)W_{ij}(u;v,-v)\},\\
 \Pi_h(k)&=h^{-2}\langle J(u,hk)\rangle_h,\qquad
 L(v)=\int_{\mathbb T^4}J(u,v)\,\frac{d^4u}{(2\pi)^4}.
\end{aligned}
\tag{21}
$$
For exactly opposite smooth frequencies the Hessian per coordinate volume and internal product is $\Pi_h(k)$. The two factors $h$ and the trace over $\mathcal V h^{-4}$ momenta give $h^{-2}$ after dividing by $\mathcal V$. For other pairs the term is zero unless their total dimensionless frequency is zero modulo $2\pi\mathbb Z^4$. In that case use $V_j(u+v;w)$ and $W_{ij}(u;v,w)$ in (21), where $w$ is the actual returning frequency, $v+w\in 2\pi\mathbb Z^4$. Only the spinor momentum is reduced modulo the reciprocal lattice. The segment phases in (18) still know the original frequencies. Together with (17)–(19) this covers all aliases. All symbols here use the original dimensionless $D_{\rm ov}$.

### 4.2 Bounds and Ward identities {#sec-ou-apph-native-response-bounds}

Let $r(u)$ be the distance on the angle torus to the nearest center. From (9)–(10) and differentiation of the inverse,
$$
 \|\partial^m S(u)\|\le C_m r(u)^{-1-m},\qquad
 S(\theta_l+u)=\frac{-i\gamma(Mu)}{z_l |Mu|^2}+O(1).
 \tag{22}
$$
The remainder differentiated $m$ times is $O(|u|^{-m})$ locally. Indeed use the inverse difference identity with the linear symbol, whose error in $D_0$ and its $m$ derivatives is $O(|u|^{2-m})$ by Taylor's formula for $m\le2$ and smoothness above it. Product differentiation gives the assertion.

Both the integral and the sampled mean of $r^{-2}$ are bounded independently of refinement. In a radius $R$ ball the grid count is at most $C(1+R/h)^4$, and no point lies within $c' h$ of a center. Summing dyadically gives $O(R^2)$ for the mean with the indicator of a ball about a pole, and the same bound follows by radial integration. It holds also for a ball elsewhere by separation or enlargement about a nearby pole, for $R\gtrsim h$ in the grid estimate. A transfer by an allowed external frequency permutes the grid. Hence Cauchy–Schwarz and the bounded vertices give an $O(h^{-2})$ bound for every alias coefficient per volume. No lower bound on a separation between $v$ and an interbranch transfer is needed.

Translation invariance and §3 give
$$
 \Pi_h(k)k=0,\qquad k^{\mathsf T}\Pi_h(k)=0,\qquad
 \Pi_h(-k)=\Pi_h(k)^{\mathsf T}=\overline{\Pi_h(k)} .
 \tag{23}
$$
The transversality equations use the exact gradient relation in (16). The same identities hold for $L(v)$ with $v$ in place of $k$. We can see the cancellation directly at the vertices, using the scalar marks after the trace in (2). With $v_i$ here denoting momentum components,
$$
\begin{aligned}
 \sum_i v_i V_i(u;v)&=D_0(u+v)-D_0(u),\\
 \sum_i v_i W_{ij}(u;v,w)&=V_j(u+v;w)-V_j(u;w).
\end{aligned}
\tag{23a}
$$
In (18) contraction gives $e^{iv\cdot d_r}-1$ by the fundamental theorem of calculus. With a second mark still on the path the same factor multiplies its integral, since the two scalar orders fill the product of the intervals. Thus contracting a mark takes the commutator $[H,E_v]$, or $[H_j,E_v]$ in the presence of the other mark, where $E_v$ multiplies a wave by $e^{iv\cdot m}$. The commutator obeys the product rule, $[R_z,E_v]=R_z[H,E_v]R_z$, and $\chi$ commutes with $E_v$. Applying this rule to the contour formula and its first variation gives exactly (23a). These are algebraic identities of the momentum matrices, valid also for real transfers on the angle torus with the original segment phases.

For an allowed pair $v+w\in2\pi\mathbb Z^4$ the contraction of the two terms of (21), with returning frequency $w$, reduces by cyclicity to
$$
 \tfrac12\operatorname{tr}_4
   \big[S(u)V_j(u;w)-S(u+v)V_j(u+v;w)\big].
$$
This telescopes on the grid and under the integral. The other contraction follows by interchanging legs and shifting $u$, which also gives the transpose identity. Conjugating both marks with $j_s$ reverses the momenta and gives two minus signs, proving the conjugation identity under the integral, as also seen in (A1)–(A4). The bounds above justify all translations even when singularities coincide. This proves both Ward contractions for aliases using their actual frequencies. At zero transfer the contraction itself is vacuous. Transversality alone would still permit an alternating term linear in $v$.

### 4.3 Subtracting all three poles {#sec-ou-apph-native-response-poles}

For $q,k\in\mathbb R^4$ write $t=Mq$, $w=Mk$ and put
$$
 J^0(q,k)=
 2M^{\mathsf T}
 \frac{t(t+w)^{\mathsf T}+(t+w)t^{\mathsf T}-I\,t^{\mathsf T}(t+w)}
      {|t|^2 |t+w|^2}\,M .
 \tag{24}
$$
It is locally integrable, with arbitrary point values at the poles for integration only. Indeed (20) and (10) give $i z_l\gamma(Me_i)$ for the leading vertex, and (22) supplies the inverse. The two $z_l$ factors cancel both inverse factors. In (17) each $-i$ pairs with $i$. The trace of four Clifford vectors is four times the sum of the first and third pairings minus the crossing pairing, by anticommutation and cyclicity. This gives (24), including its sign. The one-inverse contact has no term of this degree. In particular no separate averaging over tastes, extra spin trace or mass normalization is available.

Choose a smooth radial cutoff $\zeta(r)$ equal to one near zero, vanishing outside a small radius so the three translated supports in angle coordinates are disjoint and contained in local charts. For $|v|$ sufficiently small define on the angle torus
$$
 R(u,v)=J(u,v)-\sum_l\zeta(|M(u-\theta_l)|)\,J^0(u-\theta_l,v).
 \tag{25}
$$
Each translated argument uses its local representative. Near a center with $x=u-\theta_l$, the inverse estimates, smooth vertices and (20) give
$$
\begin{aligned}
 |R(u,v)|&\le C(1+|x|^{-1}+|x+v|^{-1}),\\
 |\partial_u^m\partial_v^n R(u,v)|
 &\le C_{mn}|x|^{-1-m-n}\qquad (|v|\le|x|/2).
\end{aligned}
\tag{26}
$$
For the first bound replace the two inverses in turn by (22) and the vertices by their center values. The vertex differences cost $O(|x|+|v|)$, bounded by $O(|x|+|x+v|)$, against the two simple poles. The remaining contact costs one pole. In the second bound the distances are comparable, and derivatives of a vertex difference cost at most $C_j|x|^{1-j}$, including $j=0$. Leibniz' rule with (22) proves the bound to every fixed order. On the rest of the torus all these derivatives are bounded. Fixed small transfers cannot connect distinct poles. Large transfers, even exact connections between centers, will be controlled by the alias bound.

## 5. Why no term of degree zero or one survives {#sec-ou-apph-native-response-low-orders}

The Taylor coefficients of $R$ through order two are integrable by (26). On $|x|\le 2|v|$ the integral of $R$ and of its Taylor terms through degree two is $O(|v|^3)$, by the first bound and integration of $|v|^j|x|^{-1-j}$. On the complement Taylor's remainder integrates to $O(|v|^3(1+|\log|v||))$ by the third derivative bound. For the homogeneous part (24) the analogous bounds are of one worse degree. In particular its first Taylor derivative is integrable, and the error through degree one is $O(|v|^2(1+|\log|v||))$ by the same split. Thus $L$ is differentiable at zero by integration of the first derivatives. Equation (23) along every ray implies $L(0)=0$ and $T_{jil}=\partial_l L_{ji}(0)$ is alternating in all three indices, by contracting either matrix index against $v$ and polarizing.

The alternation makes it important to keep the contact. Write $R_{il}=\partial_{v_l}V_i(u;0)$ in this paragraph and $D_i=\partial_{u_i}D_0$, $D_{jl}=\partial_{u_l}D_j$. Differentiating the contact vertex in (21) along $(v,-v)$ gives $\partial_{u_j}R_{il}-\partial_{u_i}R_{jl}$ by (20). In the other term the returning vertex gives $D_{jl}-R_{jl}$ and the outgoing one gives $R_{il}$. Since $\partial_{u_j}S=-S D_j S$, integration by parts cancels all $R_{il},R_{jl}$ terms. For example $\int\operatorname{tr} S\,\partial_{u_j}R_{il}=\int\operatorname{tr} S D_j S R_{il}$. Boundary errors at holes of radius $\epsilon$ are $O(\epsilon^2)$ by (22), and the outer faces cancel by periodicity. Thus
$$
 2T_{jil}=\int_{\mathbb T^4}\operatorname{tr}_4
       (S D_{jl} S D_i-S D_j S D_l S D_i)\,\frac{d^4u}{(2\pi)^4}.
 \tag{27}
$$
The first term has zero complete alternation. For the second, off the centers write $D_0=d_0 U$ with $d_0=\sqrt{2+2b/\rho}>0$ and $U$ unitary. Then $N=\chi U$ is a Hermitian involution and
$$
 S D_j=(\partial_{u_j}\log d_0)I+N\,\partial_{u_j}N .
$$
In the alternating trace of a triple, a scalar factor leaves a trace of a commutator or an identically cancelling expression. Each $N\,\partial_{u_j}N$ changes sign under conjugation by $N$, so the trace of a product of three is zero. All integrals in (27) are absolutely convergent. Consequently $T=0$. The proof uses no independent coordinate reflections of the closing path.

## 6. The logarithm and the finite local tensor {#sec-ou-apph-native-response-log}

Remove the two outside matrices in (24) and call the resulting rational tensor $j(t,w)$, including its factor two. Let a bar denote normalized spherical average in $t=rn$ for $|n|=1$. For a unit vector $e$ put
$$
 A(r,e)=\overline{j(rn,e)-j(rn,0)},\qquad
 H(e)=\tfrac23(I-ee^{\mathsf T}).
$$
The spherical average can be evaluated for every $r>0$. We obtain
$$
\begin{aligned}
 A(r,e)&=a_\perp(r)(I-ee^{\mathsf T})+a_\parallel(r)ee^{\mathsf T},\\
 a_\perp(r)&=
 \begin{cases}r^{-2}-r^2/3,&0<r\le1,\\2/(3r^4),&r\ge1,\end{cases}\\
 a_\parallel(r)&=
 \begin{cases}r^{-2}-2+r^2,&0<r\le1,\\0,&r\ge1.\end{cases}
\end{aligned}
\tag{28}
$$
Indeed let $d_r(n)=|rn+e|^2$ and $U_r=\overline{1/d_r(n)}$. The function $x\mapsto |x+e|^{-2}$ has zero Laplacian away from $-e$ in four dimensions. For $r<1$ the derivative of its spherical mean is the flux of its gradient divided by the sphere area, hence zero, giving $U_r=1$. For $r>1$ use $U_r=r^{-2}U_{1/r}$. At $r=1$ the same formula follows by domination near $-e$ by a constant times $|n+e|^{-2}$, integrable on the three-sphere since $d_r(n)=(r-1)^2+r|n+e|^2$.

The stabilizer of $e$ acts on its orthogonal complement by the full orthogonal group, so trace and longitudinal entry determine $A$. In (24) substitute $2r n^{\mathsf T}e=d_r(n)-1-r^2$ and use $\overline{d_r(n)}=1+r^2$ and $\overline{(n^{\mathsf T}e)^2}=1/4$. This gives
$$
\begin{aligned}
 \operatorname{tr} A(r,e)
     &=\frac{2}{r^2}\big(1+(1-r^2)U_r\big),\\
 e^{\mathsf T} A(r,e)e&=r^{-2}-1+(r^2-1)U_r.
\end{aligned}
$$
Subtracting the second from the first and dividing by three yields the transverse coefficient in (28). In particular $A(r,e)=r^{-4}H(e)$ on the entire outer region. Define
$$
\begin{aligned}
 c_\zeta&=\int_0^\infty(\zeta(r)-\mathbf1_{r<1})\,\frac{dr}{r},\\
 F(e)&=\int_0^\infty
  \left[r^3 A(r,e)-\mathbf1_{r\ge1}\frac{H(e)}r\right]\,dr+c_\zeta H(e)\\
 &=\left(\tfrac49+\tfrac23 c_\zeta\right)(I-ee^{\mathsf T})
       +\tfrac16 ee^{\mathsf T}.
\end{aligned}
\tag{29}
$$
The equality follows by integrating $r^3a_\perp(r)$ and $r^3a_\parallel(r)$ from zero to one. In particular $|Mk|^2 F(Mk/|Mk|)$ is a quadratic polynomial extended by zero at $k=0$.

For a single translated homogeneous part in (25), subtract its value at zero transfer, change variables $t=M(u-\theta_l)$ and rescale by $s_v=|Mv|>0$, $e=Mv/s_v$. Homogeneity of degree $-2$ and $|S^3|/(2\pi)^4=1/(8\pi^2)$ give the difference
$$
\begin{aligned}
 &\frac{s_v^2}{8\pi^2\sqrt5}
 M^{\mathsf T}\left(\int_0^\infty \zeta(s_v r)\,r^3 A(r,e)\,dr\right)M\\
 &\quad=\frac{s_v^2}{8\pi^2\sqrt5}
 M^{\mathsf T}\left(H(e)\log(1/s_v)+F(e)\right)M .
\end{aligned}
\tag{30}
$$
Indeed $\int_1^\infty \zeta(s_v r)\,dr/r=\log(1/s_v)+c_\zeta$ for sufficiently small $s_v$. The subtracted integral in (29) is supported where $r\le1$, hence $\zeta(s_v r)=1$ there for all sufficiently small $s_v$. The factor $1/\sqrt5$ is the Jacobian of the internal momentum change. The spherical area follows, for example, by evaluating the four-dimensional Gaussian integral in radial coordinates.

Combining the three copies, (26)–(27), and the zero constant term gives
$$
\begin{aligned}
 C(k)&=\frac12\int_{\mathbb T^4}
     (k\cdot\partial_v)^2 R(u,0)\,\frac{d^4u}{(2\pi)^4}
  +\frac{3|Mk|^2}{8\pi^2\sqrt5}
       M^{\mathsf T} F(Mk/|Mk|)M,\\
 L(v)&=\frac{K(v)}{4\pi^2\sqrt5}\log\frac1{|Mv|}
       +C(v)+O\big(|v|^3(1+|\log|v||)\big).
\end{aligned}
\tag{31}
$$
Indeed $s_v^2 M^{\mathsf T}H(e)M=2K(v)/3$. This gives the signed coefficient directly from the three native poles. By uniqueness along each ray $C$ is independent of the auxiliary cutoff. Comparing quadratic terms in (23) for $L$ shows that $C$ is real, symmetric and transverse. In particular the second summand in $C$ applied to $k$ is $|Mk|^2 Gk/(16\pi^2\sqrt5)$ by (29). The integral of the remainder derivatives, including the contact, must supply its negative. This finite longitudinal cancellation would be lost by retaining just the three homogeneous integrals. Equation (31) uses the entire Brillouin zone.

### The part of the finite tensor sensitive to path order {#sec-ou-apph-native-response-order}

There is a more restrictive description of (31). For an amplitude $a$ define
$$
 \Omega(k,a)=\tfrac12\sum_{i<j}(k_i a_j-k_j a_i).
$$
For two real constants $c_{\rm met},c_{\rm path}$ determined below,
$$
 a^{\mathsf T} C(k)a=c_{\rm met}\,a^{\mathsf T}K(k)a
                         +c_{\rm path}\,\Omega(k,a)^2 .
 \tag{31a}
$$
Appendix A proves (31a) by factoring the five marks in (18) around their midpoints. The matrix left after removing the path integrals has a permutation symmetry that the ordered path itself need not have. Both constants can be read directly from (31). Take $a_\pm=e^2\pm e^3$. The metric costs in (1) at $k=e^1$ are $8,4$ respectively and $\Omega$ takes the values $1,0$. Thus
$$
 C_\pm=a_\pm^{\mathsf T}C(e^1)a_\pm,\qquad
 c_{\rm met}=C_-/4,\qquad c_{\rm path}=C_+-2C_- .
$$
These convergent expressions require no choice of signs for the finite constants. The metric part is the only part proportional to (1) on every polarization. The two tests distinguish it from any nonzero path contribution.

## 7. The finite torus and smooth external fields {#sec-ou-apph-native-response-torus}

### 7.1 A convergent winding expression {#sec-ou-apph-native-response-winding}

For a function with compact momentum support put
$$
 \Delta_\tau f=\frac1{\mathcal V}\sum_{q\in\mathcal P_\tau} f(q)
           -\int_{\mathbb R^4} f(q)\frac{d^4q}{(2\pi)^4},
 \qquad
 \mathcal D_\tau(k)=\lim_{R_0\to\infty}
 \Delta_\tau\big[\zeta(|Mq|/R_0)J^0(q,k)\big].
 \tag{32}
$$
The two poles $0,-k$ are missed on these grids since $k$ is a periodic frequency. For smooth compactly supported $f$, periodizing over the momentum grid and taking its Fourier series gives
$$
 \Delta_\tau f=\sum_{m\in\mathbb Z^4\setminus\{0\}}
 e^{2\pi i m\cdot\tau}\int e^{-i x_m\cdot q}f(q)\frac{d^4q}{(2\pi)^4},
 \qquad x_m=(b_i m_i)_i .
 \tag{33}
$$
Indeed the coefficient at $m$ is obtained by integrating over one reciprocal cell, then translating all cells to tile $\mathbb R^4$. Integrating six times in the direction $x_m/|x_m|$ bounds the sum by $C_b\|\partial^6 f\|_1$, using all order-six derivatives and $\sum_{m\ne0}|x_m|^{-6}<\infty$. This proves absolute convergence and the Fourier identity. For singular low modes we always use the difference in (32) directly.

On dyadic annuli of radii $R\gtrsim 1+|k|$ sufficiently far from both poles, a smooth annular piece of (24) has derivatives of order $j$ bounded by $C_j R^{-2-j}$. Use differences of rescaled smooth cutoffs equal to one on the inner ball, so their $j$th derivatives are $O(R^{-j})$. Formula (33) costs $O_b(R^{-4})$ on each piece. Summing proves (32), independence of the smooth expanding cutoff and an $O_b(R_0^{-4})$ tail once $R_0$ is a sufficiently large multiple of $1+|k|$. An outer cutoff at an intermediate radius has the same estimates. This definition keeps possible boundary terms from conditionally summable image series under control.

In fact $\mathcal D_\tau(k)=O_b((1+|k|)^{-2})$ for periodic $k$. To see the cancellation, write $\psi(q)=Mq/|Mq|^2$. Then (24) is a fixed symmetric bilinear expression $\mathscr J(\psi(q),\psi(q+k))$. For large $|k|$ use identical smooth cutoffs of radius $|k|/4$ around the two poles, equal to one within $|k|/8$. Translate the second piece to the first by a grid period. Their sum now has integrand
$$
 \mathscr J\big(\psi(q),\psi(q+k)+\psi(q-k)\big)
$$
times the common cutoff. At distance of order $R$ from zero, oddness of $\psi$ and the mean value theorem bound the second argument by $C R/|k|^2$. Its derivatives of positive order $j$ are bounded by $C_j |k|^{-1-j}\le C_j R^{1-j}/|k|^2$. The product including the cutoff therefore has derivatives bounded by $C_j R^{-j}/|k|^2$. The unit ball gives $O_b(|k|^{-2})$ by direct summation and integration, and each larger dyadic annulus inside the support costs $O_b(1/(|k|^2R^2))$ by (33).

Outside both balls the region of size $O(|k|)$ costs $O_b(|k|^{-4})$ by the same argument with both distances bounded below by a multiple of $|k|$. Larger shells sum to the same order. Bounded $k$ give finitely many cases. The constants are uniform over the finitely many twists.

The tensor (24) is real symmetric and invariant under $q\mapsto-q-k$. Changing variables shows $\mathcal D_{-\tau}(k)=\mathcal D_\tau(k)=\mathcal D_\tau(-k)$. Translating a large smooth cutoff a fixed distance does not alter (32) by the same outer estimate. Contraction with $k$ gives
$$
 J^0(q,k)k=2G\left(\frac q{|Mq|^2}-\frac{q+k}{|M(q+k)|^2}\right).
$$
The shift by $k$ preserves the grid and the integral. The residual difference of shifted cutoffs against the single pole costs $O_b(R_0^{-3})$ in (33) for fixed $k$ by its degree $-1$. This proves transversality directly, with no constraint on $\mathcal D_\tau(0)$ from that identity.

### 7.2 Recovering the lattice sum {#sec-ou-apph-native-response-sampling}

For $|hk|\le\epsilon_0$ with $\epsilon_0$ sufficiently small and $h$ sufficiently small, we claim
$$
 \Pi_h(k)=h^{-2}L(hk)+\sum_l\mathcal D_{\tau_l}(k)
       +O_b\big(h(1+|k|)^3+h^4\big).
 \tag{34}
$$
For the homogeneous terms in (25) this follows exactly up to $O_b(h^4)$ by $u=\theta_l+hq$, since the mean supplies $h^4/\mathcal V$ per momentum and $J^0(hq,hk)=h^{-2}J^0(q,k)$. The cutoff in (32) then has scale $1/h$. Choose $\epsilon_0$ small enough for the preceding tail bound.

For the remainder use a fixed smooth partition with inner neighborhoods of the centers as in (26) and a smooth periodic outer part. On the outer part six integrations by parts in the Fourier series on the angle torus give $O_b(h^6)$ for the mean minus integral. Indeed only frequencies $(m_iN_i)_i$ with $m\ne0$ survive the difference, with phases of modulus one. Multiplying by $h^{-2}$ gives $O_b(h^4)$. For an inner piece $R_l$ the scaled integrand for (32) is
$$
 h^2 R_l(\theta_l+hq,hk).
$$
Inside a ball of radius a sufficiently large constant times $H_k=1+|k|$, its absolute value is bounded by $C(h^2+h/|q|+h/|q+k|)$. Both the integral and normalized sum are $O_b(h H_k^3)$ there, since $hH_k$ is bounded, both shifted grids have the same separation, and the number of points of radius at most $R\ge1$ is $O_b(R^4)$. Use smooth cutoffs for this split. On larger dyadic annuli through the support, (26) bounds derivatives of order $j$ by $C_j h R^{-1-j}$, also when a derivative hits the partition. Each difference costs $O_b(hR^{-3})$ by (33). Their sum proves (34). This uses an estimate on the kinetic inverse throughout the grid and retains the shift of every singular region.

### 7.3 Refinement and aliases {#sec-ou-apph-native-response-tails}

Substitute (31) in (34). The error relative to $\mathcal T$ at a fixed frequency is $O_b(h(1+|k|)^3(1+|\log h|)+h^4)$, including $k=0$. The same bound works for $|hk|\le\epsilon_0$, since nonzero periodic frequencies have a positive minimum length and the logarithm in the Taylor error is then bounded by $C_b+|\log h|$. In estimates of this kind lengths are measured in a fixed unit. At zero $L(0)=0$ exactly.

For each of the two external fields let $\|A\|_{(m)}=\sum_k(1+|k|)^m\sum_i\|A_i(k)\|_B$, using the Hermitian extension for norms. These norms are finite for smooth fields by integration by parts. With $\epsilon_0<\pi$, two legs in the low region can contribute only at opposite frequencies. On them the preceding error sums to $O_b(h(1+|\log h|))$ times the product of the order-four norms.

If either leg is outside, the sum of absolute Fourier coefficients of that leg there is at most $C h^4\|A\|_{(4)}$. The uniform $O_b(h^{-2})$ alias bound in §4.2 therefore gives $O_b(h^2)$ times the same product, even for frequencies transferring directly between branches. For $|k|>\epsilon_0/h$ the tensor of (5) is bounded by $C_b(1+|k|)^2(1+\log(2+|k|))$. Dividing by $(1+|k|)^8$ bounds this tail in the same pair of norms by $O_b(h^6(1+|\log h|))$. These estimates justify termwise use of (17), prove (5) and give the stated smooth uniformity. They give no uniform approximation at arbitrary moving external momenta of cutoff size.

The coefficient of $\log(1/(h\mu))$ is common to every refinement. At fixed residues and signs the finite part converges after separating this term. On general sequences (4)–(5) specify all the finite parts without asserting a common one.

For incommensurate target periods take $N_i=\lfloor b_i/h\rfloor$ and use the actual periods $b_i(h)=h N_i$, pulling back fields by the diagonal map with factors $b_i/b_i(h)$ including its covector action. On compact positive period ranges all separation and summation bounds above are uniform. To compare the winding terms at fixed Fourier label $m$, change to label coordinates with $D_b=\operatorname{diag}(2\pi/b_i)$. By cutoff independence and the Jacobian in (32),
$$
 \mathcal D_\tau(D_b m)
 =\frac1{\mathcal V}\lim_{R_0\to\infty}
  \left(\sum_{p\in\mathbb Z^4+\tau}-\int_{\mathbb R^4}d^4p\right)
       \zeta(|p|/R_0)J^0(D_b p,D_b m).
$$
The poles now stay at $0,-m$. One derivative in a period leaves all bounds in §7.1 valid, in these coordinates with $|m|$ in place of $|k|$. Indeed (24) consists of products of components of $t/|t|^2$ and $(t+w)/|t+w|^2$ between fixed matrices. Their arguments $MD_b p$ and $MD_b(p+m)$ have period derivatives bounded by constants times their own lengths. The function $p\mapsto\psi(D_b p)$ and its period derivative are both odd and homogeneous of degree $-1$. Thus the paired estimate at the two poles persists, including up to six label derivatives on the annuli. The compact inner integrals admit differentiation by the integrable pole bounds, and the shifted sums miss the poles. The dyadic series of differences and their derivatives converge uniformly in the periods by (33). This proves a period derivative bound $O_b((1+|m|)^{-2})$ for fixed twist.

The smooth Fourier bounds persist under the pullback. Volume and covector errors are $O(h)$ in their factors. At a nonzero label the momentum in the logarithm changes by relative $O(h)$, since $|MD_b m|$ is comparable to $|m|$. Using (1) and (31), the changes of the infinite-volume terms, including the divergent coefficient, are bounded by $C_b h(1+|m|)^2(1+|\log h|+\log(2+|m|))$. The winding estimate includes the zero label. Summing as above proves (5) with its error bound for target periods and actual residues in the fermion response.

### 7.4 A holonomy check that distinguishes residues {#sec-ou-apph-native-response-holonomy}

At $k=0$ equation (21) reduces by (20) to the mean of $-\frac12\partial_{u_j}\partial_{u_i}\log\det D_0(u)$ times $h^{-2}$. This has a direct holonomy interpretation. For commuting constant generators $A_i\in\mathfrak u$, let $a^\lambda=(a_i^\lambda)_i$ be their simultaneous eigenvalues on each internal line, counted with multiplicity. For the signs in the theorem one has the exact formula
$$
 \frac{\mathcal W_h(U[A],n_*)}{\mathcal W_h(I,n_*)}
   =\prod_{u\in\mathcal U_h}\prod_{\lambda=1}^{16}
       \frac{d_0(u+h a^\lambda)^2}{d_0(u)^2},
 \qquad d_0(u)^2=2+2b(u)/\rho(u).
 \tag{34a}
$$
Indeed each eigenline translates all four momenta, and the fifth shift closes on the translated arguments. Every plaquette and edge defect is zero. The path (12) is constant and the kinetic map intertwines $J$, so the polar argument of §3.2 gives a positive vacuum wherever the shifted matrices are invertible. The two Weyl singular values per line and momentum are both $d_0$. At a zero the extraction vanishes. Hence the ratio is zero precisely if for some $\lambda,l$ one has $e^{i b_i a_i^\lambda}=e^{-2\pi i\tau_{l,i}}$ simultaneously for every $i$, by (4). Each hit adds two null columns and two null rows. A shift of any $a_i^\lambda$ by $2\pi/b_i$ merely relabels the momentum for that line. This periodicity does not turn any nonzero constant into an infinitesimal periodic gradient.

Differentiation of the negative logarithm of (34a) near zero gives the stated mean since $\det D_0=d_0^4$. The two-insertion trace and (2) give the same spacetime tensor for arbitrary constant polarizations, including broken and noncommuting ones. Such fields need not be flat at higher orders.

Fix $b_1$, take $\omega=(1/2,0,0,0)$ and let the other periods grow as equal integer multiples of $b_1$. For each of the twists in (4) the full tensor satisfies
$$
 \lim_{b_2,b_3,b_4\to\infty}\mathcal D_\tau(0)
 =-\frac{e_1 e_1^{\mathsf T}}{\pi^2\sqrt5\,g_{11}^2 b_1^2}
   \sum_{m\in\mathbb Z\setminus\{0\}}\frac{e^{2\pi i m\tau_1}}{m^2}.
 \tag{35}
$$
To prove this limit, keep the smooth cutoff first. The first momentum coordinate stays a positive distance from zero, so the other three sums converge to integrals by ordinary quadrature. The high-shell bounds in (33) are uniform here since $|x_m|\ge b_1|m|$. In the remaining difference, discrete in just the first coordinate, put $Q_g=|Mq|^2$. By (24), $J^0(q,0)=-\partial_q\partial_q^{\mathsf T}\log Q_g$ away from zero. Use the approximation
$$
\begin{aligned}
 J^0_\epsilon(q,0)
 &=\int_\epsilon^\infty\partial_q\partial_q^{\mathsf T}e^{-t Q_g}\,\frac{dt}t\\
 &= e^{-\epsilon Q_g}
       \left[4(Gq)(Gq)^{\mathsf T}(1+\epsilon Q_g)/Q_g^2-2G/Q_g\right].
\end{aligned}
$$
As $\epsilon\downarrow0$ this converges pointwise off zero. It is bounded by $C/|q|^2$, and its derivatives on any annulus of radius $R$ are bounded by $C_j R^{-2-j}$ uniformly in $\epsilon$ because every polynomial times the decaying Gaussian is bounded. Thus the compact part converges by domination and the difference on outer shells is uniformly summable by the one-dimensional version of (33).

For $\epsilon>0$ the integrals of absolute values before Fourier expansion converge, by the first-coordinate gap for the sum and the integrable bound $C e^{-\epsilon Q_g/2}/Q_g$ after absolute integration in $t$. For fixed $t$ the Gaussian and all derivatives decay rapidly, so Fourier expansion in the first coordinate leaves the nonzero images $x=m b_1 e_1$. The Gaussian transform is $(4\pi t)^{-2}e^{-x^{\mathsf T}g x/(4t)}/\sqrt5$ by completing squares. Two derivatives multiply it by $-xx^{\mathsf T}$. Each image integrated down to $t=0$ therefore contributes, before its twist phase,
$$
 -\frac{xx^{\mathsf T}}{16\pi^2\sqrt5}
 \int_0^\infty e^{-x^{\mathsf T}g x/(4t)}\,\frac{dt}{t^3}
 =-\frac{xx^{\mathsf T}}{\pi^2\sqrt5\,(x^{\mathsf T}g x)^2}.
$$
Here the substitution is $x^{\mathsf T}g x/(4t)$ and $\int_0^\infty u e^{-u}du=1$. These bounds are absolutely summable over the nonzero images, justifying the interchange and limit in (35).

The series equals $2\pi^2(\tau_1^2-\tau_1+1/6)$ on $[0,1]$ by integrating the polynomial's Fourier coefficients twice by parts. For $N_1=0\bmod5$ all three first twists are $1/2$ and the three polynomial values sum to $-1/4$. For $N_1=2\bmod5$ the twists are $1/2,1/10,9/10$ and the sum is $7/100$. Thus even at sufficiently large **fixed finite** integer aspect ratios the two summed tensors have opposite signs both in the $11$ entry and upon contraction with $g$, by the proved limits and finiteness of the twist choices. Both refinements exist there. This proves that zero-momentum and residue effects can be real, nonzero and of either trace sign. It does not assign a sign to every eigenvalue. For any box (32) covers zero or coincident winding values without dividing by them.

## 8. Geometry and the scope of subtraction {#sec-ou-apph-native-response-geometry}

### 8.1 Which part is local? {#sec-ou-apph-native-response-local}

For independent real covectors $k,a$ write $F_{ij}=k_i a_j-k_j a_i$, extended antisymmetrically. In a Fourier curl the two factors $i,-i$ cancel at opposite frequencies. The logarithmic cost on a generator of $B$-norm one is proportional to
$$
 a^{\mathsf T}K(k)a
 =|Mk|^2|Ma|^2-((Mk)^{\mathsf T}Ma)^2
 =F^{\mathsf T}(\Lambda^2G)F
 =\sum_{i<j}F_{ij}^2+\sum_j\Big(\sum_i F_{ij}\Big)^2 .
 \tag{36}
$$
The two-form matrix uses the $i<j$ slots and the corresponding minors. The middle equality is the Gram determinant and the last follows by $G=I+ss^{\mathsf T}$. It holds without independence as well, and extends by polarization and (2). For $k\ne0$ equality to zero occurs exactly for gradients in every component. The Hermitian Fourier norm is obtained by summing the real and imaginary costs. In particular the positive logarithmic coefficient controls all transverse components, with rank three per generator. At each fixed nonzero frequency it dominates the bounded terms there as $h\downarrow0$. On smooth real directions the leading logarithm vanishes precisely for closed linearized connections, including arbitrary constants. It vanishes on pure column variations as well. At zero frequency (32) gives the response up to $O_b(h)$ by (34). There is no assertion of a positive inverse on those modes.

In position space put $F_{ij}=\partial_i A_j-\partial_j A_i$. The coefficient of $\log(1/(h\mu))$ in the quadratic Taylor coefficient $[t^2]\Gamma_h(tA,n_*)$ is
$$
 \frac{1}{16\pi^2}\int dV_g
       \sum_{i,j,r,s=1}^4 G_{ir}G_{js}\,B(F_{ij},F_{rs}).
 \tag{36a}
$$
Indeed integrating the two curls pairs opposite frequencies with the factor $\mathcal V/\sqrt5$. The ordered index sum counts twice the contraction on independent planes in (36), since antisymmetrization in the second pair produces the minors and both orders of the first pair agree. The Taylor coefficient contributes the other factor of one half relative to (5).

The form $K(k)\log(|Mk|/\mu)$ is nonlocal. Its restriction to multiples of a nonzero frequency on a transverse polarization grows as the square times a logarithm, which no polynomial can do. The decaying finite-volume difference, when nonzero, also cannot be a local constant-coefficient differential symbol. One can restrict a putative polynomial to multiples of each integral frequency, including lines through zero. The value at zero in (35) is already sensitive to the whole torus. Neither term can be changed by adjusting a local stiffness.

In contrast every real symmetric transverse quadratic polynomial $C_{ab}(k)=T_{abij}k_i k_j$ here, with $T$ symmetric in each pair and repeated indices summed, admits a local strength representation. Indeed transversality gives $T_{abij}+T_{aibj}+T_{ajbi}=0$ by polarization. If $Q_C=a^{\mathsf T}C(k)a$, then contracting this relation with one $a$ in the first slot and $a,k,k$ in the other three gives $T_{abij}a_a k_b a_i k_j=-Q_C/2$. Interchanging $a,k$ leaves this mixed contraction unchanged by the two symmetries, so $k^{\mathsf T}C(a)k=Q_C$. Expanding now gives
$$
 Q_C=\tfrac13 T_{abij} F_{ia}F_{jb}.
 \tag{37}
$$
Thus (31) defines the finite local term in the very same units and with all cross entries. It is fixed for (3) and the logarithm displayed in (5). Changing $\mu$ shifts the two separated logarithms oppositely. A finite matching convention may shift a local transverse polynomial between the reported response and a local subtraction. It cannot change the unmodified (3), the divergent coefficient, the nonlocal logarithm or the winding differences. The coefficients of $C$ for the stated split are given by (31) and (31a).

For clarity about parity, the dynamical trace used after (14) has no unpaired chirality insertion. Expanding its spin factors using $\chi H$ in (8) and $H^2=(\chi H)^\dagger(\chi H)$ in the sign shows that they involve only ordinary Clifford products. Indeed $D_{\rm ov}=1+(\chi H)(H^2)^{-1/2}$, and the free resolvents of $H^2$ are spin scalars. Differentiating this formula leaves only those products. Their full traces reduce to pair contractions by cyclicity and anticommutation, with odd traces zero by $\chi$. No spin pseudoscalar or imaginary chiral term survives. The term odd and linear in momentum was separately ruled out in (27). The terms retained in (5) are even under $k\mapsto-k$. The smaller term in (A6) is odd under that inversion.

The logarithm is parity even in the metric frame. Winding depends on the torus and twists and transforms with them. A fixed ordered regulator need not be invariant under a single coordinate reflection. For a specified orthogonal reflection $O$ in metric covector coordinates the even and odd parts of the finite polynomial are given by
$$
 \tfrac12\big[C(k)\ \pm\ L^{\mathsf T} C(Lk)L\big],
 \qquad L=M^{-1}OM .
$$
For example, swapping axes $1,2$ is a metric reflection. It preserves the sum of the other five oriented components in $\Omega$ and reverses $F_{12}$, so $\Omega$ becomes $\Omega-F_{12}$. The odd part evaluated on $a$ is therefore $c_{\rm path}F_{12}(2\Omega-F_{12})/2$. For $k=e^1,\ a=e^2+e^3$ this equals $c_{\rm path}/2$. Thus (31) gives an explicit test for a reflection-asymmetric regulator contribution independent of the chiral phase. This term vanishes for every polarization exactly when $c_{\rm path}=0$. The same pullback comparison for winding requires the transformed period lattice and twists or a reflection preserving them.

There is a further ambiguity even in a fixed quadratic strength representation. Suppose two constant **symmetric bilinear forms** on strengths have equal Hessians for every $k$ and every polarization, including mixed internal polarizations. In each internal block their difference $D'$ satisfies $D'(u\wedge v,u\wedge z)=0$ by polarization. Polarizing $u$ gives antisymmetry between the first and third arguments of $D'(u\wedge v,w\wedge z)$. Together with antisymmetry within both pairs this generates all transpositions. Hence the difference is totally alternating, a constant times
$$
 \frac{F\wedge F'}{dx^1\wedge dx^2\wedge dx^3\wedge dx^4}
 \tag{38}
$$
with a symmetric internal coefficient by exchange of pairs. Conversely (38) vanishes for common $k$. This parity-odd density cannot be determined from the tested quadratic functional, even if one complexifies its coefficient. This conclusion assumes the full common-wave test, constant coefficients and the stated symmetries. It determines no global topological angle. Nor does it classify nonlocal kernels or terms invisible only on one chosen line.

### 8.2 One real coordinate system {#sec-ou-apph-native-response-coordinates}

In the flat Regge geometry of [7, §10.2], [5, Appendix C] a chain edge of $j$ distinct coordinate steps has squared length $h^2(j-j^2/5)$. Singles and pairs give the tangent matrix $g$ of (1). The physical positions are $y=Ex$, momenta and one-forms transform by $E^{-\mathsf T}=M$, and $\det E=1/\sqrt5$. This gives both the dual contraction of (10) and the loop Jacobian in (30). With the same volume, (36) becomes the ordinary Euclidean strength cost.

A metric density on two-forms is insensitive to a common positive scaling of the cometric in four dimensions. Conversely in coordinates with $G=I$, diagonalize another positive cometric by a rotation. Agreement on each coordinate two-plane up to one scale forces all products of two distinct eigenvalues equal, hence all eigenvalues equal. Thus the induced logarithm and the infinite-volume nonlocal logarithmic form factor use the common Weyl and flat Regge geometry. This says nothing about a metric for arbitrary finite regulator terms or the full interacting theory.

More generally $y=Lx$ sends $k,a$ to $L^{-\mathsf T}k,L^{-\mathsf T}a$, $G$ to $LGL^{\mathsf T}$, $g$ to $L^{-\mathsf T}g L^{-1}$ and $d^4x$ to $|\det L|^{-1}d^4y$. A current paired with a covector transforms as a vector, with the Jacobian included if written as a density. A conserved current has $k^{\mathsf T}j=0$, and $g j/|Mk|^2$ represents the inverse of $K(k)$ on this dual quotient, by direct multiplication. Inverting is unnecessary at zero or on a broken longitudinal null. The local comparison permits any one shared real invertible $L$ and can be pulled back to (1). The torus lattice transforms with the coordinates.

The Weyl determinant per branch and internal slot is $z_l^2|Mk|^2$ by (10), so constant invertible complex row and column normalizations, even mixing the $48$ blocks, preserve the momentum factor $|Mk|^{96}$. After removing the common Fourier factor, realification squares the modulus of the determinant because complexifying the real matrix gives the map and its conjugate. Thus even invertible real changes on the doubled variables preserve the corresponding factor $|Mk|^{192}$ up to a constant. Positive roots and polarization recover the same cometric up to scale. Reversing orientation changes the chirality convention simultaneously.

In the potentials a constant invertible field map preserving $k\otimes U$ for each $k$, where $U$ is the space of internal generators, must be $I\otimes B_0$. Test $e^i$ first and then $e^i+e^j$ to identify the internal maps on all axes. The same holds between two descriptions with isomorphic internal spaces. Periodic frequency directions suffice by density, obtained by rounding large multiples in reciprocal lattice units. If one works on strengths, preservation of all $k\wedge(\cdot)$ spaces fixes each $ij$ slot by intersection for $e^i,e^j$. Testing $(e^i+e^j)\wedge e^l$ for distinct indices identifies the maps on all slots.

The mixed orbits in (16) give a stronger check from [5, §2.1]. In the continuum their amplitudes are $(-ik\otimes\lambda,\mathcal B\lambda)$. For a constant invertible block map on potentials and column tangents inducing the corresponding gauge orbits, adding the potential outputs at $k,-k$ forces the tangent-to-potential block to vanish. Its image on $\operatorname{im}\mathcal B$ must lie in $k\otimes U'$ for every $k$, whose intersection is zero. Here $U'$ is the target internal space. Subtraction gives the potential block $I\otimes B_0$ by the preceding test, hence the new parameter is $B_0\lambda$. Comparing the tangent outputs at opposite frequencies kills the potential-to-tangent block, and the remaining tangent block $E_0$ satisfies $E_0\mathcal B=\mathcal B' B_0$. Thus unbroken generators map to unbroken generators. In particular legitimate constant field or coupling normalizations change the internal product on a fixed nonzero test direction by a positive scalar. A momentum-dependent identification of individual transverse frames does not define such a local map.

### 8.3 The actual bosonic terms {#sec-ou-apph-native-response-bare}

Use $\nu=\alpha$ for the bare action, $\nu=p$ for the negative log density relative to $d\lambda$, and put
$$
 \kappa_G^{(\nu)}=\nu L_0^2/(C_0 a_0^2),\qquad
 \kappa_H^{(\nu)}=\nu L_0^2/(C_0 d^2).
$$
Weighting a plaquette negative logarithm by $w_{ij}>0$ changes the corresponding action stiffness. Multiplying its density by a field-independent constant cancels in normalization. The original weights have $w_{ij}=1$. We only compare the enlarged scalar family, without inferring a reflection theorem for changed powers. For the all-plane guarantee on the original law $p\ge63$ gives $\kappa_G^{(p)}\ge63 L_0^2/(C_0 a_0^2)$, with equality at $p=63$. Equivalently the stated guarantee is $\beta\ge63/\alpha$ at fixed $\alpha$, or $\kappa_G^{(\alpha)}\ge63 L_0^2/(\beta C_0 a_0^2)$ at fixed $\beta$. The bare parameters are finite and positive.

At the vacuum the two exact quadratic Taylor coefficients are
$$
\begin{aligned}
 [t^2]S_{G,h}^{(\nu)}
 &=\tfrac12\kappa_G^{(\nu)}h^4\sum_{x,i<j}w_{ij}
   \|\Delta_i A_j^h-\Delta_j A_i^h\|_B^2,\\
 [t^2]S_{H,h}^{(\nu)}
 &=\frac{\kappa_H^{(\nu)}}{2h^2}h^4\sum_{x,i}
    \|\Delta_i\xi+\mathcal B A_i^h\|^2 .
\end{aligned}
\tag{39}
$$
Indeed $-\log w_\nu(t)=\nu t^2/(2C_0)+O(t^3)$ with zero radial first derivative and matching limits of the radial second derivative and the first derivative divided by the radius. These are genuine Hessians after multiplying by two. The first variations of the square and edge differences give respectively $ih^2$ times the discrete curl and $-h$ times the edge vector. The first is the square average of the smooth curl after removing $ih^2$, and the second vector is the segment average of $R_i=\partial_i\xi+\mathcal B A_i$. Thus the first line tends to the coordinate integral with $F=dA$ at linear order.

The second has leading coefficient $\kappa_H^{(\nu)}/(2h^2)$ on $\int\sum_i\|R_i\|^2d^4x$ and finite correction $-\kappa_H^{(\nu)}/24$ on $\int\sum_i\|\partial_i R_i\|^2d^4x$ by [5, (A7)]. This also follows from squaring the segment sinc, $1-h^2 k_i^2/12+O(h^4 k_i^4)$, with smooth Fourier tails as in §7.3. Use actual periods before taking limits for the divergent edge term.

Both pieces of the edge term vanish on an unbroken potential with $\xi=0$. On the aligned broken block the edge Hessian per coordinate volume relative to $B$ has eigenvalues $\kappa_H^{(\nu)}/h^2$ times $1/8,1/8,1/5$ in link variables by §3.4. These remain positive on nonzero longitudinal amplitudes. At zero momentum the plaquette derivatives vanish for all constants.

The negative log of the normalized bosonic density is $\beta S+\log Z_p$. Multiplication by the vacuum factor would add (3) up to a field-independent constant, with no factor $\beta$ on (3). In bare-action units its contribution would be $\Gamma_h/\beta$. For a single unrescaled internal direction $X$ the bare Hessian per plane in chain units is $\kappa_G^{(\alpha)}w_{ij}B(X,X)$, the corresponding inverse squared coupling in that normalization. If the generator is multiplied by a coupling inside $A$, its square multiplies (2). The induced inverse squared coupling in metric units has divergent part $B(X,X)\log(1/(h\mu))/(4\pi^2)$ in negative log density units. A Taylor coefficient on independent planes is half that. No choice of $Z_p$ normalizes a fermion zero, and no coupled partition function has been evaluated.

### 8.4 Representability and the compensating sign {#sec-ou-apph-native-response-matching}

It now makes sense to apply the bare comparison of [5, §§2–3] to the computed quantum answer. In the Hessian per $d^4x$ and per $B$ put
$$
 \lambda_h=\frac{\log(1/(h\mu))}{4\pi^2\sqrt5}.
$$
For $h\mu<1$ the divergent local term is $+\lambda_h\Lambda^2 G$ on strengths. Its diagonal entries are $3\lambda_h$, and in oriented slots $ij,il$ for distinct indices its entries are $+\lambda_h$ by the minors of $G$. Disjoint entries vanish for this representative. Term (38) can alter only disjoint entries. For $k=e^1$ the two polarizations $e^2,e^3$ give mixed Hessian $\lambda_h$ whereas every diagonal plane form gives zero. A periodic multiple of this $k$ gives the same comparison scaled by its squared frequency. Even at finite spacing the corresponding perpendicular link averages and their curls in (39) cannot generate that mixed entry. The smooth tests are in strict support at small amplitudes. An unbroken generator avoids every edge term. Equations (2), (16) and (36) establish the result for the entire algebra and physical field space.

In particular the induced divergence cannot be represented by adjusting the six scalar coefficients, even allowing signed differences of two positive sets. The finite tensor (31) has fixed entries and cannot cancel a mixed entry growing like $\lambda_h$.

An exact local compensation for $-\log\mathcal W_h$ in the negative log density would require the **negative** of this divergent tensor, up to an invisible term and finite matching choices. As a standalone compensator it is negative on every nonzero simple strength. Even the required diagonal change $-3\lambda_h$ would eventually exhaust a fixed finite positive stiffness. Increasing an initial diagonal stiffness with refinement, or allowing either sign in its increments, still leaves the mixed entry missing. For $\log\mathcal W_h$ itself both signs reverse. At $h\mu=1$ the separated local logarithm is zero by choice of split. This gives no cancellation of the ultraviolet coefficient at fixed $\mu$.

For a real local tensor with the common internal form (2) factored out, matching by positive plane coefficients on all common waves is equivalent to diagonal form modulo (38), with every diagonal entry positive. A change of internal normalization must be common to the planes. For an increment one tests the resulting total entries for positivity. This criterion follows from the proof of (38) and testing individual planes. Applied to the actual divergent part it fails already in a shared-index entry.

The failure is quantitative. For any $i<j$ take $k=e^i-e^j$ and $a_+=s$, $a_-=2(e^i+e^j)-s$. The squared coordinate curls agree plane by plane, with value four in $ij$, one on the four adjacent planes and zero on the complementary plane. In (36) the costs are $40,8$. If $T$ is the sum of the six positive weights, the common plaquette cost is $D_{ij}=T+3w_{ij}-w_{rl}$ for complementary $r,l$.

Thus the maximum to minimum ratio of plaquette cost divided by metric cost over nonzero simple strengths is at least five. The extrema exist by compactness on orthonormal pairs. For periodic waves their values give the supremum and infimum by the density of frequency directions in §8.2. Equality forces every $D_{ij}$ equal by the two bounds $D_{ij}/8,D_{ij}/40$ on the extremes. Comparing complementary pairs and then all pairs forces equal weights. Conversely equal weights attain five since (36) divided by $|F|^2$ ranges from one to five according as the projection of $s$ on the wave plane has squared length zero or four, with intermediate values in between. This gives the sharp comparison in [5, (4), (6)–(8)]. If the two extrema are $m_*,M_*$, balancing the endpoint errors gives optimal rescaling $2/(m_*+M_*)$ and worst relative error $(M_*-m_*)/(M_*+m_*)\ge2/3$. Even normalized sequences of diagonal forms cannot converge on all waves to the required nonzero tensor.

In fact (31a) settles the intersection with this scalar family for every value of the finite constants. In the local part of (5) put $d_1=\lambda_h+c_{\rm met}$ and $d_2=c_{\rm path}$. The $12,13$ and $12,23$ strength entries are $d_1+d_2/4$ and $-d_1+d_2/4$. Both must vanish for any diagonal representation even modulo (38), forcing $d_1=d_2=0$. In that exceptional case the required increment is zero and no strictly positive diagonal cost represents it by itself. The same test applies to the finite polynomial alone with $\lambda_h$ omitted. In particular no unknown cancellation in that polynomial is needed to decide the divergent case.

**The finite local geometry.** There is also an exact criterion for the full local expression with these two coefficients. Set
$$
 \mathscr A_{ij}=\tfrac12\operatorname{sgn}(j-i),\qquad
 R_*=M^{-\mathsf T}\mathscr A M^{-1},\qquad w=Mk,\quad u=Ma .
$$
Then $\Omega(k,a)=w^{\mathsf T}R_* u$. For $w\ne0$, on $u\perp w$ the three eigenvalues relative to (36) are
$$
 d_1,\quad d_1,\quad d_1+d_2 |R_*^{\mathsf T}w|^2/|w|^2 .
 \tag{40}
$$
Indeed the second form is the square of the pairing with $R_*^{\mathsf T}w\perp w$. The factor in the third eigenvalue has exact range
$$
 \frac{|R_*^{\mathsf T}w|^2}{|w|^2}\in
 [\sigma_-,\sigma_+],\qquad
 \sigma_\pm=\tfrac14\pm\tfrac1{2\sqrt5}.
$$
To see this, $\mathscr A s=(3,1,-1,-3)^{\mathsf T}/2$ and $\det\mathscr A=1/16$ by expansion. Thus
$$
 \|R_*\|_{\rm HS}^2
 =\operatorname{tr}(\mathscr A^{\mathsf T}g\mathscr A g)
 =3-\tfrac25|\mathscr A s|^2=1,\qquad
 \det R_*=(\det\mathscr A)/5=1/80.
$$
Take orthonormal axes in which the real skew matrix $R_*$ has two skew blocks with upper entries $r_1,r_2$. One obtains the first plane from a unit eigenvector of $-R_*^2$ and its normalized image under $R_*$, and the orthogonal complement is invariant. Thus $r_1^2+r_2^2=1/2$ and $r_1^2r_2^2=1/80$, giving precisely $\sigma_\pm$. The quotient is their average weighted by the squared lengths of the projections of $w$ on the two planes. Each endpoint occurs exactly in its own plane. For real waves the local cost is positive on the transverse space in every direction exactly when $d_1>0$ and both $d_1+d_2\sigma_\pm>0$. Replacing all three strict signs by weak ones gives semidefiniteness, with the zero eigenspaces read from (40). The full local part is strictly positive there for sufficiently small $h$ since $\lambda_h\to+\infty$.

Even allowing an arbitrary positive cometric, the local expression is a nonzero scalar multiple of a metric cost on every wave exactly when $d_2=0,\ d_1\ne0$. Indeed independent rotations of the two planes just found preserve the expression. By the metric uniqueness argument of §8.2 any realizing cometric is invariant up to scale under these rotations, hence invariant since they preserve its determinant. It must therefore be scalar on each plane with vanishing cross block. Its strength matrix is diagonal in these axes. Writing $F$ now for $w\wedge u$ in these axes, the square of $r_1 F_{12}+r_2 F_{34}$ has mixed entry $r_1 r_2\ne0$ and zero $13,24$ entry. By (38) an alternating difference changing the first would also change the second. Hence $d_2=0$. Sufficiency follows from (36). The divergent logarithm satisfies the metric test with positive coefficient for $h\mu<1$. This comparison of the finite terms uses their convergent expressions and does not evaluate the sign or vanishing of $c_{\rm path}$.

A zero weight annihilates a nonzero plane test and a negative one gives negative cost. Infinite constraints, singular maps and removal of charged generators are outside the comparison. For a single mode, vanishing strength or accidental equality of costs does not test an identity of tensors. The need for mixed-plane terms is a conclusion about the quadratic local response. No replacement action or renormalization flow follows from it.

## 9. Relation to the literature and physical limits {#sec-ou-apph-native-response-scope}

Kikukawa and Yamada [8] expand the overlap operator through two gauge insertions using the Wilson expansion and an inverse-square-root integral. Ishibashi, Kikukawa, Noguchi and Yamada [9, §§2, 4, Fig. 4] analyze both the two-vertex and contact contributions to vacuum polarization. Their four-axis Wilson window $-2r<M_0<0$ has one free pole, and their §4 uses a rotational assumption on the continuum structure. In Adams and Lee [10, §2(iii)] the zero-external-momentum denominator is nonzero away from the origin. The extension discussed in their §6 for naive and staggered fermions requires a symmetry reducing the integral to a taste multiplicity times an integral in the zone of half side length. Here a shift by $\pi$ in one coordinate takes the origin off the zero set, and a shift by $(2\pi/5)s$ takes $\theta_1$ off that set. In particular the standard copies by half-period shifts and a cyclic identification of our three poles by their displacement both fail. We separate the three regions directly.

Liu [11, §§2, 3.1, 6, 7.1, Appendices A, B, D, E] treats finite-volume matching of a four-axis mass-one overlap with Craig's measure to a reconstructed continuum determinant, with a common bound on the continuum inverse in the finite-amplitude theorem (TeX label `thm:finite`). We use the ideas of real-field conjugation of ordered traces, the quarter log trace for the Weyl modulus, resolvent vertices, infinite-volume subtraction and Fourier estimates of the finite-volume difference. Here (12)–(14) test a different phase, (18)–(21) keep the ordered path, and (25)–(34) resolve the three shifted grids. Neither hypercubic averaging nor a continuum phase identification is an input.

The free mass window and higher-order changes of stencil discussed in [12] do not compute (17). The current estimates of [3] concern the section, and the principal comparison of [5] concerns bare symbols. The comparison with previous results is limited to the cited hypotheses and passages. It supports no claim of priority.

This is a written quadratic calculation. It supplies no kernel verification, magnetic inertia input, identification with a two-spin mirror wall, positivity for the coupled fermion measure, proof of an interacting continuum limit or prediction of a renormalization-group trajectory. The supplied classical RH locates the nontrivial zeta zeros on $\operatorname{Re}\rho=1/2$. Counting, isolating and estimating zeros require their own inputs. Neither RH nor an arithmetic calibration enters the argument.

Under the single master connection and common action standard without post hoc fitting in [1, §3] and [13, §15.1], the balance remains **4/4 MODEL, 0/4 first principles**. All four requirements remain open.

1. Derive gauge couplings, heavy thresholds, the absolute mass unit, the Higgs potential and mass and $v/M_P\sim10^{-17}$ from the same action, including continuum matching, higher loops and gravitational corrections at the Planck scale.
2. Select exactly three interacting chiral generations, decouple mirrors and obtain a strictly local gauge-invariant interacting four-dimensional chiral measure with a doubler-free continuum limit.
3. In the same vacuum obtain transferable Yukawa matrices, CKM and PMNS mixing, CP laws and the neutrino mass operator with heavy-sector feedback. Determine whether ultraviolet dimension-six coefficients such as that of $qqq\ell/M_P^2$ vanish to all orders and predict the proton lifetime.
4. Derive Lorentzian diffeomorphism-covariant propagation of massless helicities $\pm2$ in four dimensions and Newton normalization from deficits and common-clock loads. Derive positive $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$ without assuming the cosmic horizon, controlling the electroweak potential and cutoff sensitivity.

## Appendix A. The ordered path and the finite polynomial {#sec-ou-apph-native-response-appendix-order}

### A.1 Factoring the original vertices {#sec-ou-apph-native-response-appendix-marks}

Let $d_j=e_j$ for $j\le4$, $d_5=-s$, $Z a=(d_j^{\mathsf T}a)_{j=1}^5$ and $C_j=\chi(\gamma(Ed_j)-I)/2$. Here $Z$ is the five-row matrix and $v_i$ below denotes a component of the external momentum. In (18) factor the phase at the midpoint of the total displacement out of each scalar line integral. The five coefficients left over for a wave $a$ are
$$
\begin{aligned}
 (B_v a)_i&=\operatorname{sinc}(v_i/2)a_i\qquad(i\le4),\\
 (B_v a)_5&=-\sum_{i=1}^4 e^{iv^{\mathsf T}r_i}
                \operatorname{sinc}(v_i/2)a_i,\qquad
 r_i=\tfrac12\left(\sum_{j<i}e_j-\sum_{i<j\le4}e_j\right).
\end{aligned}
\tag{A1}
$$
Indeed the segment in direction $-e_i$ starts at $-\sum_{i<j\le4} e_j$ and its midpoint is displaced by $r_i$ from $-s/2$. Reversal negates the integrated one-form referred to that same midpoint. With internal traces taken, the two orders of the double integral on one path fill the product of the two intervals. Thus the coefficients with both marks on that path multiply, including the factor $i^2$.

More precisely, in (19) the spin coefficient for a first mark on hop $j$ after this factorization, and that for opposite marks on hops $j,l$ in the same derivative of $H$, are
$$
\begin{aligned}
 X_j(u,v)&=i(C_j e^{i d_j^{\mathsf T}(u+v/2)}
                 -C_j^\dagger e^{-i d_j^{\mathsf T}(u+v/2)}),\\
 Y_{jl}(u)&=-\delta_{jl}(C_j e^{i d_j^{\mathsf T}u}
                      +C_j^\dagger e^{-i d_j^{\mathsf T}u}).
\end{aligned}
\tag{A2}
$$
Write $\mathcal M(v)$ for the $5\times5$ integral (21) with (19) evaluated on $X_j,Y_{jl}$ in the indicated slots, allowing each of the two single marks in the remaining terms to choose its own slot. Then
$$
 L(v)=B_{-v}^{\mathsf T}\mathcal M(v)B_v,\qquad
 B_0=Z,\qquad \mathbf1^{\mathsf T}B_v a=-i\Omega(v,a)+O(|v|^2|a|)
 \tag{A3}
$$
where $\mathbf1$ has five entries. This is just a grouping of derivatives of (8), with the ordered path restored by (A1).

There is an exact finite-spacing version for opposite waves. Replace the angle integral defining $\mathcal M$ by $\langle\cdot\rangle_h$ to define $\mathcal M_h$. Then $h^2\Pi_h(k)=B_{-v}^{\mathsf T}\mathcal M_h(v)B_v$ for $v=hk$. The inversion and interchange argument just below holds for $\mathcal M_h$ as well, because the grid is invariant under inversion for real signs and under shifts by $v$. Write $B_v=L_v+iP_v^{\rm im}$ for the real and imaginary parts in (A1), respectively even and odd in $v$. With $N=\mathcal M_h(v)$ real symmetric, this gives
$$
\begin{aligned}
 h^2\Pi_h(k)={}&L_v^{\mathsf T}N L_v
             +(P_v^{\rm im})^{\mathsf T}N P_v^{\rm im}\\
 &+i\big(L_v^{\mathsf T}N P_v^{\rm im}
             -(P_v^{\rm im})^{\mathsf T}N L_v\big).
\end{aligned}
\tag{A4}
$$
This last part is antisymmetric in the two indices and odd under momentum inversion. An imaginary Fourier entry of this type pairs to a real Hessian on real fields. It is distinct from a variation of the phase of (11). By (31), (32) and (34), $\operatorname{Im}\Pi_h(k)\to0$ at fixed $k$, even after division by $h^2$ in recovering $\Pi_h$.

### A.2 The zero-transfer matrix and its permutation symmetry {#sec-ou-apph-native-response-appendix-symmetry}

Under $(u,v)\mapsto(-u,-v)$ conjugation by $\chi$ interchanges $C_j,C_j^\dagger$. It carries the free matrices to their inverted arguments and gives a minus sign per first mark in (A2), none for the contact. Thus $\mathcal M$ is even. Interchanging the two slots and shifting loop momentum gives symmetry, and spin conjugation $j_s$ at inverted arguments gives reality since the two first marks both change sign. Near $v=0$ one has
$$
 \mathcal M(v)-\mathcal M(0)=O(|v|^2(1+|\log|v||)).
$$
Indeed average the integrands at $v,-v$, use the two-pole square bound of §4.2 within $2|v|$ of a center and the bound $C r(u)^{-4}$ for two transfer derivatives elsewhere from (22) and the smooth marks. The inner bound is $O(|v|^2)$ and the outer integral costs the logarithm.

At zero transfer the integrand of $\mathcal M_{jl}(0)$ is $-\tfrac12\partial_j\partial_l\log\det D_0$ with the five angle arguments in (9) differentiated separately before imposing the closing relation. The marks in (A2) are exactly these derivatives of the hopping terms. This differentiation of the scalar symbol is local off the poles, where both inverses exist. The closing relation is imposed at evaluation throughout. Contracting one slot with $Z$ gives an ordinary total derivative in the four angles of a periodic function of order $O(r^{-1})$. The omitted surface integrals tend to zero as in (27). Thus $\mathcal M(0)Z=0$. The image of $Z$ is $\mathbf1^\perp$, so
$$
 \mathcal M(0)=c_{\rm path}\mathbf1\mathbf1^{\mathsf T},
 \qquad
 c_{\rm path}=-\tfrac12\int_{\mathbb T^4}
  \left.\partial_5^2\log\det D_0\right|_{u_5=-\sum_{i=1}^4u_i}
      \frac{d^4u}{(2\pi)^4}.
 \tag{A5}
$$
The integrand is $O(r^{-2})$. By (A3), replacing $B_v$ by $Z$ in the difference $\mathcal M(v)-\mathcal M(0)$ costs $O(|v|^3(1+|\log|v||))$ in the product. In the constant part the leading cost is exactly $c_{\rm path}\Omega(v,a)^2$.

It remains to identify the polynomial for $Z^{\mathsf T}\mathcal M(v)Z$. This expression retains a permutation symmetry of the free trace coefficients. Every permutation $\pi$ of the five $d_j$ is implemented by an integral unimodular matrix $P_\pi d_j=d_{\pi(j)}$, since any four form an integral basis and their sum with the fifth is zero. The spin vectors $Ed_j$ have equal off-diagonal Gram entries. Thus $O=EP_\pi E^{-1}$ is orthogonal. A unitary spin change implements $\gamma(x)\mapsto\gamma(Ox)$ and $\chi\mapsto(\det O)\chi$. For a reflection with unit normal $n$ use $\chi\gamma(n)$ by anticommutation, and compose reflections.

Under $(u,v)\mapsto(P_\pi^{-\mathsf T}u,P_\pi^{-\mathsf T}v)$ and permutation of marks every term of $H$ and its marked derivatives therefore transforms up to the common sign $\det O$. The spectral sign is odd, cancelling that sign against $\chi$ in $D_{\rm ov}$.

For the marked terms in (19) this can be checked on the same contours. When the sign of $H$ and all its marks reverses, set $z=-z'$ in each integral. Each resolvent supplies a minus sign, as does each mark. There is one more resolvent than marked factors, so the minus from the differential leaves a positive orientation integral around the negative spectrum. At positive derivative order that integral equals minus the one around the positive spectrum, since the integrand decays at least as $|z|^{-2}$ at infinity. The outside $\chi$ cancels this last sign. The loop measure is preserved. Hence the projected cost is invariant under simultaneous permutation of the entries of $p=Zv$ and $q=Za$.

Since $Z^{\mathsf T}Z=G$, the logarithmic term is invariant under that permutation. The remaining quadratic polynomial after removal of $c_{\rm path}\Omega^2$ is transverse by (31) and $\Omega(k,k)=0$. A permutation invariant polynomial of degree two in each of $p,q$ on their zero-sum planes is a linear combination of $|p|^2|q|^2$, $(p^{\mathsf T}q)^2$ and $\sum_j p_j^2 q_j^2$. Indeed one may first extend the polynomial to all five-vectors by orthogonal projection onto the zero-sum planes, which commutes with permutations. Group monomials by equalities among the four indices and remove distinctness restrictions by inclusion-exclusion. Every singleton factor has zero sum. The remaining partitions are two pairs or one block of four.

Setting $q=p$ gives zero by transversality. The ratios of $\sum p_j^4$ to $|p|^4$ differ for $(1,-1,0,0,0)$ and $(1,1,-1,-1,0)$, forcing the third coefficient to vanish and the first two to be opposite. The result is therefore a constant times $|p|^2|q|^2-(p^{\mathsf T}q)^2=a^{\mathsf T}K(v)a$. Restoring the constant matrix contribution proves (31a), with the sign convention for $c_{\rm path}$ fixed by (A5).

### A.3 A nonzero odd Fourier term and the sharp error in (5) {#sec-ou-apph-native-response-appendix-odd}

The ordered path leaves a measurable trace at the next order. Define
$$
\begin{aligned}
 \ell(k)^{\mathsf T}a&=\Omega(k,a),\qquad t_*=s/5,\qquad
 b_*(k)=K(k)t_*=|k|^2s-(s^{\mathsf T}k)k,\\
 H_3(k)&=b_*(k)\ell(k)^{\mathsf T}-\ell(k)b_*(k)^{\mathsf T}.
\end{aligned}
$$
Both $b_*(k)$ and $\ell(k)$ are perpendicular to $k$. The real cubic matrix $H_3$ is antisymmetric. On the actual periods of the box, uniformly for $0<|hk|\le\epsilon_0$,
$$
 \Pi_h(k)=\mathcal T(k;h)
    +\frac{ih}{4\pi^2\sqrt5} H_3(k)\log\frac1{h|Mk|}
    +O_b\big(h(1+|k|)^3\big).
 \tag{A6}
$$
At zero use the same estimate with the middle term zero. Throughout this calculation the imaginary part is taken entry by entry in the Fourier matrix.

To prove this, set $\mathcal Y=gZ^{\mathsf T}$, so $\mathcal Y Z=I$. For a mark on hop $j$, the derivative of the free symbol at a pole is $i z_l\gamma(Ed_j)$ by differentiating (9) in the single angle. Indeed $f=0,\ b<0$ there, so the derivative of $b/\rho$ vanishes. As $M\mathcal Y$ has columns $Ed_j$, the homogeneous matrix for the two marks in (A2) is exactly $\mathcal Y^{\mathsf T}J^0\mathcal Y$. The contact has only a single pole. After subtracting these three homogeneous matrices with the same cutoffs, (26) applies entrywise. Its proof uses only (22), bounded smooth derivatives of the marks and the specified leading vertices. The subtracted integral thus has a Taylor expansion through degree two by §5. Its linear term vanishes since both $\mathcal M$ and the integrated homogeneous parts are even. Using (30) gives
$$
 \mathcal M(v)=\mathcal M(0)+
      \frac{\mathcal Y^{\mathsf T}K(v)\mathcal Y}{4\pi^2\sqrt5}
        \log\frac1{|Mv|}+O(|v|^2).
 \tag{A7}
$$
In particular the last remainder is real. The first four rows of $B_v-Z$ are $O(|v|^2)$, the fifth has linear part $-i\ell(v)^{\mathsf T}$, and the fifth column of $\mathcal Y$ is $-t_*$. Hence
$$
 \mathcal Y B_v=I+i t_*\ell(v)^{\mathsf T}+O(|v|^2).
$$
In (A3) the imaginary part of the constant matrix contribution is $O(|v|^3)$ by (A5) and the last identity in (A3). The real remainder of (A7) gives an imaginary part of at most that order too. The logarithmic matrix, multiplied on both sides using the last expansion, gives $i H_3(v)\log(1/|Mv|)/(4\pi^2\sqrt5)$ as its imaginary term, with error $O(|v|^4(1+|\log|v||))$.

For the real part of $L(v)$ the error in (31) improves to $O(|v|^3)$. By (23) take the average at $v,-v$ before expanding. In (25) the inner region still costs $O(|v|^3)$ as in §5. On $|x|>2|v|$ the odd Taylor terms cancel in the average through degree three. The fourth derivative bound in (26) costs at most a constant times $|v|^4\int_{2|v|}^1 r^{-2}dr=O(|v|^3)$. The homogeneous part is exact in (30). Combining the real and imaginary estimates with (34), whose winding terms are real, proves (A6). By §7.3 one can also add the displayed correction of (A6) to $\mathcal T$ in (5), obtaining error $O_b(h)$ on the same bounded sets for fixed periods. Indeed the added tail divided by $(1+|k|)^8$ is bounded by $C_b h(1+|k|)^{-5}(1+\log(2+|k|))$ for $|hk|>\epsilon_0$. For rounded periods use the actual periods and pulled-back fields here, before any comparison to target periods.

To see sharpness, let $k=\nu e^2$ with $\nu=2\pi/b_2$ and take a fixed unbroken generator $X$ of unit $B$-norm. Set $A_1=X\cos(\nu x_2)$, $A'_3=X\sin(\nu x_2)$, all other components zero. Then $b_*(k)=\nu^2(1,0,1,1)^{\mathsf T}$, $\ell(k)=\nu(-1,0,1,1)^{\mathsf T}/2$, so $(H_3(k))_{13}=\nu^3$. The coefficients at $k$ are $X/2$ and $X/(2i)$ respectively. Since $N_2\ge5$, two equal frequencies here cannot add to a reciprocal lattice vector. Pairing both signs gives
$$
 \frac1{\mathcal V}D^2\Gamma_h[(A,0),(A',0)]
   =\tfrac12\operatorname{Im}(\Pi_h(k))_{13}
   =\frac{h\nu^3}{8\pi^2\sqrt5}\log\frac1{h\sqrt2\,\nu}+O_b(h).
 \tag{A8}
$$
The contribution of $\mathcal T$ to this pair is exactly zero by reality and evenness. Thus the error of (5) cannot in general be reduced to $O_b(h)$ without accounting for this term. The result is a real mixed derivative of the prescribed negative log vacuum.

:::

## Sources {#sec-ou-apph-native-response-references}

Book locators refer to the English texts of *Omega Unification* at the linked revisions.

1. [A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md#L7-L497), Theorem 1, (5)–(8), (13)–(17), §§2.5–2.6 and §3.
2. [H.4.1–2, ordered sources and the five-step light map](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-h16-common-sources.md#L9-L264), especially (2)–(3), and [H.4.5, volume elements](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-h16-common-sources.md#L401-L442).
3. [Exponential locality of the Higgs measure current on the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-native-higgs-current-locality.md#L7-L239), §§1–4, especially (3)–(6), (10)–(12).
4. [The full light system, volume and extraction on the thermal box](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md#L90-L209), (6)–(13). We use the finite-dimensional conventions, with the rectangular extension and signs in [2, 3, 5].
5. [A sharp obstruction to a common metric for coordinate plaquettes and five-step Weyl fields](https://github.com/the-omega-institute/trureturing-books/blob/56d153e169194249cf42548340166a72c7da3e17/books/omega-unification/en/appendix-h-native-principal-geometry.md#L7-L685), §§1–3 and Appendices A–C, especially (4), (14), (A5)–(A8), (B1)–(B5), (C1)–(C2).
6. [A weak Higgs doublet and the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md#L200-L290), proof §§4–5.
7. [Flat Regge lattice and conserved-source pole](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/ch10-regge-gravity-and-spin2.md#L228-L257), §§10.2–10.2.1.
8. Y. Kikukawa and A. Yamada, [Weak coupling expansion of massless QCD with overlap Dirac operator and axial U(1) anomaly](https://arxiv.org/abs/hep-lat/9806013), expansion in $X_0,X_1,X_2$ through the display labeled `eqn:dex` in the TeX source. [DOI](https://doi.org/10.1016/S0370-2693(99)00021-0).
9. M. Ishibashi, Y. Kikukawa, T. Noguchi and A. Yamada, [One-loop Analyses of lattice QCD with the overlap Dirac operator](https://arxiv.org/abs/hep-lat/9911037), §§2, 4, Fig. 4(a)–(b). [DOI](https://doi.org/10.1016/S0550-3213(00)00186-3).
10. D. H. Adams and W. Lee, [Structure of logarithmically divergent one-loop lattice Feynman integrals](https://arxiv.org/abs/0709.0781), §2(iii), §§3–4 and the closing discussion of tastes in §6. [DOI](https://doi.org/10.1103/PhysRevD.77.045010).
11. Z. Liu, [Matching lattice and continuum chiral determinants at finite volume](https://arxiv.org/abs/2611.16544v1), §§2, 3.1, 6, 7.1, Appendix A on the quadratic coefficient, Appendix B on vertices, Appendix D on vacuum polarization and Appendix E on Taylor bounds for local terms (TeX labels `eq:vacmatch` and `eq:jetsymbolerror`).
12. Chapter 7, [five-step free window](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L45-L73) and [free matching](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L758-L771).
13. Chapter 15, [§15.1, four-question standard and arithmetic scope](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L23).
