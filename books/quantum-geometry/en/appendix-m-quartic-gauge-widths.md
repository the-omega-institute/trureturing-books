# Quartic gauge widths and position ambiguity

[Canonical-product heat readings and gauge calibration](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction) first constructs degree-five sources with exact zero gauge. This page develops the complete adjacent quartic comparison: how does the ambiguity of two full readings depend on the allowed small-gauge half-width, and can exact shared gauges remove it? All arguments are complete manual derivations, without additional Lean verification; actual $\Xi$ simplicity remains open.

Fix distinct real $x_1,x_2$ and positive $y,t,C_0$ before choosing sources. Retain the finite Gaussian heat operator $T_t$ and put

$$
\begin{aligned}
\mu&=(x_1+x_2)/2,&d&=|x_2-x_1|/2>0,\\
h&=2(y^2-d^2),&k&=(d^2+y^2)^2,\\
S&=\sqrt{h^2+12k},&\sigma&=(S-h)/6,&\rho&=(S+h)/2.
\end{aligned}
$$

Since $S>|h|$, we have $\rho,\sigma>0$, $\rho-3\sigma=h$ and $\rho\sigma=k$. The local probe polynomial is $B_*(u)=u^4+hu^2+k=[(u-d)^2+y^2][(u+d)^2+y^2]$. Write $P(u)=u^3+Bu+C$, $Q(u)=u^2+Du+E$. At $(B,C,D,E)=(-\rho-6t,0,0,-\sigma-2t)$ their heat images are $u^3-\rho u$, $u^2-\sigma$, with Wronskian exactly $B_*$. Both are nonzero at $\pm d+iy$: $u\ne0$ and $\operatorname{Im}(u^2-\rho)=\operatorname{Im}(u^2-\sigma)=\pm2dy\ne0$. Each remainder map below takes the four ascending coefficients of the heat Wronskian modulo $B_*$. The positive-width and $\beta>2$ constructions allow any fixed positive $t$; endpoint classifications additionally retain the original short-time window.

## Exact real-rooted source constructions {#sec-appm-quartic-gauge-constructions}

**Every positive-width gauge interval permits quartic ambiguity.** Fix distinct $x_1,x_2$ and positive $y,t,C_0,\alpha$. Put $\varepsilon=1/R$, $V=1+\varepsilon u$. Removing the balancing roots gives

$$
\begin{aligned}
F_s(z)&=zP(z-R),&F_m(z)&=z^2Q(z-R),\\
G_s(u)&=VP(u)=\varepsilon F_s(R+u),&G_m(u)&=V^2Q(u)=\varepsilon^2F_m(R+u).
\end{aligned}
$$

At $\varepsilon=0$ these factors still equal $P,Q$ for every nearby coefficient tuple, so their remainder map has exactly the $W_0,J$ already computed in the [calibration-page local construction](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction). The implicit-function theorem solves this new quartic map; it does not reuse the quintic branch at positive parameter. The same strict sign intervals and degree count give three and two simple local real roots in a fixed $[-A,A]$. For $R>2A$ all nonzero physical roots are positive and exceed $R/2$. The common budget and heat-transfer proof below then gives opposite origin labels, both gauges in $(-\alpha,\alpha)$ and identical full readings at every sufficiently large centre. This all-positive-root comparison remains distinct from the next branch.

**Reciprocal-centre constant two and its geometry endpoint (complete manual derivation).** Allowing one negative root tightens the common gauge half-width: fix distinct $x_1,x_2$, positive $y,t,C_0$ and any $\beta>2$ first. Every sufficiently large centre $R$ then admits same-degree quartic simple/double-origin sources with $|a_s|,|a_m|<\beta/R$ and every original physical budget. At $\beta=2$, strict-bound collisions also exist at every sufficiently large centre exactly when $d^2\le y^2+2t$; if $d^2>y^2+2t$, even the closed bounds $|a_i|\le2/R$ exclude sufficiently remote collisions. The exact branch and common eliminant below prove this classification, including critical equality.

Put $\varepsilon=1/R$ and introduce four real variables $(b,a_{\rm loc},D,E)$, where $a_{\rm loc}$ is not a canonical gauge. Define

$$
\begin{aligned}
Q(u)&=u^2+Du+E,&H(u)&=bu+a_{\rm loc},&P(u)&=Q(u)+\varepsilon H(u),\\
G_s(u)&=(1+\varepsilon u)(1+\varepsilon u/2)P(u),&
G_m(u)&=(1+\varepsilon u)^2Q(u),\\
F_s(z)&=z(z+R)P(z-R),&F_m(z)&=z^2Q(z-R),\\
G_s(u)&=(\varepsilon^2/2)F_s(R+u),&G_m(u)&=\varepsilon^2F_m(R+u).
\end{aligned}
$$

