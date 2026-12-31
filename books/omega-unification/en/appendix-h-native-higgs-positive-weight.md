# A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap {#sec-ou-apph-native-higgs-positive-weight}

Can one local probability law provide the gap needed by the five-step Weyl measure, the universal stiffness of the full Weyl generation and reflection positivity for mixed gauge and Higgs observables? Yes. On periodic rectangular four-dimensional lattices with all sides at least five, we construct a family of bosonic weights with hard cutoffs. For all common real spin boundary signs, both Wilson blocks have a volume-independent positive gap on the support of the law. A positive margin persists along the original Higgs alignment path. At every real power $p\ge63$ of the local factors, the mixed inequality holds for every coordinate reflection, including the reflection through both a site layer and a link layer on $5^4$.

Two local comparisons pose different problems. Close agreement between the two routes around a plaquette controls a commutator of translations, while transport around long loops can still be large. We compare ordered translations with commuting phases on an auxiliary finite window of integers, keeping the closing fifth step in the error estimate. At a reflection plane we must compare two entire slices of fields. We express the weight at its actual power as an inner product by integrating a positive mixture of ball intersection volumes. We then integrate the crossing links with Haar measure. The same local action thus selects a usable field domain and passes the reflection test on it.

## 1. Fields, weight and result {#sec-ou-apph-native-higgs-positive-result}

Let $X=\prod_{\mu=1}^4\mathbb Z/\ell_\mu\mathbb Z$ with $\ell_\mu\ge5$. Put

$$
\begin{aligned}
 G&=G_6=S(U(3)\times U(2)),\qquad D=V\oplus W=\mathbb C^3\oplus\mathbb C^2,\\
 \mathcal R&=D^*\oplus\Lambda^2D .
\end{aligned}
$$

A positive coordinate edge $e=(x,y)$, $y=x+\hat\mu$, carries transport $U_{xy}=(A_{xy},B_{xy})\in G$ from $y$ to $x$, with the inverse on reversal. At each site prescribe an arbitrary radius $r_x>0$ and write $\phi_x=r_x n_x$, $n_x\in S^3\subset W$. The reference measure $d\lambda$ is the independent product of probability Haar measures on the positive links and round probabilities at the sites. For $k\in G^X$ the action is

$$
 U_{xy}\mapsto k_xU_{xy}k_y^{-1},\qquad n_x\mapsto W(k_x)n_x .
$$

Count each coordinate plaquette once and write $U_\square$ for its ordered boundary transport. Use the unnormalized Hilbert–Schmidt norm $\|M\|_{\rm HS}^2=\operatorname{Tr}(M^\dagger M)$ and put

$$
 \epsilon_\square=\|\mathcal R(U_\square)-I\|_{\rm HS},\qquad
 d_e=\|n_x-B_{xy}n_y\|,\qquad \delta=\max_e d_e .
 \tag{1}
$$

For instance, if $n_x$ and $B_{xy}n_y$ differ by a phase $e^{i\theta}$, then $d_e=2|\sin(\theta/2)|$. The defect can reach $2$ on a single complex ray.

**The operator under consideration.** For $R=D^*,\Lambda^2D$ use $\mathbb C^4\otimes\ell^2(X,R)$ with counting measure and common signs $\eta_\mu\in\{1,-1\}$. In coordinate representatives $0,\ldots,\ell_\mu-1$ take

$$
 (T_\mu f)(x)=\eta_\mu^{\mathbf1_{x_\mu=\ell_\mu-1}}R(U_{xy})f(y),
 \qquad T_5=(T_1T_2T_3T_4)^\dagger .
 \tag{2}
$$