The last line gives exact constant normalizations and a common translation, without changing heat time. Let $W=\operatorname{Wr}(T_tG_s,T_tG_m)$. At $\varepsilon=0$, we have $G_s=G_m=Q$ for every coefficient tuple, so every coefficient of $W$ is polynomially divisible by $\varepsilon$. Thus $\widetilde W=W/\varepsilon$ extends polynomially. Define the new map $\Phi$ as the four ascending remainder coefficients of $\widetilde W$ modulo $B_*$. Division by $\varepsilon$ must precede the implicit-function argument: the undivided map has zero coefficient derivative at zero parameter.

Write $v=E+2t$, $q=T_tQ=u^2+Du+v$, $\kappa=-1/2$. The finite heat formula gives $T_t(uQ)=uq+2tq'$, and the first-order term of $G_s-G_m$ is $H+\kappa uQ$, giving $\widetilde W(0)=\kappa q^2+2\kappa t\operatorname{Wr}(q',q)+\operatorname{Wr}(H,q)$.

At the base point $(b,a_{\rm loc},D,E)=((\rho-\sigma+4t)/2,0,0,-\sigma-2t)$, we have $q=u^2-\sigma$, $\widetilde W(0)=\kappa B_*$ and $\Phi=0$. Differentiating the displayed polynomial expression for $\widetilde W(0)$ in that variable order gives the full remainder derivative with $\det J=-(\rho+3\sigma)\ne0$. The real analytic implicit-function theorem gives exact analytic coefficients converging to the base point with $\Phi$ identically zero. Thus $B_*\mid W$ for every sufficiently small $\varepsilon>0$. This uses the actual analytic branch; finite Taylor truncations are not collisions.

Both initial local quadratics tend to $u^2-(\sigma+2t)$, with two distinct real roots. The strict sign-interval and degree-counting argument gives distinct simple real roots within a fixed $[-A,A]$. For $R>2A$, the roots of $F_s$ are $0,-R,R+p_1,R+p_2$; those of $F_m$ are the double origin and $R+q_1,R+q_2$. All translated local roots are positive, and the multiplicity cap is exactly two. Both branches admit one common budget check.

**Common factors, budgets and heat transfer.** The translated local roots exceed $R/2$, with the additional root $-R$ in the new branch. Write $(D_s,L_s)=(12,6)$ for the positive-root branch and $(9,5)$ for the branch with a negative root. Then

$$
\begin{aligned}
\sum_{F_s,\ r\ne0}r^{-2}&<D_s/R^2,&\sum_{F_m,\ r\ne0}r^{-2}&<8/R^2,\\
\sum_{F_s,\ r\ne0}|1/r|&<L_s/R,&\sum_{F_m,\ r\ne0}|1/r|&<4/R,\\
F_i(z)&=C_i z^{m_i}e^{a_i z}\prod_{r\ne0}(1-z/r)e^{z/r},&a_i&=-\sum_{r\ne0}1/r,\quad b_i=0.
\end{aligned}
$$

The last line is finite factorization of the same polynomial, with no extra exponential introduced before heat. Taking $D_s/R^2\le\min(C_0,1/(4y^2))$ gives both inverse-square budgets and the normalized simple-tail bound. The actual initial logarithmic derivative $F_i'/F_i=m_i/z+\sum1/(z-r)$ and $|iy-r|\ge|r|$ give raw bounds $1+L_sy/R$ and $2+4y/R$. Taking also $R\ge L_s/(C_0y)$ makes both smaller than $K=2+C_0y^2$. The stripped products $f_i=e^{-a_i z}F_i$ separately obey $|-yf_i'(iy)/f_i(iy)|\le m_i+C_0y^2\le K$ by $1/(iy-r)+1/r=iy/[r(iy-r)]$. Thus any positive $t$ in the original short-time window may be fixed before the sources.

The positive-root branch has $-\alpha<a_i<0$ upon taking also $R\ge6/\alpha$; the calibration page's exact inverse-sum formulas $S_P,S_Q$ give $(Ra_s,Ra_m)\to(-3,-2)$. In the new branch each bounded local root $r$ has $R/(R+r)\to1$, while the negative root $-R$ contributes $-1$, giving $(Ra_s,Ra_m)\to(-1,-2)$. Every prescribed $\beta>2$ therefore yields both strict bounds $|a_i|<\beta/R$ at every sufficiently large $R$. These gauges are generally different and neither is exactly zero.

The local heat denominators of both branches at zero parameter were proved nonzero; in the new branch they are $u^2-\sigma$, with imaginary parts $\pm2dy\ne0$ at $\pm d+iy$. Continuity preserves all denominators. Each branch's exact divisibility and constant normalization transfer through the proved heat translation law to identical actual full readings at both probes with the common $X=R-\mu>0$, hence zero original affine and chordal distances. Analytic branches, real-root intervals, budgets and denominators impose only finitely many sufficiently-large-$R$ conditions. All hold together at every larger centre with bank, height, time and budgets fixed. No explicit certified starting centre is asserted for general inputs.

## Prescribed simple gauges and shared gauges {#sec-appm-quartic-shared-gauges}

**Which simple gauges can accompany the same double source?** Fix the exact analytic branch with a negative root above, and write $S_0=F_s$, $Q_R=F_m$. At each sufficiently large $R$, every prescribed $G\in I=[-5/2,-3/2]$, except one value $G_{\rm exc}(R)$, has a unique simple-origin quartic up to a nonzero constant, with $a_s=G/R$ and the same two full heat readings as this fixed $Q_R$. All original physical budgets hold uniformly, with a starting centre independent of $G$; neither continuity of $G$ nor separation from the exception is required. The exceptional value gives only a cubic, and

$$
G_{\rm exc}(R)=-2-2\sigma/R^2+O(R^{-3}).
$$

Thus every fixed $G\in I$, including $G=-2$, is realizable at sufficiently large centres, with a starting centre that may depend on $G$. More importantly, the actual double gauge is realizable too: one can require exactly $a_s=a_m=f_+(R)$, where $f_+(R)$ is the gauge of this unchanged double source. Every width classification and equality endpoint below remains valid in this shared-gauge subclass. This does not prescribe an arbitrary common gauge.

**A polynomial pencil preserving the heat readings.** Write the monic coefficients in the same physical coordinates as

$$
\begin{aligned}
S_0&=z^4+Az^3+B_2z^2+Cz,&Q_R&=z^4+q_3z^3+D_0z^2,&CD_0&\ne0,\\
S_\lambda&=S_0+\lambda Q_R,&
\operatorname{Wr}(T_tS_\lambda,T_tQ_R)&=\operatorname{Wr}(T_tS_0,T_tQ_R).
\end{aligned}
$$

The last identity follows from finite-heat linearity and the zero Wronskian of a polynomial with itself, exactly for every real $\lambda$. The linear coefficient of $S_\lambda$ remains $C\ne0$, so its origin is simple. Finite factorization makes its actual gauge the quadratic coefficient divided by the linear coefficient. Hence set

$$
\begin{aligned}
g&=G/R,&a_s(\lambda)&=(B_2+\lambda D_0)/C,\\
\lambda&=(gC-B_2)/D_0,&G_{\rm exc}&=R(B_2-D_0)/C.
\end{aligned}
$$

This prescribes the gauge exactly. The quartic leading coefficient $L=1+\lambda$ vanishes exactly at $G=G_{\rm exc}$; no new exponential multiplies the physical source.

To prove that this is the entire fibre for the fixed $Q_R$, take $v=z/R$, $\varepsilon=1/R$, $\tau=t/R^2$, $w=v-1$, and $\mathcal B_\varepsilon(w)=w^4+h\varepsilon^2w^2+k\varepsilon^4$. On the four-dimensional space $\operatorname{span}(v,v^2,v^3,v^4)$, let a linear map take the four remainder coefficients of $\operatorname{Wr}(T_\tau H,T_\tau[Q_R(Rv)/R^4])$ modulo $\mathcal B_\varepsilon$. At $\varepsilon=0$, heat is the identity and the double source tends to $v^2(v-1)^2$. The $w,w^2$ coefficients of the columns $H=v,v^2$ form

$$
\begin{pmatrix}-2&-2\\-7&-8\end{pmatrix},\qquad\det=2.
$$

Continuity gives rank at least two for small parameter. Both exact sources $S_0(Rv)/R^4$, $Q_R(Rv)/R^4$ are in the kernel, and they are independent: the first has a nonzero linear coefficient, the second none. Thus the rank is exactly two and their span is the entire kernel. Any other real source of degree at most four, with a simple origin, nonzero heat denominators and equal readings, has zero Wronskian at four distinct probes by conjugation, hence zero remainder. It must be a nonzero constant times some $S_\lambda$, and the gauge forces the unique $\lambda$ above. At the exception $S_\lambda=S_0-Q_R$ and $(A-q_3)/R\to1$, so the source is exactly cubic. There is no quartic for this fixed double source, even without real-root or tail assumptions. A different double source is not excluded here.

**Sharing the gauge does not lower the degree.** With the same exact local coefficients $b,a_{\rm loc},D,E$, define

$$
\begin{aligned}
\delta&=1-\varepsilon D+\varepsilon^2E,&
\gamma&=\delta-\varepsilon^2b+\varepsilon^3a_{\rm loc},&
\beta_0&=-1+\varepsilon^2E+\varepsilon^3a_{\rm loc},\\
D_0&=R^2\delta,&C&=R^3\gamma,&B_2&=R^2\beta_0,\\
q_3&=R(\varepsilon D-2),&F_R:=Ra_m&=-(2-\varepsilon D)/\delta,\\
\lambda&=(G\gamma-\beta_0)/\delta,&
G_{\rm exc}&=-(2-\varepsilon D-\varepsilon^3a_{\rm loc})/\gamma,&
L&=\gamma(G-G_{\rm exc})/\delta.
\end{aligned}
$$