The fifth step includes every sign induced by the product. The transports in (1) carry no spin signs. With Pauli matrices $X_1,X_2,X_3$ in $x,y,z$ order and common mass $139/40$, set

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_\mu&=\gamma_\mu-\frac{1-1/\sqrt5}{4}\sum_{\nu=1}^4\gamma_\nu
 \quad(\mu\le4),\qquad v_5=-\sum_{\mu=1}^4 v_\mu,\\
 H_R^W&=\frac{61}{40}\chi\otimes I+
 \sum_{\mu=1}^5\left(\frac{\chi(v_\mu-I)}{2}\otimes T_\mu+\mathrm{h.c.}\right),\\
 \Delta(U)&=\min_R\min_{\lambda'\in\operatorname{spec}H_R^W}|\lambda'|.
\end{aligned}
\tag{3}
$$

We use the notation of the five-step Higgs current theorem [@thm-ou-apph-native-higgs-current-locality] (see [1, (1)–(5)]). With $e_2=(0,1)^t$, align the fields and interpolate in the aligned frames by

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},
 \qquad a_x'=(I_3,S(n_x)^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy}S(n_y),\qquad z=B'e_2,\\
 U_t'(xy)&=(A_{xy},\exp(t\log S(z))\operatorname{diag}(\det B',1)),\\
 \gamma&=\min_{0\le t\le1}\Delta(U_t'),\qquad
 b(u)=4u(1+\sqrt{1-u^2/4}).
\end{aligned}
\tag{4}
$$

Use the principal logarithm on $\delta<2$. The links at $t=0$ fix $e_2$. At $t=1$ they give the aligned input.

**Constants and parameters.** Put $\theta_5=-\sum_{\mu=1}^4\theta_\mu$ on the four-torus of angles. The trigonometric sums below include the fifth term. Define

$$
\begin{aligned}
 \bar s&=\tfrac15\sum_\mu\sin\theta_\mu,\\
 h(\theta)^2&=\left(61/40-\sum_\mu\cos\theta_\mu\right)^2
       +\sum_\mu(\sin\theta_\mu-\bar s)^2,\qquad h\ge0,\\
 c_0&=\min_{\theta\in\mathbb T^4} h(\theta).
\end{aligned}
\tag{5}
$$

One may simply take $c=1/1000$. More generally, choose $0<c\le c_0$ and put

$$
\begin{aligned}
 N&=\lceil32\pi/c\rceil,\qquad a_*=\frac{c}{48N},\qquad g_0=\frac c2,\\
 0&<a\le a_*,\qquad 0<d\le g_0/8,\qquad g=g_0-b(d).
\end{aligned}
\tag{6}
$$

The integer $N$ is the side of an auxiliary window in the proof. The lattice need not accommodate that window. The cutoffs $a,d$ control the plaquette and edge defects, respectively. Put $K=63$, $L=4K$, $u(t)=t-\log(1+t)$ and $C=u(L)$. The choice of $u$ serves two purposes. The relations $u'(0)=0,\ u''(0)=1$ give the gauge quadratic term. The alternating derivative signs of $u'(t)/t=1/(1+t)$ on $t>0$ help us handle nonintegral powers directly in §2.5. For $t\ge0$ and $p>0$ take

$$
 w_p(t)=(1-u(t)/C)_+^p,\qquad y_+=\max(y,0).
 \tag{7}
$$

Choose a finite bare power $\alpha>0$ and a finite inverse temperature $\beta>0$. The actual power is $p=\alpha\beta$. Let $S_G,S_H$ be the respective sums of negative logarithms of the plaquette and edge factors below at power $\alpha$, and put $S=S_G+S_H$. Set $-\log 0=+\infty$ and $e^{-\beta\infty}=0$. Consider

$$
\begin{aligned}
 W_p(U,n)&=e^{-\beta S}
 =\prod_\square w_p(L\epsilon_\square/a)
   \prod_e w_p(Ld_e/d),\\
 Z_p&=\int W_p\,d\lambda,\qquad d\mu_p=Z_p^{-1}W_p\,d\lambda,\\
 \kappa_{\rm arc}&=\frac{\alpha L^2}{C a^2},\qquad
 \kappa_{\rm eff}=\beta\kappa_{\rm arc}.
\end{aligned}
\tag{8}
$$

**Reflection test.** Choose any coordinate $j$ of period $l$ and any $b_0\in\mathbb Z/l\mathbb Z$. Let $\vartheta$ replace it by $b_0-j\bmod l$ and leave the other coordinates fixed. The reflected fields are $n_{\vartheta x}$ and $U_{\vartheta x,\vartheta y}$ with inversion on reversed links. Write $\Theta F=\overline{F\circ\vartheta}$. Choose either closed half between the two reflection planes. The positive-half algebra consists of all bounded complex Borel functions of the site directions in that half and all links with both endpoints there. It includes directions and tangential links in fixed planes. Links crossing a plane are integrated out. Section 2.5 specifies the layers.

::: {.theorem #thm-ou-apph-native-higgs-positive-weight title="Local weight, uniform gap and mixed reflection positivity" status="written-proof" proof="pf-ou-apph-native-higgs-positive-weight" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2365"}

For every such box, all positive radii and all common real spin signs, $1/1000<c_0\le1/40$ and (6)–(8) have the following properties.

1. The law $\mu_p$ is a locally gauge-invariant probability with $0<Z_p<1$. Its positive-density set $\Omega$ is defined exactly by all $\epsilon_\square<a$ and $d_e<d$. It contains an open set with independent curvature and relative phase fluctuations. The support of the probability is exactly $\overline\Omega$.
2. On the entire support, $\Delta(U)>g_0$, $\delta\le d<1$, the minimum distance from the transported unit columns $B_{xy}n_y$ to the antipodes $-n_x$ is at least $\sqrt{4-d^2}$, and $\gamma\ge\Delta(U)-b(\delta)>g>0$. At these common margins the equivariant unit section with its original phase, its current and locality bounds, the curvature identity and all loop identities apply, including paths with gauge-related endpoints.
3. For every unrescaled Hermitian generator $X_A$, the Hessian of the gauge action at the identity per independent plaquette is $\kappa_{\rm arc}\operatorname{Tr}_{\rm Weyl}(X_A^2)$. The gauge part of the actual negative log density uses $\kappa_{\rm eff}$ in its place. Each quadratic Taylor coefficient is half the respective Hessian. The Higgs edge term is separate.
4. For an even period with two fixed site planes, every $p>0$ gives

$$
 \int (\Theta F)F\,d\mu_p\ \ge\ 0 .
 \tag{9}
$$

For an even period with two link planes or an odd period with one site and one link plane, (9) holds for every real $p\ge K$. In each case it holds on the entire positive-half algebra above and extends to its $L^2(\mu_p)$ closure. The test uses $(U,n)$. Direct reflection of the original columns $\phi$ requires a radius sector with $r_{\vartheta x}=r_x$.

For fixed $a,d$ and adjustable inverse temperature the bare stiffness ranges over $(0,\infty)$. At given $\alpha$, two site planes allow all $\beta>0$, while the guarantee for a reflection with a link plane is $\beta\in[K/\alpha,\infty)$. The effective stiffness ranges over $(0,\infty)$ and $[KL^2/(Ca^2),\infty)$, respectively. Conversely, at fixed $\beta>0$ two site planes allow arbitrary positive bare stiffness. The stated range for a link plane is $\kappa_{\rm arc}\ge KL^2/(\beta Ca^2)$. For example $c=1/1000,\ a=a_*,\ d=g_0/8,\ \alpha=K,\ \beta=1$ attains both upper cutoff endpoints and the lower effective stiffness for link planes on all boxes simultaneously. These are the ranges proved for this construction. Optimality of the lower endpoint for link planes is open here.

:::

::: {.proof #pf-ou-apph-native-higgs-positive-weight}

The proof follows Auric and Lexa, *Omega Unification*, [original English text, Theorem 1 and proof §§2.1–2.6](https://github.com/the-omega-institute/trureturing-books/blob/053bcfaae2a67da4f81a8166fd7d5b632ccc7047/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md#L119-L441).

**2.1 Locality and support of the probability**

Changing the starting point of a plaquette conjugates the transport, and reversing orientation also inverts it. Both preserve the norm in (1). A gauge change likewise conjugates each plaquette and multiplies the difference vector on an edge by a common unitary. Haar probability is bi-invariant, and round probability is invariant under $U(2)$. Thus both the action and the measure are gauge invariant. Each site starts four edges and six plaquettes in the chosen orientations. Each edge belongs to six plaquettes and one Higgs factor. All parameters can be fixed across volumes. Independent gauge frames at the endpoints also intertwine (2), since internal matrices cancel along the ordered product.

Since $u(0)=0$ and $u'(t)=t/(1+t)$, $w_p$ is continuous, lies between $0$ and $1$, equals $1$ only at $t=0$ and vanishes exactly for $t\ge L$. This gives the strict conditions for $W_p>0$. Identity links and a constant direction give $W_p=1$, with $W_p>1/2$ nearby. Every nonempty open set contains an open product of nonempty sets. Each factor has positive measure since finitely many translates or rotations cover its compact space. Taking a single link with weak block $-I_2$ and color block $I_3$ with constant directions gives $d_e=2>d$, so $W_p=0$ in a neighborhood. This proves $0<Z_p<1$ without a volume-independent lower bound on probability. Continuity and full support of the reference measure give

$$
 \operatorname{supp}\mu_p=\overline{\Omega}
 \subseteq\{\max_\square\epsilon_\square\le a,\ \delta\le d\}.
 \tag{10}
$$

Indeed every neighborhood of a point of the closure meets $\Omega$ in a nonempty open set. Outside the closure there is a neighborhood of zero density. The precise test for support at equality is simultaneous approximation by fields satisfying all the strict conditions. We use just the inclusion on the right, so the estimates cover every attainable boundary point. Reaching or exceeding a cutoff gives action $+\infty$, even at zero-density points in the support.

Start at identity links and constant direction $e_2$. Change just the color block of one link to $\operatorname{diag}(e^{i\xi},e^{-i\xi},1)$. In each incident plaquette the dual has two and the exterior square six nontrivial phases, giving defect $4\sqrt2|\sin(\xi/2)|$. Independently, change $e_2$ at one site to $e^{i\psi}e_2$. Every adjacent edge has defect $2|\sin(\psi/2)|$. With the modified site as $x$ on an outgoing edge, the gauge invariant $n_x^\dagger B_{xy}n_y=e^{-i\psi}$ detects even the sign of the phase. The two defects increase strictly for small positive angles and vary independently in open intervals. With both angles small and nonzero, the strict inequalities and nontrivial readings persist on a full open neighborhood, allowing nondiagonal perturbations. Pure gauges cannot give this curvature. Approaching the cutoffs from below realizes equality in either or both classes of bounds in (10) on the support.

**2.2 A quantitative lower bound for the free symbol**

Replacing the shifts in (2) by the five phases $e^{i\theta_\mu}$ gives the spin matrix

$$
 H(\theta)=\chi(61/40-\sum_\mu\cos\theta_\mu)
              +i\chi\sum_\mu v_\mu\sin\theta_\mu .
$$

The four Clifford matrices anticommute in pairs and square to $I$. The matrix of real coefficients of the first four $v_\mu$ is $I-(1-1/\sqrt5)\mathbf1\mathbf1^t/4$, whose square is $I-\mathbf1\mathbf1^t/5$. Adjoining their negative sum gives the Gram matrix $(\delta_{\mu\nu}-1/5)$ of five vectors. The Hermitian involution $\chi$ anticommutes with each, so $H(\theta)^2=h(\theta)^2 I$. This is the full-torus free symbol of [1, §2, (9)]. The first four angles $\pi/3$ give fifth angle $2\pi/3$ modulo $2\pi$ and $h=1/40$.

For a lower bound requiring no minimization, suppose $h\le e=1/1000$. Write $s_\mu=\sin\theta_\mu$. Then $\sum_\mu|s_\mu-\bar s|\le\sqrt5 e$, and some cosine has absolute value at least $(61/40-e)/5>3/10$. Any two sines differ by at most $2e$, so their squares differ by at most $4e$. All the cosines therefore have absolute value greater than $\sqrt{9/100-4e}>2/7$. Throughout the interval spanned by the sines and their mean, the derivative of $\arcsin$ is at most $7/2$. Set $\omega=\arcsin\bar s$. Replace each angle by $\omega$ or $\pi-\omega$ according to the sign of its cosine. With suitable representatives modulo $2\pi$, the sum of absolute errors is at most $(7/2)\sqrt5 e<8e$.

If $k$ cosines are positive, write $q=2k-5$. The Lipschitz bound for cosine and closure of the five angles give an integer $j$ with

$$
 |q\cos\omega-61/40|<9e,\qquad
 |q\omega+(5-k)\pi-2\pi j|<8e .
$$

The first inequality forces $k=4$ or $5$. Put $\omega_*=(2\pi j-(5-k)\pi)/q$. Since $|\omega|<\pi/2$ and $|\omega_*-\omega|<8e/q$, the possibilities are $\pm\pi/3$ for $k=4$ and $0,\pm2\pi/5$ for $k=5$. Thus $q\cos\omega_*$ belongs to $\{3/2,5,5(\sqrt5-1)/4\}$, the last value following by summing fifth roots of unity. Each value has distance greater than $1/50$ from $61/40$, using $\sqrt5>559/250$ for the last one. Yet the two inequalities give distance less than $17e<1/50$, a contradiction. Compactness now gives $c_0>1/1000$.

**2.3 From plaquettes to both interacting blocks**

Fix either $R$. The two paths $T_iT_j$ and $T_jT_i$ have the same endpoint permutation. Their wrap signs in each direction agree because the other step leaves that coordinate unchanged. The ratio of their transports is the plaquette transport up to conjugation and inversion. By (10),

$$
 \|[T_i,T_j]\|\le\max_\square\|R(U_\square)-I\|
 \le\max_\square\epsilon_\square\le a,\qquad 1\le i<j\le4 .
 \tag{11}
$$

Matrix norms without subscripts are operator norms. This estimate covers both blocks because (1) adds their squared Hilbert–Schmidt norms.

On $\mathbb Z$ put $v(j)=\sqrt{2/(N+1)}\sin(\pi j/(N+1))$ for $1\le j\le N$ and zero elsewhere. Summing the squared sines by a geometric series gives $\|v\|_2=1$. On the window, $v(j-1)+v(j+1)=2\cos(\pi/(N+1))v(j)$. Multiply by $v(j)$ and sum to get

$$
 \|v(\cdot+1)-v\|_2=2\sin\frac{\pi}{2(N+1)}
 \le\frac{\pi}{N+1}.
$$

Let $w(n)=\prod_{j=1}^4 v(n_j)$ and $T^n=T_1^{n_1}\cdots T_4^{n_4}$. On the auxiliary angle torus with probability Haar measure define

$$
 (Jf)(\theta)=\sum_{n\in\mathbb Z^4}w(n)e^{-i n\cdot\theta}T^n f,
 \qquad (M_i u)(\theta)=e^{i\theta_i}u(\theta).
$$

The map $J$ acts trivially on spin. Orthogonality of the characters and unitarity of every $T^n$ make $J$ isometric, even when many integer indices reach the same site in the original box. The coefficient of $JT_i-M_iJ$ at $n$ is

$$
 w(n)(T^n T_i-T^{n+\hat i})+
 (w(n)-w(n+\hat i))T^{n+\hat i}.
$$

In the first term we move the rightmost $T_i$ past at most $(4-i)N$ factors, at cost at most $a$ per interchange. Apply character orthogonality to each term separately, then the triangle inequality, to obtain

$$
 \|JT_i-M_iJ\|\le e_i:=\frac{\pi}{N+1}+(4-i)Na .
 \tag{12}
$$

The reverse shift has the same bound by $JT_i^\dagger-M_i^\dagger J=-M_i^\dagger(JT_i-M_iJ)T_i^\dagger$. Replacing the four factors in order costs at most $\sum_{i=1}^4e_i$. The same inverse identity for this product gives that bound for $T_5$ against $M_5=(M_1M_2M_3M_4)^\dagger$.

For a forward and backward hopping pair let the corresponding errors be $D_+,D_-$. After left multiplication by $\chi$ the error is $(v_i-I)D_+/2-(v_i+I)D_-/2$, suppressing tensor products. Since $v_i^2=4I/5$, the two absolute coefficients on each eigenspace sum to one. The error is at most $\max(\|D_+\|,\|D_-\|)$. Sum over all five pairs and write $\mathcal H$ for pointwise multiplication by $H(\theta)$. This gives

$$
\begin{aligned}
 \|JH_R^W-\mathcal H J\|&\le2\sum_{i=1}^4 e_i
 \le\frac{8\pi}{N+1}+12Na<\frac c2,\\
 \|H_R^W f\|&\ge\|\mathcal H Jf\|-\|(JH_R^W-\mathcal H J)f\|\\
 &\ge\left(c_0-\frac{8\pi}{N+1}-12Na\right)\|f\| .
\end{aligned}
\tag{13}
$$

Strictness follows from $N+1>32\pi/c$ and $12Na\le c/4$. Since (5) holds on the entire torus, (13) gives $\Delta>g_0$ for every volume, all wraps and both $R$ at once. This comparison requires no commuting approximants on the original space.

By the parallelogram identity, $\min_e\|n_x+B_{xy}n_y\|=\sqrt{4-\delta^2}$. In (4) we have $\|I-S(z)\|=\|e_2-z\|=d_e$, and $\delta\le d\le c/16<1$. Thus the path estimate in [2, proof, §4] on $5^4$ and its rectangular extension in [1, §2] apply directly. For eigenangles $\pm\theta$ of $S(z)$ with $0\le\theta<\pi$, $\|I-S(z)\|=2\sin(\theta/2)$. The weak block is at distance $2\sin((1-t)\theta/2)\le d_e$ from its final value. The color block and weak determinant are fixed, so only $W^*$ and $V\otimes W$ change. With the common real signs unchanged, these path estimates give changes of at most $\delta$ in each coordinate step and at most $4\delta\sqrt{1-\delta^2/4}$ in the inverse product. Consequently

$$
 \gamma\ge\Delta(U)-b(\delta)>g_0-b(d)=g>0 .
 \tag{14}
$$

Indeed $b'(u)=4+4(1-u^2/2)/\sqrt{1-u^2/4}>0$ for $0\le u<1$, and $b(u)<8u$ for $0<u<1$. In fact $g=(g_0-8d)+d^3/(1+\sqrt{1-d^2/4})$, strictly positive even at $8d=g_0$. Equation (14) controls the path gap without requiring the whole path to stay in the support of the law. At $\delta=0$ the path is constant. More generally, equality $8\delta=\Delta>0$ also suffices, since the hopping pair bounds give $\Delta\le261/40$ and hence $\delta<1$. Knowing only $b(\delta)=\Delta$ gives zero as a lower bound. One can still examine the actual $\gamma$ separately. The point $\delta=1$ is still in the logarithm chart. At $\delta=2$ some edge gives $S(z)=-I$. At $\gamma=0$ gapped transport breaks down, and $\Delta=0$ already precludes a gapped splitting at the input.

**2.4 Universal stiffness**

For $X_A=\operatorname{diag}(X_V,X_W)$ with $X_A^\dagger=X_A$ and $\operatorname{Tr}_D X_A=0$, use radians and $U=\exp(i\vartheta X_A)$. Denote the corresponding Hermitian generator in $\mathcal R$ by $X_{\mathcal R}$, so $\mathcal R(U)=\exp(i\vartheta X_{\mathcal R})$. Let $x_1,\ldots,x_5$ be the eigenvalues of $X_A$. The Weyl trace over one complete generation is

$$
\begin{aligned}
 Q_{\rm W}(X_A)&=\operatorname{Tr}_{\rm Weyl}(X_A^2)
 =\operatorname{Tr} X_{\mathcal R}^2\\
 &=\sum_i x_i^2+\sum_{i<j}(x_i+x_j)^2
 =4\operatorname{Tr}_D X_A^2 .
\end{aligned}
\tag{15}
$$

The dual negates the weights, the exterior square adds them in pairs, and $(\sum_i x_i)^2=0$ simplifies the cross terms. Polarization gives the bilinear form on arbitrary pairs of generators. In the convention of [3], color and weak generators each have trace square $1/2$ in their fundamental representation. Hypercharge is $Y=\operatorname{diag}(-2,-2,-2,3,3)/6$ and electric charge is $T_3+Y$. Here $T_3$ acts by $\operatorname{diag}(1/2,-1/2)$ on $W$ and vanishes on $V$. On $V^*,W^*,\Lambda^2 V,V\otimes W,\det W$ the hypercharges are $1/3,-1/2,-2/3,1/6,1$, respectively, corresponding to $d_R^c,L_L,u_R^c,Q_L,e_R^c$. Traceless blocks are orthogonal to block scalars. Thus the full trace squares for color, weak isospin, hypercharge and electric charge are $2,2,10/3,16/3$, respectively. This recovers the trace ratios $(10/3)/2=5/3$ and $2/(16/3)=3/8$. There is no spin multiplicity or freedom to weight separate multiplets. Gauge singlets add zero.

Set $U_\square=\exp(i\vartheta X_A)$. Expanding $2-2\cos(\vartheta x)$ on each eigenvalue gives $\epsilon_\square^2=\vartheta^2 Q_{\rm W}(X_A)+O(\vartheta^4)$. Since $u(t)=t^2/2+O(t^3)$,

$$
 -\log w_\alpha(L\epsilon_\square/a)
   =\tfrac12\kappa_{\rm arc}\,\vartheta^2 Q_{\rm W}(X_A)
      +O(|\vartheta|^3).
 \tag{16}
$$

The radial derivative vanishes at zero, and the radial second derivative and the first derivative divided by the radius have the same limit. Thus the function is indeed twice continuously differentiable in Euclidean coordinates. For $X_A\ne0$, the next term $-t^3/3$ of $u(t)$ makes the remainder in (16) equal to $-\alpha L^3 Q_{\rm W}(X_A)^{3/2}|\vartheta|^3/(3Ca^3)+O(\vartheta^4)$. Thus the action has no third derivative at the origin. Counting each unoriented plaquette once in (16) matches $g_A^{-2}=\kappa_{\rm arc}Q_{\rm W}(X_A)$ of [3, Clause 4], with coefficient $1/(2g_A^2)$ per independent plane. If stiffness denotes the coefficient of $\vartheta^2 Q_{\rm W}(X_A)$ itself, its value is $\kappa_{\rm arc}/2$. At identity links set $U_e=\exp(i\vartheta X_e)$. The first-order plaquette generator is the oriented sum $\sum_{e\in\partial\square}\pm X_e$, with minus on reversed edges. Substituting in (16) and summing over plaquettes gives the gauge quadratic form in the actual link variables.

At $d_e=0$ take $\dot U_e=iX_eU_e$ and unit-sphere tangents $\dot n_x,\dot n_y$. The edge contributes the separate quadratic Taylor coefficient

$$
 \frac{\alpha L^2}{2Cd^2}
 \|\dot n_x-i(X_e)_W B_{xy}n_y-B_{xy}\dot n_y\|^2 .
 \tag{17}
$$

The vector inside the norm is the first variation of the mismatch. Even with the directions fixed, this can contribute a weak-link response. We keep it separate from gauge stiffness. The normalized negative log density relative to $d\lambda$ is $\beta S+\log Z_p$, so where defined, the field derivatives acquire a factor $\beta$ and the log density itself has the opposite sign. The ranges follow by $\alpha=\kappa_{\rm arc}Ca^2/L^2$ and $p=\alpha\beta$. Taking $a=a_*$ attains the smallest effective stiffness $KL^2/(Ca_*^2)$ in the stated range for reflections with a link plane at fixed $c$.

**2.5 The actual weight across a reflection plane**

**An inner product for real powers.** The five unitary blocks of $\mathcal R$ are $V^*,W^*,\Lambda^2V,V\otimes W,\det W$ of dimensions $3,2,3,6,1$. Separating real and imaginary parts within each block realizes Hilbert–Schmidt distance as Euclidean distance in real dimension $2(9+4+9+36+1)=118$. Directions require just four real coordinates. We will show that $w_p(\|x-y\|)$ on $\mathbb R^{119}$ is an inner product of unit vectors whenever $p\ge K$. Pad smaller spaces by zeros and rescale the coordinates to rescale distance.

First take $K\le p\le2K$. Put $m=60$, so $119+2=2m+1$ and $K=m+3$. Write $f(t)=w_p(t)$ and set

$$
 G_p(t)=-f'(t)/t,\qquad H_p(x)=-G_p'(\sqrt x).
$$

Use the right limit at $G_p(0)$. In $H_p$ we differentiate in the radius before evaluating. Direct differentiation for $0<t<L$ gives

$$
\begin{aligned}
 G_p(t)&=\frac{p}{C^p}\frac{(C-u(t))^{p-1}}{1+t},\\
 H_p(t^2)&=\frac{p}{C^p}(C-u(t))^{p-2}B_p(t),\\
 B_p(t)&=\frac{p-2}{1+t}+
 \frac{C-p+2+\log(1+t)}{(1+t)^2}.
\end{aligned}
\tag{18}
$$

The functions $G_p,H_p$ vanish at and beyond their respective right endpoints. We need $(-1)^jH_p^{(j)}(x)\ge0$ for $0<x<L^2$ and $0\le j\le m+1$. Start with $B_p$. The $j$th derivative of its second term times $(-1)^j$ equals

$$
 \frac{(j+1)!}{(1+t)^{j+2}}
 \left(C-p+2+\log(1+t)-\sum_{i=2}^{j+1}\frac1i\right).
$$

This follows by successive differentiation, with empty sum at $j=0$. Since $e^K>1+K+K^2/2>1+4K$, we have $C>3K$ and hence $C-p+2>K+2>m+1$. The first term clearly has the required signs as well. Composition with $\sqrt x$ preserves them. Each term of the order-$j$ chain rule containing outer derivative $q$ also contains $q$ derivatives of the square root of total order $j$, whose product has sign $(-1)^{j-q}$.

Next let $A(x)=C-u(\sqrt x)>0$. Since $-A'(x)=1/(2(1+\sqrt x))$, the derivatives of $A$ also alternate in sign. The derivatives of $y^{p-2}$ for positive $y$ through order $m+1$ are nonnegative because $p-2\ge m+1$. Thus $A^{p-2}$ has alternating derivative signs through these orders. The product rule gives the claimed signs for $H_p$. At $L^2$ the function $A$ has a simple zero from the left. Hence the left limits of $H_p$ and its derivatives through order $m$ vanish, and its derivative of order $m+1$ is bounded near that endpoint.

Use Taylor's formula with integral remainder at $L^2$. With the positive measure

$$
 d\nu(y)=\frac{(-1)^{m+1}}{m!} H_p^{(m+1)}(y)\,dy,
 \qquad 0<y<L^2
$$

we get $H_p(x)=\int(y-x)_+^m\,d\nu(y)$. The density is continuous on the open interval, so $\nu$ is $\sigma$-finite even if it has infinite mass near zero. Start with $0<x<L^2$, then extend to $x=0$ by monotone convergence and the right limit in (18). With $x=r^2$ we have $H_p(r^2)=-G_p'(r)$. Integrating from $t$ to $L$ and using Tonelli's theorem gives

$$
 G_p(t)=\int\left[\int_t^\infty (y-r^2)_+^m\,dr\right]d\nu(y).
 \tag{19}
$$

In $\mathbb R^{2m+1}$ the intersection volume of two balls of radius $\sqrt y/2$ with centers a distance $t$ apart equals the bracket times $\omega_{2m}4^{-m}$, where $\omega_{2m}$ is the volume of the unit ball in $2m$ dimensions. For overlapping balls, slice parallel to the bisecting plane. Twice the cap integral runs in the axial coordinate from $t/2$ to $\sqrt y/2$. Substituting $r/2$ for this coordinate gives the formula, with both sides zero when the balls are disjoint or tangent.

Let $I_y$ be the indicator of the ball of this radius centered at zero and $b_y(v)=\int_{\mathbb R^2}I_y(v,z)\,dz$ for $v\in\mathbb R^{119}$. The intersection volume is the inner product of two translated indicators. Integrate over the relative displacement in the last two coordinates and use polar coordinates to obtain

$$
\begin{aligned}
 f(\|x-x'\|)&=\int_{\|x-x'\|}^\infty tG_p(t)\,dt\\
 &=\frac1{2\pi}\int_{\mathbb R^2}
       G_p(\sqrt{\|x-x'\|^2+\|z\|^2})\,dz\\
 &=\frac{4^m}{2\pi\omega_{2m}}\int d\nu(y)
    \int_{\mathbb R^{119}} b_y(v-x)b_y(v-x')\,dv .
\end{aligned}
\tag{20}
$$

For the last line, integration over the relative displacement gives the marginal of the second ball, then integration over the last two coordinates of the first ball gives its marginal. All integrals are nonnegative. At $x=x'$ the value is $f(0)=1$, giving unit vectors in an $L^2$ space. Use its complexification for complex observables. For any real $p\ge K$, put $n=\lfloor p/K\rfloor\ge1$, so $K\le p/n\le2K$. The $n$-fold tensor product of the vectors for $w_{p/n}$ gives $w_p$, including its zeros. This proves the assertion for the powers used in the law without assuming that arbitrary fractional powers preserve positive definiteness. For example, $\alpha=2K$ allows $\beta=1/2$. Taking $\alpha=1,\ \beta=63.5$ gives a nonintegral actual power as well.

**Splitting the periods.** Put $h_0=\lfloor l/2\rfloor$. Up to translation of the origin and interchange of the halves, the table covers every reflection. Intervals include their endpoints. The crossing edges are listed by their layers, one edge at each transverse position.

| Period and reflection | Positive site layers | Fixed layers | Crossing edges |
| --- | --- | --- | --- |
| $l=2h_0,\ j\mapsto-j$ | $0,\ldots,h_0$ | $0,h_0$ | None |
| $l=2h_0,\ j\mapsto1-j$ | $1,\ldots,h_0$ | None | $(0,1),(h_0,h_0+1)$ |
| $l=2h_0+1,\ j\mapsto-j$ | $0,\ldots,h_0$ | $0$ | $(h_0,h_0+1)$ |

A translation changes $b_0$ by an even integer, giving one class for an odd period and two classes distinguished by parity for an even period. At $l=5$ the halves are $0,1,2$ and $0,4,3$. They share the variables at $0$, and the links between $2$ and $3$ are integrated out. Reflection preserves the reference measure, including invariance of Haar measure under inversion on reversed links. It changes plaquettes only by relocation, choice of base point or inversion, and preserves $d_e$ on reversal. Hence it preserves the full density.

**Integration across a whole layer.** For each layer of crossing links, let $\Sigma$ be the transverse sites. In transverse coordinates identified by reflection, denote the adjacent negative and positive slices by $A=(A_e,n_x^-)$ and $B=(B_e,n_x^+)$. Here $A_e,B_e$ denote full transverse $G$ links. Write $k_x$ for the crossing transport from the positive side to the negative side, inverting the original link when necessary. Under the reference measure these variables have product Haar probability on $G^\Sigma$. The crossing plaquette at each transverse positive edge $e=(x,y)$ and the crossing Higgs edge at each $x$ give

$$
 A_e k_y B_e^{-1}k_x^{-1}
     =A_e(k_x B_e k_y^{-1})^{-1},\qquad
 \|n_x^- -W(k_x)n_x^+\| .
$$

The second expression occurs once per $x\in\Sigma$. By unitarity, $\|\mathcal R(uv^{-1})-I\|_{\rm HS}=\|\mathcal R(u)-\mathcal R(v)\|_{\rm HS}$. The product of the crossing factors is thus exactly $\mathcal K(A,kB)$, where

$$
\begin{aligned}
 \mathcal K(A,B)
 &=\prod_{e\subset\Sigma}w_p(L\|\mathcal R(A_e)-\mathcal R(B_e)\|_{\rm HS}/a)\\
 &\quad{}\times\prod_{x\in\Sigma}w_p(L\|n_x^--n_x^+\|/d).
\end{aligned}
\tag{21}
$$

The slice gauge transformation $kB$ uses the same $k_x$ in all incident plaquettes and in the Higgs edge at $x$. By (20) and its tensor extension, $\mathcal K(A,B)=\langle v(A),v(B)\rangle$ with the inner product linear in the second argument. These unit vectors depend continuously on the data, as the squared norm of their difference shows by continuity of the inner product. Thus their Hilbert space integrals exist. Simultaneous transformation of both sides preserves (21). Writing $\bar v(A)=\int v(hA)\,dh$, we obtain

$$
 \int\mathcal K(A,kB)\,dk
 =\iint\mathcal K(hA,kB)\,dh\,dk
 =\langle\bar v(A),\bar v(B)\rangle .
 \tag{22}
$$

The first equality uses Haar invariance under $k\mapsto h^{-1}k$. All crossing transports remain integrated, with a single average for each shared link.

Identify the reflected negative half with the positive half in the same coordinates. Let $b$ collect all fixed slice data and $z$ the remaining positive-half variables. Multiply the factors lying entirely in the fixed planes into $W_0(b)$ and the remaining factors entirely within the positive half into $W_+(b,z)$. The negative half contributes a second copy of that function. Every other factor occurs exactly once in (21) at its crossing layer, since a plaquette spans at most one normal lattice spacing. Take the tensor product of the positive-side $\bar v$ over the crossing layers and call it $\Phi(b,z)$. The two sets of crossing links are independent in the reference measure when both planes cross links. With no crossing layer set $\Phi=1$. In this case (20) is unnecessary and every $p>0$ works. Write $d\lambda_0,d\lambda_+$ for the corresponding reference product probabilities, using a point mass for an empty list of variables. Substitution of (22) into the original integral gives

$$
\begin{aligned}
 Z_p\!\int(\Theta F)F\,d\mu_p
 =\int W_0(b)\left\|
 \int W_+(b,z)F(b,z)\Phi(b,z)\,d\lambda_+(z)
 \right\|^2 d\lambda_0(b).
\end{aligned}
\tag{23}
$$

Boundedness justifies the integrations. In particular, the two halves integrate their common boundary variables just once. Equality to zero holds exactly when the inner vector vanishes almost everywhere for $W_0d\lambda_0$. For $F=1$ the left side of (9) is one. Reflection preserves $\mu_p$, so Cauchy–Schwarz and truncation extend (9) to the positive-half $L^2$ closure. The inner map of (23) extends continuously in norm as well.

For asymmetric radii, reflecting directions in the fixed sector sends the original column to $r_x\phi_{\vartheta x}/r_{\vartheta x}$. Direct exchange of columns changes sectors. Indeed if two reflected sites have different radii, choose $s$ strictly between them. The positive-side observable $\|\phi_x\|-s$ times its direct reflection is strictly negative everywhere. Thus the condition on radii is necessary for the original-column version.

**2.6 The Weyl volume and current on the same support**

By (10), (13) and (14), the support lies in the open set $\mathcal N=\{\delta<1,\ b(\delta)<\Delta\}$ and hence in $\{\delta<2,\ \gamma>0\}$. We use the original construction in part 2 of [@thm-ou-apph-native-higgs-weyl-line] (see [2]) and in [@thm-ou-apph-native-higgs-current-locality] and its proof (see [1, §§3–7]). The former treats $5^4$, the latter all the rectangular boxes and common real signs used here. Put

$$
\begin{aligned}
 Q_R&=(1+\chi)/2,\quad P_R=(1+\operatorname{sign}H_R^W)/2,\\
 \mathscr L&=\bigotimes_{R=D^*,\Lambda^2D}
     [\det\operatorname{im}Q_R\otimes(\det\operatorname{im}P_R)^*].
\end{aligned}
$$

Take the direct sums $P,Q$ in the order $D^*,\Lambda^2D$, using the top exterior power for each determinant and $\det 0=\mathbb C$. Write $P_t$ for the positive projector along (4). Let $\rho$ be the site action on the direct sum and $F_0=\rho((a')^{-1})$, the frame matrix $F$ of [1, (3)], so $P=F_0 P_1 F_0^\dagger$. At the parallel endpoint take the unit volumes $q_0,p_0$ of $Q,P_0$ from the quaternionic paired bases of [1, §3]. The latter volume is parallel under variations of the endpoint fields. Transport $p_0$ to $p_1$ by $\dot K_t=[\dot P_t,P_t]K_t,\ K_0=I$. The smooth equivariant unit section is $\sigma=(a')^{-1}\cdot(q_0\otimes p_1^\vee)$ with complex linear dual $p_1^\vee$ satisfying $p_1^\vee(p_1)=1$. The combined positive rank is even. The two sides need not have equal ranks. For the relative connection induced by $Q\,d,P\,d$ write $\nabla\sigma=i j\sigma$. Equations (6), (10)–(12) of [1] give

$$
\begin{aligned}
 i j(A)&=-\operatorname{Tr}(P_1 F_0^\dagger (A F_0))
 -\int_0^1\operatorname{Tr}(P_t[\dot P_t,A P_t])\,dt,\\
 i\,dj(A,B)&=-\operatorname{Tr}(P[A P,B P]),\\
 j(\xi^\#)&=-i\operatorname{Tr}((Q-P)\rho_*(\xi)),\\
 \exp(-i\!\int_\Gamma j)
 &=\frac{\det(\rho(k)^{-1}|_{\operatorname{im}Q})}
 {\det(1-P_{\rm in}+P_{\rm in}\rho(k)^{-1}K_\Gamma)} .
\end{aligned}
\tag{24}
$$

Here $A,B$ act by directional differentiation, and $A F_0$ denotes the derivative of the entire frame matrix. We have $dj(A,B)=A j(B)-B j(A)-j([A,B])$. The direction $\xi^\#$ varies links by $\xi_x U_{xy}-U_{xy}\xi_y$ and directions by $dW(\xi_x)n_x$ together. Taking $\xi$ supported at a site gives its Ward identity. Fixed gauge transformations preserve the current. For a field-dependent transformation add the gauge term for $\dot k k^{-1}$ at the transformed field. The path $\Gamma$ is any piecewise smooth path in $\{\delta<2,\gamma>0\}$ from $b_{\rm in}$ to $k b_{\rm in}$, $P_{\rm in}=P(b_{\rm in})$, and $K_\Gamma$ transports along the original projectors. The numerator is one. The denominator records the dual of the positive determinant. Taking $k=1$ covers all loops, including noncontractible ones. Transport divided by the corresponding exponential phase is path independent, without requiring trivial bare holonomy.

The center $(t^{-2}I_3,t^3I_2)$ has exponent $3\kappa$ on the line. For $z=t^3$, [1, (18)] gives $\sigma(U,z\phi)=z^\kappa\sigma(U,\phi)$ and $\sum_x j_x(i n_x)=\kappa$. With $L_V=(\det V)^{-1}$ we have $\kappa=r_{\mathbf1}+r_{V\otimes L_V}-r_{L_V}-r_V$, where $r_E$ is the positive rank at the parallel endpoint. Vanishing of $\kappa$ is equivalent to independence of the common phase. It does not settle dependence on arbitrary changes of direction. A fixed common phase preserves the current. A field-dependent common phase, locally $e^{i\theta}$, adds $\kappa\,d\theta$ to its pullback since the ranks stay constant on gapped paths. This integer is distinct from the stiffness in (8). Retaining the frame derivative preserves this phase convention.

Specifically, use $d_*=d$ and $g$ of (6) in [1, (7)]. Write $\mu=\frac14\log(1+g/20)$. Use single-link left multiplication with a skew-Hermitian generator of norm at most one on $D$, or a single-site $SU(2)$ generator of norm at most one acting on $n_x$. Denote fixed-generator derivatives by $D_\alpha,D_\beta$, with subscripts here serving only as direction labels. Let $D_{\alpha\beta}$ be the minimum periodic graph distance between the supports, taking both endpoints of a link. Then

$$
\begin{aligned}
 \|P_t(x,y)\|&\le L_0 e^{-\mu\operatorname{dist}(x,y)},\\
 |j_\alpha|&\le C_0,\qquad
 |D_\beta j_\alpha|\le C_1 e^{-2\mu(D_{\alpha\beta}-8)_+}.
\end{aligned}
\tag{25}
$$

Take the constants $L_0,C_0,C_1$ of [1, §5, (13)–(16)], which depend only on these margins and the fixed stencil. Equation (25) covers all four ordered variations, including contact and wraps. At boundary points the derivatives are taken in the open domain. Equation (17) of [1, §6] also controls finite distant changes for the same box, signs and generators when each field satisfies the margins, with no connecting path needed. Radial components vanish. Set $\omega_\alpha=1$ on links and $\omega_\alpha=1/r_x$ for fixed unit variations of the original columns. Then the coefficient bound is $C_0 \omega_\alpha$ and the derivative bound replaces $C_1$ by $(C_1+4C_0)\omega_\alpha \omega_\beta$, including contact. One may impose $r_x\ge r_{\min}>0$ for uniform bounds in the original variables. A column of radius zero has no direction. As $g\downarrow0$ the stated rate tends to zero, and as $d_*\uparrow2$ the frame derivative estimates lose uniformity. Locality here bounds the current coefficients exponentially in their response to distant variations. It gives neither a volume-independent bound on the extensive current nor strict finite range for that current. This proves the theorem.

:::

## 3. Choice of action and physical questions {#sec-ou-apph-native-higgs-positive-scope}

**Finite-volume boundaries.** ARGUED. The global obstruction of [2] on the original $5^4$ retains its periodic magnetic inertia premises and uses sign averaging to treat the spin structures separately. The local zeros exclude gapped pairs with a nontrivial stabilizer action on the line, since (14) and §2.6 give an equivariant unit section on the support. An everywhere finite real action on the full space would give positive mass to every nonempty open set. Its support would include fields with $\delta=2$, violating the required antipodal margin. The obstruction in [2] is consistent with the present construction. Neither (13) nor (23) uses magnetic tables.

The definition excludes $\beta=0$ and $\alpha=0$. Taking all zeroth powers to be one gives the full reference measure. Taking $p\downarrow0$ from positive values gives, by dominated convergence, the reference measure restricted to $\Omega$ and renormalized. These conventions differ. We infer no reflection positivity across links from the small-power limit. One cannot substitute $a=0$ or $d=0$ in (8). Enforcing exact flatness or parallelism would give events of reference measure zero, since with the other variables fixed one plaquette already fixes a Haar link or one edge fixes a round direction. As $c\downarrow0$, (6) forces both cutoffs and the guaranteed gap bounds to zero. For fixed positive cutoffs and finite volume the set $W_1=1$ consists exactly of flat plaquettes and parallel directions, since $D^*$ is faithful. On the nonempty compact complement of any open neighborhood of that set the maximum of $W_1$ is some $s<1$. The set $\{W_1>(1+s)/2\}$ has positive measure. The ratio of the two powers therefore drives the probability of the complement to zero as $p\to\infty$. This does not select a limiting vacuum. We interchange no zero-temperature, thermodynamic or continuum limits.

The open finite spatial box of [4, H.3.1] uses a two-spin wall, heat kernels and ordered half histories. Adjoint-reversed gluing on the thermal circle gives a squared norm for the ordinary thermal trace. Periodic closure with a parity insertion can have either sign, and the ordinary fixed-link fermion factor can be negative. In H.3.2 the wall scalar pulled back to periodic $5^4$ by deleting spatial wraps and matching the time sign has trivial gauge character wherever the kernels are invertible. Equation (9) tests the bosonic measure (8) on the periodic lattice. It gives no identification of the two-spin wall with four-spin positive spaces and no reflection theorem for the determinant, section or fermion integral. We infer no one-step transfer, continuum reflection theorem or positivity for the full oscillatory theory with gravity. The massless Weyl map may still have zero modes requiring source insertions.

**Adding the five-step Weyl fields.** On $5^4$ with periodic space and antiperiodic time, keep the same local weight with any admissible cutoffs, finite real $p\ge63$ and the volume phase from Higgs alignment. When the closed halves share time zero and a conjugate-linear reflection satisfies the multiplication, scalar and image conditions of [@thm-ou-apph-native-weyl-closed-half-obstruction], the sourced functional with no division by the fermion vacuum fails mixed reflection positivity on the even part. The same holds under the corresponding conditions on the gauge-invariant even part. Positivity would force a moment containing a shared nilpotent to vanish, yet its real part is strictly positive after integration over all crossing links. This argument needs no continuity of reflection. Independently, [@thm-ou-apph-native-weyl-continuous-lift-obstruction] uses the second Chern character on a four-torus of flat backgrounds to exclude the continuous lift to all light fields specified there. The existence of a merely measurable lift remains open.

**Additional choices.** MODEL. On the minimal circular-arc simplicial complex $\mathcal K$, Clauses 1–3 of [3] use the common clock $\nu_0=c_{\rm light}/\ell_P$, horizontal connection, vertical Higgs folding and hinge deficits in the symbolic oscillatory functional

$$
 \mathcal Z_{\text{AF-GUT}}=
 \sum_{\{\Delta\mathcal T_\epsilon,U_\ell,\Phi_H,\psi\}}
 \exp i\left(
 \Phi_{\text{arc-gauge}}[U_\ell]
 +\Phi_{\text{Higgs-Zitter}}[U_\ell,\Phi_H,\psi]
 +\frac1{8\pi}\sum_{h\in\mathcal K^{(1)}} N_h\delta_h(\Delta\mathcal T_\epsilon)\right).
 \qquad\text{(26)}
$$

Here $\delta_h=2\pi-\sum_{s\ni h}\theta_s$ is the Regge deficit. As in [5, H.6.1], the product cover with circle charge $6Y$ acts via $(A_3,A_2,z)\mapsto(z^{-2}A_3,z^3 A_2)$ with $A_j\in SU(j)$ and $|z|=1$. For $(A,B)\in G$, taking $z^6=\det B$ gives surjectivity. The kernel is $(z^2I_3,z^{-3}I_2,z)$ with $z^6=1$. This identifies only the effective action on the fields. Equation (8) adopts the full-generation trace of Clause 4 and adds the periodic Euclidean lattice, one copy of each coordinate plaquette, nearest-neighbor unit-column differences, the profile and hard zeros of (7), the two cutoffs, bare stiffness and inverse temperature. Radii are inputs and all direction phases remain. Gauge invariance itself allows different weights on irreducible blocks and cannot force this universal prescription. We have neither Wick rotated (26) nor specified a physical joint weight.

**From the internal trace to spacetime.** Equation (16) fixes the relative stiffnesses of the generators. Give the negative logarithm of each plaquette factor a positive weight $w_{ij}$ for its plane. When does the gauge derivative form come from a metric? By [@thm-ou-apph-native-principal-geometry] this happens exactly when $w_{12}w_{34}=w_{13}w_{24}=w_{14}w_{23}$. The cometric is then diagonal in chain coordinates. The cometric shared by the five-step Weyl fields and the flat Regge lattice requires [mixed terms between planes sharing an axis](appendix-h-native-principal-geometry.md#sec-ou-apph-native-principal-couplings). For the original weight, (17) vanishes on unbroken color tests, so the obstruction persists on physical polarizations.

In the one-generation finite spectral model of KO-dimension six in [3, 5], $\phi$ is the second column of the total quaternion matrix. Write $s=\|\phi\|^2=r_x^2$, $m_j=|y_\nu|^{2j}+|y_e|^{2j}+3|y_u|^{2j}+3|y_d|^{2j}$ and let $M$ denote the Majorana input. The full trace of the finite Dirac operator $D_F$ gives the bare potential of [5, H.6.3]

$$
\begin{aligned}
 P_F(s)&=a_F\operatorname{Re}\operatorname{tr}D_F^4
          -b_F\operatorname{Re}\operatorname{tr}D_F^2\\
 &=4a_Fm_2s^2-4(b_Fm_1-2a_F|M|^2|y_\nu|^2)s
       +2a_F|M|^4-2b_F|M|^2 .
\end{aligned}
\tag{27}
$$

The real coefficients and complex Yukawa and Majorana parameters are inputs. For $a_F>0,m_2>0$, completing the square gives the unique minimizer $s=\max(0,(b_Fm_1-2a_F|M|^2|y_\nu|^2)/(2a_Fm_2))$, including zero when the numerator vanishes. For $m_2=0$ the potential is constant. For $m_2>0$, it is unbounded below if $a_F<0$. At $a_F=0$ the cases $b_F>0,=0,<0$ give unbounded decrease, a constant and a unique minimum at zero, respectively. At fixed radii adding $\sum_x P_F(r_x^2)$ multiplies the partition function by $\exp(-\beta\sum_x P_F(r_x^2))$, leaving the normalized measure unchanged. The transported bilinear response in [5, H.6.6] for a static open box at zero sources with ordinary closure and identity temporal transport before Gauss projection does not specify (7) either.

**Arithmetic and physical scope.** The classical RH in [6] locates nontrivial zeros at $\rho=1/2+i\gamma_\rho$. Counting with analytic multiplicity, isolating zeros and obtaining analytic estimates in explicit formulas have their own premises. The marked half-step flow described in [5, H.6.7] also takes a strictly positive probability on zero occurrences and a finite positive counting gain. This gain and $\kappa_{\rm arc}$ are distinct inputs. Equations (1)–(25) use no RH, zero statistics or physical realization of an arithmetic clock.

OPEN. The four questions of [3] under the single-master-connection, zero-post-hoc-fit standard of [6] remain **4/4 MODEL, 0/4 first principles**. A common action still has to meet all four requirements.

1. Determine the gauge couplings and absolute mass unit through lattice-to-continuum matching, heavy thresholds, higher loops and Planck-scale gravitational corrections. Derive the Higgs potential, Higgs mass and electroweak hierarchy $v/M_P\sim10^{-17}$.
2. Select exactly three chiral generations, control mirror decoupling and construct a strictly local gauge-invariant interacting four-dimensional chiral measure with a doubler-free continuum limit.
3. Derive transferable Yukawa matrices, CKM and PMNS mixing, CP laws and the neutrino mass operator in the same vacuum, including heavy-sector feedback. Determine whether ultraviolet coefficients of dimension-six operators such as $qqq\ell/M_P^2$ vanish to all orders and obtain the corresponding proton-lifetime prediction.
4. Obtain four-dimensional Lorentzian, diffeomorphism-covariant propagation of massless helicities $\pm2$ and Newton normalization from deficits and common-clock loads. Derive a positive $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$ without assuming the cosmic horizon, controlling the electroweak potential and cutoff sensitivity.

The compatibility established here lets one use the original Weyl volume and exponentially local current on the full support of a single local bosonic measure with fluctuating curvature, universal gauge stiffness and mixed reflection positivity.

## 4. References {#sec-ou-apph-native-higgs-positive-sources}

The locators below refer to the English texts.

1. Auric and Lexa, *Omega Unification*, Appendix H, [Exponential locality of the Higgs measure current on the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-native-higgs-current-locality.md#L7-L415), theorem in §1 and proof in §§2–7. Section 2 gives the free-symbol positivity used in (5) and the alignment path estimate. Sections 3–7 give the scope of (24)–(25).
2. Auric and Lexa, *Omega Unification*, Appendix H, [A weak Higgs doublet and the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md#L7-L324), theorem in §1 and proof in §§2–6. Compare the [two frame constructions in §7.2.2](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L453-L467). The four-direction block at mass $-1$ uses dual matter and the positive determinant, and supplies no gap for (13).
3. Auric, *The Geometric Intuition of Quantum Computing*, [Clauses 1–4 of the master connection in §33.9.1 and trace conventions in §33.9.2](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L26-L96), [four questions in §33.9.4](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L351-L359), [convention for the one-generation finite spectral triple of KO-dimension six](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L441-L443).
4. *Omega Unification*, [thermal trace and Weyl line in H.3.1–2](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-h16-euclidean-regulator.md#L9-L564), especially thermal-circle reflection and the relative determinant orientation. See also the [distinction between a single factor and its actual powers in C.11.1](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/omega-unification/en/appendix-c-winding-vacua.md#L5-L15). Equations (18)–(23) verify the mixed test here directly.
5. *Omega Unification*, [opening Yukawa moments and the representations, columns and bare spectral potential in H.6.1–3](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-h16-spectral-higgs.md#L3-L212), [response and physical inputs in H.6.6–7](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-h16-spectral-higgs.md#L277-L406).
6. *Omega Unification*, [questions and RH statement in Prelude §§0.1–2](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/omega-unification/en/README.md#L10-L56), [criterion and zero-counting example in §15.1](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L27).