Here $\delta,\gamma\to1$. Expanding the four preceding remainder equations to first order gives the Taylor coefficients (not derivatives)

$$
\begin{aligned}
b_1&=0,&E_1&=0,&D_1&=\sigma-\rho-8t,\\
(a_{\rm loc})_1&=-(3\sigma+10t)(\rho-\sigma+4t)/4.
\end{aligned}
$$

Substitution into the exact coefficient formulas gives the stated $G_{\rm exc}$ expansion. For the shared gauge take $G=F_R$. Direct elimination of $\lambda$ gives the stronger exact leading-coefficient identity

$$
\begin{aligned}
L&=\frac{\varepsilon^2\{(2-\varepsilon D)b-\varepsilon a_{\rm loc}[(2-\varepsilon D)+\delta]\}}{\delta^2},\\
L/\varepsilon^2&\longrightarrow B_{\rm sh}:=\rho-\sigma+4t>0,\\
F_R-G_{\rm exc}&=B_{\rm sh}\varepsilon^2+O(\varepsilon^3).
\end{aligned}
$$

Positivity follows from $(\rho-\sigma)(9\sigma-\rho)=16d^2y^2>0$ and $\rho,\sigma>0$, giving $1<\rho/\sigma<9$. Thus the shared gauge is eventually in $I$ and differs from the exception; the source stays quartic. Merely taking the limit $F_R,G_{\rm exc}\to-2$ would miss this source. An exact formula avoiding denominators is

$$
S_{\rm shared}=D_0^2S_0+(q_3C-B_2D_0)Q_R.
$$

Its gauge is exactly $q_3/D_0=a_m$, and its leading coefficient is $D_0^2L>0$. A nonzero constant makes it monic, preserving the same heat-Wronskian zeros.

**All budgets hold uniformly even near the exception.** The formulas give $\lambda=G+1+o(1)$ uniformly on the compact interval $I$. For bounded local $u$, the actual initial polynomial has coefficient-uniform convergence

$$
\begin{aligned}
S_\lambda(R+u)/R^2
&=(1+\varepsilon u)(2+\varepsilon u)P(u)
  +\lambda(1+\varepsilon u)^2Q(u)\\
&=(G+3)(u^2-\sigma-2t)+o(1).
\end{aligned}
$$

Since $1/2\le G+3\le3/2$, choose fixed disjoint intervals around the two simple real roots of $u^2-(\sigma+2t)$ with opposite endpoint signs. These signs persist for every $G$ at sufficiently large $R$, giving two distinct positive roots $r_1,r_2=R+O(1)$ uniformly. Enlarge the common starting centre so that $R/2<r_i<4R/3$ for $i=1,2$. Away from the exception the factor after removing the origin is cubic. Its two sign-changing roots are simple: even multiplicity cannot change sign, and a triple root would leave no degree for the other root. The remaining root $r_3$ is real by conjugation. The exact gauge identity gives

$$
1/r_3=-G/R-1/r_1-1/r_2,\qquad R/r_3=-(G+2)+O(R^{-1}).
$$

Uniformly at large $R$, this gives $|R/r_3|<3/4$, so $|r_3|>4R/3$, separated from both local roots and zero, and simple. No positive lower bound on $|G-G_{\rm exc}|$ was used. At the exception the cubic source has only the two nonzero local roots. For the shared gauge the product of nonzero roots is $r_1r_2r_3=-C/L$. Since $C/R^3\to1$, $LR^2\to B_{\rm sh}$ and $r_1r_2/R^2\to1$, the extra negative root satisfies $r_3/R^3\to-1/B_{\rm sh}$.

Consequently the simple sources uniformly satisfy $\sum r^{-2}<(8+9/16)/R^2<9/R^2$ and $\sum|1/r|<(4+3/4)/R<5/R$. The unchanged double source retains the bounds $8/R^2$, $4/R$. Taking $9/R^2\le\min(C_0,1/(4y^2))$ and $R\ge5/(C_0y)$, the same finite-factor and logarithmic-derivative estimates above give both inverse-square tails, the normalized simple tail, raw initial values strictly below $K$, stripped values at most $K$, zero Gaussian coefficients and cap two. Finite heat on fixed-degree polynomials preserves coefficient-uniform convergence, so the normalized actual simple heat denominator tends to $(G+3)(u^2-\sigma)$. At $u=\pm d+iy$ the absolute imaginary part of this limit is at least $dy>0$. The double denominator tends to $u^2-\sigma$ and is also nonzero. The pencil identity therefore gives exact equality of both full complex readings, hence zero original affine and chordal distances, at the same physical time and $X=R-\mu>0$. The finitely many starting-centre conditions are independent of $G$, so all budgets hold together at every larger centre.

Finally, the shared construction retains the same double source and its larger eliminant root $f_+(R)$ selected below. For any half-width $W(R)$, simultaneous strict (or closed) bounds on the two gauges are now exactly $|f_+(R)|<W(R)$ (or $\le$). The original double-gauge exclusions below still apply to this subclass, while every positive slack is realized by the exact shared source above. Thus all classifications for $\beta/R$, the critical second-order width and the third-order width, including every equality endpoint, survive the extra constraint $a_s=a_m$. The common value is eventually negative and nonzero, leaving the exact-zero-gauge minimum degree five unchanged.

## A necessary law independent of the simple gauge {#sec-appm-quartic-gauge-eliminant}

**How much gauge freedom does a quartic collision need?** Fix the preceding two positions and $y,t>0$, with centre $\ell=X+\mu$. For every finite $B_0\ge0$, real quartic simple/double-origin sources with nonzero heat denominators, equal full readings at both probes and actual canonical gauges $g=a_s,f=a_m$ satisfying $|\ell f|\le B_0$, with no bound on $g$, uniformly obey $\ell f=-2+2(y^2-d^2+2t)/\ell^2+O(\ell^{-4})$. The remainder constant and starting centre depend only on $d,y,t,B_0$, independently of the sources. The following complete manual proof also supplies the necessary law for the [calibration page's](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction) bound of $22$ exact-zero-gauge centres, without additional Lean verification. The exclusion needs no real-rootedness, multiplicity cap or tail budgets, so it retains every original promise.

Nonzero constants preserve heat logarithmic derivatives, so make the sources monic. A simple source $z(z^3+Az^2+B_2z+C)$ and double source $z^2(z^2+E_3z+D)$ have $CD\ne0$ and inverse sums over nonzero roots $-B_2/C,-E_3/D$. The corrected factors introduce $\exp(z\sum1/r)$, so the same polynomials have actual gauges $g=B_2/C,f=E_3/D$ and zero Gaussian coefficient. Thus every candidate has the form

$$
F_s=z^4+Az^3+gCz^2+Cz,\qquad F_m=z^4+fDz^3+Dz^2,\qquad CD\ne0.
$$

For $\ell>0$ put $e=\ell^{-2}$, $G=\ell g$, $F=\ell f$, $\alpha=A/\ell$, $\gamma=C/\ell^3$, $\delta=D/\ell^2$, $\vartheta=te$. Define the scaled sources $P(v)=F_s(\ell v)/\ell^4$, $Q(v)=F_m(\ell v)/\ell^4$. Finite Gaussian moments give the same exact actual heat identity for $i=s,m$:

$$
(T_tF_i)(\ell v)/\ell^4=T_\vartheta\big(F_i(\ell\,\cdot)/\ell^4\big)(v).
$$

Only proof coordinates change; physical time and height remain fixed. Logarithmic derivatives multiply by $\ell$, and nonzero denominators persist. Put $w=v-1$, $h=2(y^2-d^2)$, $k=(d^2+y^2)^2$. Equal upper-half-plane readings and real conjugation make the scaled Wronskian vanish at the four distinct points $w=(\pm d\pm iy)/\ell$, so $B_e(w)=w^4+hew^2+ke^2$ divides it. Let $r_e(H)$ be the ascending four-coefficient remainder column of $H(1+w)$ modulo this monic polynomial, and locally define

$$
\begin{aligned}
U&=-v^6-6\vartheta v^4-36\vartheta^2v^2+72\vartheta^3,&V&=2v^5+8\vartheta v^3+24\vartheta^2v,\\
W&=-3v^4-12\vartheta v^2+12\vartheta^2,&J&=v^4+12\vartheta^2,\\
K&=-v^2+2\vartheta,&N&=-2v^3.
\end{aligned}
$$

$$
\begin{aligned}
\frac{\operatorname{Wr}(T_\vartheta P,T_\vartheta Q)}\delta
&=(\alpha/\delta-F)U+(\gamma/\delta)(W-GV)+\alpha J+\gamma(K+FN-GFJ)+V,\\
M&=[r_e(U),r_e(W-GV),r_e(J),r_e(K+FN-GFJ)],&\Delta&=\det M,\\
n_j&=\det(M\text{ with column }j\text{ replaced by }-r_e(V)),&
x&=(\alpha/\delta-F,\gamma/\delta,\alpha,\gamma)^T.
\end{aligned}
$$

Monic division makes $M,n_j,\Delta$ polynomials in $e,F,G$, independent of the source coefficients $\alpha,\gamma,\delta$. Divisibility gives $Mx=-r_e(V)$; the adjugate identity gives $n=\Delta x$ even when $\Delta=0$. Since $x_3x_2-x_4x_1-Fx_4=0$, every actual collision requires $\overline{\mathcal E}:=n_3n_2-n_4n_1-Fn_4\Delta=0$. No division by $\Delta$ or bound on the varying source coefficients is used.

**The simple gauge cancels exactly at every order.** Put $b=-r_e(V)$ and write the columns at $G=0$ as $[u_0,w_0,j_0,l_0]$, with superscript zero for their determinants and replacement determinants. The actual matrix is $[u_0,w_0+Gb,j_0,l_0-GFj_0]$. Column multilinearity gives

$$
\begin{aligned}
\Delta(G)&=\Delta^0+Gn_2^0,&n_1(G)&=n_1^0,&n_2(G)&=n_2^0,\\
n_4(G)&=n_4^0,&n_3(G)&=n_3^0+GFn_4^0,\\
\overline{\mathcal E}(e,F,G)&=\overline{\mathcal E}(e,F,0).
\end{aligned}
$$

The mixed term in $n_3$ has two $b$ columns and vanishes; $\det[u_0,w_0,b,j_0]=-\det[u_0,w_0,j_0,b]$ supplies the sign. Substitution cancels the two $GFn_4^0n_2^0$ terms. These polynomial identities include singular matrices: no size or centre-dependent choice of the simple gauge can evade the same necessary law. They do not make every eliminant root or prescribed gauge realizable.

**Two uniform cancellations determine the endpoint.** Put $H_0=h+4t=2(y^2-d^2+2t)$. Polynomial expansion of the explicitly defined finite determinants gives the exact coefficients

$$
\begin{aligned}
[e^0]\overline{\mathcal E}&=48(F+2)^2,\\
[e^1]\overline{\mathcal E}&=-96(F+2)(-3Fh+12Ft-5h+28t).
\end{aligned}
$$

With $x=F+2$, this says $\overline{\mathcal E}/48=x^2+exA(F)+e^2R(e,F,G)$ for polynomials $A,R$. For fixed $B_0$, both have a common bound $C\ge0$ on $0\le e\le1$, $|F|\le B_0$ (we may now set $G=0$). A collision gives $|x|^2\le Ce|x|+Ce^2$; solving $q^2\le Cq+C$ for $q=|x|/e$ gives $q\le(C+\sqrt{C^2+4C})/2$. Thus $Z=(F+2)/e$ is uniformly bounded. Using only the constant coefficient would lose the factor $F+2$ in the linear coefficient.

Substitute $F=-2+eZ$ into the same exact polynomial. Its constant and linear coefficients vanish identically, and the next two are

$$
\begin{aligned}
[e^2]\overline{\mathcal E}(e,-2+eZ,G)&=48(Z-H_0)^2,\\
[e^3]\overline{\mathcal E}(e,-2+eZ,G)&=96(Z-H_0)C_1(Z),\\
C_1(Z)&=3Zh-12Zt-2h^2+12ht-2k+24t^2.
\end{aligned}
$$

After division by $48e^2$, the exact form is $(Z-H_0)^2+e(Z-H_0)A_2(Z)+e^2R_2(e,Z,G)$. Both polynomials are uniformly bounded on the bounded $Z$ range just obtained. Applying the same quadratic inequality again gives $Z-H_0=O(e)$. Every collision with bounded scaled double gauge therefore uniformly satisfies $F=-2+H_0e+O(e^2)$, proving the stated resonance. If $H_0<0$, every sufficiently small positive $e$ forces $F<-2$, contradicting even the closed endpoint bound $|F|\le2$ and excluding all wide-bank candidates.

## Geometry at successive gauge widths {#sec-appm-quartic-gauge-classification}

**One polynomial resolves all critical widths.** The two bounds just proved make $V=(F+2-H_0e)/e^2$ uniformly bounded. Expanding the same determinants now gives

$$
\begin{aligned}
\overline{\mathcal E}(e,-2+H_0e+Ve^2,G)/48
 &=e^4\{p(V)+e q(V)+e^2r(V)+e^3R_3(e,V)\},\\
p(V)&=(V-V_+)(V-V_-),\\
V_\pm&=2k-h^2-12ht+24t^2\pm4tS,\qquad S=\sqrt{h^2+12k}.
\end{aligned}
$$

Here $q,r$ are defined as the $e^5,e^6$ coefficients of that same exact composed polynomial, divided by $48$. They are independent of $G$; $R_3$ is polynomial and uniformly bounded on the compact ranges already obtained. The roots are distinct: $V_+-V_-=8tS>0$. At $H_0=0$, this specializes to $p(V)=V^2-(4k+112t^2)V+4k^2+32kt^2+2880t^4$. Thus $p(V)\ge p(0)>0$ for $V\le0$, excluding such candidates for sufficiently small $e$. Applying this to the exact negative-root branch, whose scaled gauges tend to $(-1,-2)$ and admit $B_0=4$, gives $-2<Ra_m<0$ at $H_0=0$. For $H_0>0$ resonance gives the same inequality; $Ra_s\to-1$ supplies its separate strict bound. Together with the $H_0<0$ exclusion, this proves the full $2/R$ classification and preserves every budget checked above.

The finer width must select a realizable root of $p$. On that same exact implicit branch, matching coefficients in the four remainder equations gives the Taylor coefficients (not derivatives)

$$
\begin{aligned}
D_1&=\sigma-\rho-8t,&E_1&=D_2=0,\\
E_2&=-\sigma^2+\rho\sigma+4\sigma t+4\rho t+24t^2,\\
D_3&=\sigma^2-\rho\sigma-14\sigma t+6\rho t,\\
F&=-\frac{2-\varepsilon D}{1-\varepsilon D+\varepsilon^2E}
 =-2+H_0\varepsilon^2+V_+\varepsilon^4+O(\varepsilon^5).
\end{aligned}
$$

The last identity is the canonical gauge of the same physical double-origin polynomial. It proves $V\to V_+$ on the actual branch; a necessary eliminant alone would not select it. The finite coefficients identify the root, while the entire implicit solution supplies exact collisions.

Since $p'(V_+)=8tS>0$, the analytic implicit-function theorem gives a unique exact root near $V_+$:

$$
\begin{aligned}
V_*(e)&=V_++U_+e+N_+e^2+O(e^3),\\
U_+&=-q(V_+)/(8tS),\\
N_+&=-\{U_+^2+q'(V_+)U_++r(V_+)\}/(8tS).
\end{aligned}
$$

For every candidate required to satisfy $V\ge V_+$, we have $p(V)\ge8tS(V-V_+)\ge0$. The bounded remainder first forces $V-V_+=O(e)$, so all such candidates enter that fixed uniqueness neighborhood and equal $V_*(e)$; the smaller root is excluded. The exact constructed branch also lies on this root because $V\to V_+$. This proves uniform exclusion for all candidates and the actual branch's higher coefficients, without assuming parity of an uncomputed source Taylor series or bounding $G$.

**The critical second-order width has asymmetric geometry endpoints.** Keep the original $0<t\le y^2/(8192K^2)$, $K=2+C_0y^2$, and put

$$
\begin{aligned}
W_R&=2/R-H_0/R^3,&\chi&=\rho/\sigma,&\theta&=t/\sigma,\\
\chi_\pm&=4-4\theta\pm\sqrt{7+16\theta+40\theta^2},\\
V_+/\sigma^2&=-\chi^2+(8-8\theta)\chi-9+48\theta+24\theta^2.
\end{aligned}
$$

Every sufficiently large $R$ admits both strict bounds $|a_s|,|a_m|<W_R$ exactly when $V_+>0$, or $V_+=0$ and $d>y$. Equivalently, the range is $\chi_-\le\chi<\chi_+$. Outside it, even the closed bounds $|a_s|,|a_m|\le W_R$ exclude sufficiently remote collisions. The bank, height, physical time, $C_0$, cap two, both inverse-square tails, normalized simple tail, raw/stripped $K$ bounds, nonzero heat denominators and common $X=R-\mu>0$ all remain as proved. In particular, the lower geometry endpoint permits strict collisions, while the upper one excludes closed bounds.

To prove the assertion for all candidates, closed $W_R$ bounds imply $|F|\le3$ eventually and $V\ge0$. If $V_+<0$, both roots of $p$ are negative, so $p(V)\ge p(0)>0$ on this range; the bounded remainder cannot cancel it. If $V_+=0$, then $V_-=-8tS$ and $p(V)=V(V+8tS)\ge8tSV$, so the same equation first gives $V=O(e)$. Set $U_+=-q(V_+)/(8tS)$. Near the simple root $V_+$, $|p(V)|$ bounds a positive multiple of $|V-V_+|$, first giving $V-V_+=O(e)$ and then $V=V_++eU_++O(e^2)$ by substitution. These bounds are uniform over all candidates with bounded scaled double gauge, including singular candidate matrices. They apply both to the selected exact branch and to every closed-bound candidate when $V_+=0$.

At equality, finite determinant expansion and reduction by $V_+=0$ give

$$
\left.\frac{U_+}{\sigma^3}\right|_{V_+=0}
 =9-5\chi-12\theta-32\chi\theta
   +492\theta^2-236\chi\theta^2-48\theta^3.
$$

Indeed, $\rho-3\sigma=h$, $\rho\sigma=k$ and $(\rho-\sigma)(9\sigma-\rho)=4k-h^2=16d^2y^2>0$ imply $1<\chi<9$. Also $\sigma=(d^2-y^2+2\sqrt{d^4+d^2y^2+y^4})/3>y^2/3$, so the original time window and $K>2$ give $0<\theta<3/32768<1/10000$. The quadratic for $V_+$ is positive strictly between $\chi_-,\chi_+$, with $\chi_-<3/2$ and $\chi_+>6$. At the lower endpoint the last display exceeds $3/2-60/10000-354/10^8-48/10^{12}>0$; at the upper endpoint it is less than $-21+492/10^8<0$. Since $h=\sigma(\chi-3)$, these endpoints have $d>y$ and $d<y$ respectively. No case $V_+=0,d=y$ is missing: there $V_+=8y^4+24t^2+16\sqrt3\,ty^2>0$.

On the actual branch $F\to-2$ and $Ra_s\to-1$, while $RW_R\to2$. For $V_+>0$ the double-gauge slack is $V_+/R^5+O(R^{-7})>0$; at the included equality it is $U_+/R^7+O(R^{-9})>0$. The simple gauge is strictly inside eventually. At the excluded equality every closed-bound candidate instead has $V/e=U_++O(e)<0$, contradicting $V\ge0$. The finitely many large-centre conditions combine with the preceding exact branch and budget checks into one starting centre. This establishes every larger centre, with no approximate collision, new exponential source or change of clock or displacement.

**The third-order width has three resolved endpoints.** In the same original time window and geometry put

$$
\begin{aligned}
W_{3,R}&=2/R-H_0/R^3-V_+/R^5,\\
U_+&=\sigma^3u(\chi,\theta),\\
u(x,z)&=x^3+(24z-12)x^2+(-132z^2-240z+36)x\\
&\quad-432z^3-180z^2+324z-27.
\end{aligned}
$$

The width is positive for sufficiently large $R$. For each $0<\theta<1/10000$, the cubic $u(x,\theta)$ has exactly three simple real roots $\kappa_1<\kappa_2<\kappa_3$, with

$$
1<\kappa_1<7/6,\qquad29/10<\kappa_2<31/10,\qquad7<\kappa_3<9.
$$

**The exact feasible range is $[\kappa_1,\kappa_2)\cup[\kappa_3,9)$.** In this range every sufficiently large $R$ admits exact quartic collisions under both strict bounds $|a_s|,|a_m|<W_{3,R}$. Every original promise remains: fixed bank, height, time, $C_0$, cap two, both inverse-square tails, normalized simple tail, raw/stripped $K$ bounds, nonzero actual heat denominators and the same $X=R-\mu>0$. Outside this range even the closed double-gauge bound $|a_m|\le W_{3,R}$ excludes sufficiently remote collisions, without any simple-gauge, real-rootedness or tail assumption.

To locate the roots, put $\eta=1/10000$ and $0\le z\le\eta$. At $x=1,7/6,29/10,31/10,7,9$, the values of $u(x,0)$ are $-2,55/216,869/1000,-929/1000,-20,54$. The perturbation obeys $|u(x,z)-u(x,0)|\le|24x^2-240x+324|\eta+(132x+180)\eta^2+432\eta^3$. At each point this rational bound is smaller than the corresponding absolute constant, so the signs throughout the window are $-,+,+,-,-,+$. The intermediate value theorem gives roots in the three stated intervals. Cubic degree makes these all the roots and each simple; hence $u>0$ exactly between the first two roots and above the third.

Equality still needs a decision beyond the limit. Expanding the same explicit determinants' $e^6$ coefficient and reducing its numerator modulo the monic $u(\chi,\theta)=0$ gives

$$
\begin{aligned}
\left.N_+/\sigma^4\right|_{U_+=0}&=R(\chi,\theta)/(\chi+3),\\
R(x,z)&=x^2(33+180z+5152z^2-20880z^3)\\
&\quad+x(-198+276z-33804z^2+173232z^3+92496z^4)\\
&\quad+189-1512z+35172z^2-256752z^3+119376z^4+330048z^5.
\end{aligned}
$$

This identity is used only when $U_+=0$; the earlier coefficient formula defines $N_+$ generally. Coefficientwise absolute bounds on the entire rectangle $1\le x\le9$, $0\le z\le\eta$ give

$$
\begin{aligned}
|R(x,z)-R(x,0)|
&\le18576\eta+756720\eta^2+3507120\eta^3+951840\eta^4+330048\eta^5<2,\\
R(x,0)&=33(x-3)^2-108.
\end{aligned}
$$

On the first, second and third root intervals, $R(x,0)$ is respectively greater than $35/12>2$, less than $-10767/100<-2$, and greater than $420>2$. Since $\chi+3>0$, the three endpoint signs of $N_+$ are $+,-,+$: the first and third endpoints are strictly included, while the second excludes even closed bounds.

Finally, the closed bound forces $F\ge-2+H_0e+V_+e^2$, or $V\ge V_+$, so every candidate must lie on the unique root already proved. If $U_+<0$, or $U_+=0,N_+<0$, this contradicts that inequality. Conversely, the actual exact branch has $W_{3,R}-|a_m|=U_+/R^7+N_+/R^9+O(R^{-11})>0$. Its simple gauge satisfies $Ra_s\to-1$ whereas $RW_{3,R}\to2$, giving its separate strict bound. Taking a common starting centre with the preceding finitely many root, tail, initial-reading and heat-denominator conditions proves every larger centre, without substituting finite expansions for exact collisions.

Resonance also excludes $|\ell a_m|\le\beta<2$ without a bound on $a_s$, including two absolute gauges $o(1/\ell)$. Uncertainty around a nonzero or varying nominal gauge is different. Arbitrarily prescribed common nominal gauges, $C_0=0$, unequal degrees, additional exponential multipliers, extra/adaptive probes and multiple times remain outside this result. The correctly positioned moving-probe certificate holds; actual $\Xi$ simplicity remains open.
