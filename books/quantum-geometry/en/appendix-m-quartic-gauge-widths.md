# Quartic gauge widths and position ambiguity

[Canonical-product heat readings and gauge calibration](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction) first constructs degree-five sources with exact zero gauge. This page develops the complete adjacent quartic comparison: how does the ambiguity of two full readings depend on the allowed small-gauge half-width, and can exact shared gauges remove it? Adding a fixed midpoint probe gives a sharp degree boundary: three symmetric spatial readings confine every quartic collision to an explicit finite radius and exclude every centre in the original short-time window; real-rooted quintics restore exact ambiguity at every sufficiently large common centre while retaining every original budget. A further fixed probe excludes quintic ambiguity at every centre throughout the original physical time window. Orthonormalizing the polynomial plane gives remote exclusion in general degree; the inverse-heat zero condition and one Plücker relation give the explicit all-centre quintic bound. All arguments are complete manual derivations, without additional Lean verification; actual $\Xi$ simplicity remains open.

Exact separation need not be stable separation: [the fixed-pair remote noise boundary](appendix-m-remote-noise-boundary.md) gives a uniform $R^{-5}$ reading gap throughout the original time window for the same two quintic sources, proves fixed-pair optimality of that exponent, and retains every physical budget.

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

## Three symmetric probes exclude remote collisions {#sec-appm-quartic-three-spatial-probes}

The preceding two endpoints allow arbitrarily remote collisions. Now add their midpoint at the same height: fix real $\mu$ and positive $d,y,t$ first, with offsets $\mu-d,\mu,\mu+d$, the same common position error $X$ and actual centre $R=X+\mu$. For any nonproportional nonzero real polynomials $F_1,F_2$ of degree at most four, both vanishing at the origin, suppose all three actual heat denominators for each source are nonzero and

$$
\frac{(T_tF_1)'(R+jd+iy)}{T_tF_1(R+jd+iy)}
=\frac{(T_tF_2)'(R+jd+iy)}{T_tF_2(R+jd+iy)},\qquad j=-1,0,1.
$$

Then necessarily $|R|<\sqrt{d^2+y^2+6t}$. If additionally $0<t\le y^2/24$, no such collision exists at any real centre: at each fixed actual centre, three valid readings determine the source up to a nonzero constant. Both the all-positive-time radius conclusion and the short-time global conclusion apply to simple/double-origin sources. The following complete manual proof requires no real-rootedness, tail bound or gauge bound.

**Six zeros determine the candidate polynomial planes.** In local coordinate $u=z-R$, put $P(u)=(T_tF_1)(R+u)$ and $Q(u)=(T_tF_2)(R+u)$. Within this section write

$$
\begin{aligned}
D&=d^2,&Y&=y^2,&L&=D+Y,\\
A&=3Y-2D,&B&=D^2+3Y^2,&C&=Y(D+Y)^2,\\
H(u)&=(u^2+Y)[(u-d)^2+Y][(u+d)^2+Y]\\
&=u^6+Au^4+Bu^2+C.
\end{aligned}
$$

The nonzero denominators make $W=P'Q-PQ'$ vanish at the three upper probes, and real coefficients supply the three conjugate zeros. Since $d,y>0$, the six points are distinct, so $H\mid W$. Two polynomials of degree at most four have $\deg W\le6$: when both have degree four, the degree-seven terms cancel. Also $W\ne0$. Otherwise, after cancelling the greatest common divisor of $P,Q$, the coprime remaining polynomials $p,q$ satisfy $p'q-pq'=0$, whence $p\mid p'$ and $q\mid q'$. In characteristic zero both must be constant. Invertibility of finite heat would make $F_1,F_2$ proportional. Thus $W$ is exactly a nonzero constant multiple of $H$.

The plane $\operatorname{span}(P,Q)$ contains a quartic. Cancelling the quartic term of another independent member must produce a cubic; a polynomial of degree at most two would have Wronskian degree at most five with the quartic. Make this unique cubic direction monic, then subtract its multiple from a monic quartic to remove the cubic coefficient. This gives the unique basis

$$
U=u^3+au^2+bu+c,\qquad V=u^4+eu^2+fu+g,\qquad
\operatorname{Wr}(U,V)=-H.
$$

The new Wronskian has leading coefficient $-1$ and degree-five coefficient $-2a$, so $a=0$. Direct expansion of the remaining coefficients gives

$$
\begin{aligned}
\operatorname{Wr}(U,V)&=-u^6+(e-3b)u^4+(2f-4c)u^3\\
&\quad +(3g-be)u^2-2ce\,u+bg-cf,\\
e&=3b-A,&f&=2c,&g&=(be-B)/3,\\
ce&=0,&bg-2c^2&=-C.
\end{aligned}
$$

Splitting into $c=0$ and $c\ne0$, without dividing by a potentially zero parameter, exhausts two real families:

$$
\begin{aligned}
\mathrm{I}:\quad &c=0,\quad e=3b-A,\quad f=0,\quad g=(be-B)/3,\\
&\Phi(b):=3b^3-Ab^2-Bb+3C=0;\\
\mathrm{II}:\quad &e=0,\quad b=A/3,\quad f=2c,\quad g=-B/3,\\
&c^2=(9C-AB)/18=D(D^2+3DY+12Y^2)/9>0.
\end{aligned}
$$

Family I has at most three real values of $b$; family II has exactly two real values of $c$. Thus there are at most five candidate planes. Substitution into the coefficient equations also verifies that each real parameter solution has Wronskian $-H$. This verifies the plane only, without supplying a common initial zero or valid denominators.

**The common initial zero gives a degree-thirteen necessary condition.** On polynomials of degree at most four, finite heat is $T_tF=F+tF''+t^2F^{(4)}/2$. Multiplication of the terminating series gives $T_{-t}T_t=1$, and heat commutes with translation. Hence $T_{-t}U,T_{-t}V$ form a basis of the initial source plane and both vanish at $u=-R$. Their exact formulas are

$$
\begin{aligned}
U_0(u)&=u^3+(b-6t)u+c,\\
V_0(u)&=u^4+(e-12t)u^2+2cu+g-2te+12t^2,\\
U_0(-R)=0&\quad\Longrightarrow\quad R(R^2+b-6t)=c.
\end{aligned}
$$

Family I requires $R=0$ or $b=6t-R^2$; in family II square the last equation. Every actual collision centre therefore satisfies the same necessary condition, independent of sources and gauges:

$$
\begin{aligned}
\Psi(R)&=R^2(3R^2+A-18t)^2-D(D^2+3DY+12Y^2),\\
\mathcal E(R)&=R\,\Phi(6t-R^2)\Psi(R)=0.
\end{aligned}
$$

$\mathcal E$ is an odd degree-thirteen polynomial with leading coefficient $-27$, so it has at most thirteen distinct real roots, at most six of them positive. These bound a necessary set: squaring, the unused equation $V_0(-R)=0$, origin multiplicities and denominator conditions can all leave spurious candidates. Its roots are not asserted to be collisions.

**An explicit radius contains every necessary centre.** Every real root of family I has $b>-L$, because for every $v\ge0$,

$$
\Phi(-L-v)=-4DYL-(4D^2+20DY+12Y^2)v-(7D+12Y)v^2-3v^3<0.
$$

The case $R=0$ lies inside the radius automatically; otherwise $R^2=6t-b<L+6t$. In family II put $r_0=\sqrt{L+6t}>0$ and $p=A/3-6t$. Its exact value of $c^2$ gives

$$
\begin{aligned}
r_0^2+p&=D/3+2Y>0,\\
[r_0(r_0^2+p)]^2-c^2
&=\{10D^2Y+36DY^2+36Y^3+6t(D+6Y)^2\}/9>0.
\end{aligned}
$$

If $|R|\ge r_0$, then $R^2+p\ge r_0^2+p>0$, so $|R(R^2+p)|\ge r_0(r_0^2+p)>|c|$, contradicting the common-zero equation. The same comparison excludes every real root of $\Psi$ outside the radius. Together the two families prove the strict radius bound, including exclusion at equality, without an asymptotic approximation.

**Short time excludes every centre.** If additionally $0<t\le Y/24$, no such nonproportional sources collide at any real centre. The decisive step is to use both inverse-heat common-zero equations. Substitute $c=R(R^2+b-6t)$, $e=3b-A$ and $g=(be-B)/3$ into the second equation to obtain

$$
\begin{aligned}
0=V_0(-R)&=-x^2+(b-A)x+\{b(3b-A)-B\}/3\\
&\quad-2t(3b-A)+12t^2,\qquad x=R^2.
\end{aligned}
$$

First take $R=0$. In family II the first common-zero equation gives $c=0$, contradicting $c^2>0$. Family I requires $g=2te-12t^2$ and $bg=-C<0$. If $b<0$, then $g>0$ and hence $e>6t>0$; but $g=(be-B)/3<0$, a contradiction. Also $b=0$ is impossible. Thus $b>0$, $g<0$ and $e<6t$. Put $Z=A+6t\le3Y+6t$. Then

$$
\begin{aligned}
0<b<Z/3,\quad Z>0,\quad C&=2tb(Z-3b),\\
b(Z-3b)&=Z^2/12-3(b-Z/6)^2\le Z^2/12,\\
Y^3\le C\le tZ^2/6&\le t(3Y+6t)^2/6\le(169/2304)Y^3<Y^3.
\end{aligned}
$$

This excludes $R=0$. Now let $R\ne0$, so $x=R^2>0$. Family I gives $b=6t-x$, while family II gives $b=A/3$. Substitution of either into the second common-zero equation requires

$$
q(x)=3x^2+2Ax+B-36t^2=0.
$$

If $0<D\le Y$, then $2A=6Y-4D\ge2Y>0$ and $B-36t^2\ge D^2+(47/16)Y^2>0$, so $q(x)>0$, a contradiction. Only $D\ge Y$ remains. Family I also requires $\Phi(b)=0$; family II requires the square of the first common-zero equation. Write these respectively as

$$
\begin{aligned}
p_1(x)&=\Phi(6t-x)=0,\\
p_2(x)&=9x(x+A/3-6t)^2-D(D^2+3DY+12Y^2)=0.
\end{aligned}
$$

The following elimination never divides by a possibly zero coefficient. Direct polynomial expansion gives

$$
\begin{aligned}
L_1&=D^2-12DY-72Dt+108Yt+540t^2,\\
M_1&=D^3+3D^2Y-36D^2t+12DY^2+72Dt^2\\
&\quad-108Y^2t-108Yt^2+1944t^3,\\
L_2&=D^2-12DY-72Dt+108Yt+432t^2,\\
M_2&=D^3+3D^2Y-36D^2t+12DY^2-108Y^2t+1296t^3,\\
p_1&=-[x+(2D-3Y-54t)/3]q+(2/3)(M_1-L_1x),\\
p_2&=3(x-12t)q+(L_2x-M_2).
\end{aligned}
$$

Thus the applicable family requires $L_ix=M_i$. For arbitrary $L,M,x$ the identity

$$
\begin{aligned}
N(L,M)&:=3M^2+2AML+(B-36t^2)L^2\\
&=L^2q(x)+(M-Lx)\{3(M+Lx)+2AL\}.
\end{aligned}
$$

makes $N(L_i,M_i)=0$ necessary for a collision, including when $L_i=0$. Direct expansion also gives $N(L_1,M_1)=36P_1$ and $N(L_2,M_2)=36P_2$, where

$$
\begin{aligned}
P_1={}&D^5(Y+2t)+D^4(8Y^2-18Yt-63t^2)\\
&+D^2Y^2\{(16Y-48t)D-288Yt-828t^2\}\\
&+D^3(144Yt^2+396t^3)+1836D^2t^4\\
&+1296Dt^2(Y^3-5Yt^2-12t^3)\\
&+5184DY^2t^3+3888Y^2t^4+23328Yt^5+23328t^6;\\
P_2={}&D^5(Y+2t)+D^4(8Y^2-18Yt-61t^2)\\
&+D^2Y^2\{(16Y-48t)D-288Yt-540t^2\}\\
&+D^3(96Yt^2+216t^3)+648D^2Yt^3+1728D^2t^4\\
&+1296DYt^2(Y^2-4t^2)+2592DY^2t^3\\
&+3888t^4(Y^2-12t^2).
\end{aligned}
$$

For $D\ge Y>0$ and $0<t\le Y/24$, the brackets satisfy

$$
\begin{aligned}
8Y^2-18Yt-63t^2&\ge(457/64)Y^2,\\
(16Y-48t)D-288Yt-828t^2&\ge(9/16)Y^2,\\
Y^3-5Yt^2-12t^3&\ge(1141/1152)Y^3;\\
8Y^2-18Yt-61t^2&\ge(4115/576)Y^2,\\
(16Y-48t)D-288Yt-540t^2&\ge(17/16)Y^2,\\
Y^2-4t^2&\ge(143/144)Y^2,\\
Y^2-12t^2&\ge(47/48)Y^2.
\end{aligned}
$$

For the two brackets involving $D$, first use $16Y-48t\ge14Y>0$ and $D\ge Y$, then $t\le Y/24$. The other bounds follow directly from the time bound. Every remaining term is nonnegative, and the first term $D^5(Y+2t)$ is strictly positive. Hence $P_1,P_2>0$, contradicting the necessary eliminations. This exhausts every real centre, both plane families and singular coefficients, including the time and geometry equality endpoints. The degree-thirteen necessary polynomial still has real roots such as $R=0$, but none realizes a collision in this time window; its real roots are not claimed absent.

**Why retain a time restriction?** Global exclusion at every positive time is false. Take $D=100$, $Y=1$ and $R=c=0$. The following cubic has values $2448,-6065$ at $b=3,4$, so choose a real root $3<b<4$ and define

$$
\begin{aligned}
\Phi(b)&=3b^3+197b^2-10003b+30603=0,\qquad 3<b<4,\\
e&=3b+197>206,\quad g=-10201/b<0,\\
t&=(e+\sqrt{e^2-12g})/12>e/6>34,\\
F_1(z)&=z^3+(b-6t)z,\qquad F_2(z)=z^4+(e-12t)z^2.
\end{aligned}
$$

Both sources are real-rooted with simple nonzero roots and simple/double origins respectively. Since $12t^2-2et+g=0$, their heat images are exactly $U=z^3+bz$, $V=z^4+ez^2+g$, with $\operatorname{Wr}(U,V)=-H$. At $i$ the denominators are $i(b-1)\ne0$ and $1-e+g<0$. At $z=\pm10+i$, we have $z\ne0$, $\operatorname{Im}(z^2+b)=\pm20\ne0$, and $\operatorname{Im}V(z)=\pm20[198+e]\ne0$. Thus all three pairs of full readings agree exactly. This is a long-time boundary example outside the original short-time budget; the constant $24$ is not claimed sharp.

**Original budgets and reading boundaries.** The original polynomial's gauge is still exactly $a_i=-\sum_{r\ne0}1/r$, $b_i=0$ in its finite factorization, with no freely multiplied exponential before heat. The radius exclusion permits arbitrary gauges on both sides, including shared, prescribed, exactly zero and $R$-dependent gauges, and every positive physical time. Restricting to the original $0<t\le y^2/(8192K^2)$, $K=2+C_0y^2$, simple/double origins, multiplicity cap two, simple real nonzero roots, both inverse-square tail bounds $C_0$, normalized simple-tail bound $1/4$ and raw/stripped initial $K$ bounds only reduces the candidate class. Since $K\ge2$, the original time bound gives $t\le y^2/32768<y^2/24$. No budget is relaxed to exclude equality of all three full complex readings at every real centre $X+\mu$; all three offsets are fixed before the sources. The two endpoints can still collide at the same centre, while adding their fixed midpoint excludes every such exact collision under the original promises.

At each fixed actual centre, three valid readings in the short-time window determine a degree-at-most-four polynomial with a known origin zero up to a nonzero constant; at arbitrary positive times the conclusion outside the radius remains. This compares sources at the same $R$; it neither recovers an unknown $X$ nor compares sources using different position errors. Multiplication of all readings by the same $-y$ preserves the result. It is not a Pick-diagonal test and does not guarantee nonzero denominators. The exact quintic contrast follows.

**Quintics restore exact ambiguity at three readings (complete manual derivation).** Fix real $\mu$ and positive $d,y,t,C_0$ before selecting sources. There is an $R_0$ such that every real $R>R_0$ admits monic real-rooted quintics $F_s,F_m$, with respective simple and double origin zeros and all other roots positive and simple, having nonzero actual heat denominators and equal full complex logarithmic derivatives at all three $R+jd+iy$, $j=-1,0,1$. Both inverse-square tails are at most $C_0$, the normalized simple-source tail is at most $1/4$, and raw and stripped initial readings obey the same bound $K=2+C_0y^2$. The actual canonical gauges satisfy $b_i=0$ and $(Ra_s,Ra_m)\to(-4,-3)$, allowing any additional fixed positive absolute gauge bound. The common position error remains $X=R-\mu>0$, with all three probes unchanged. The construction works for each fixed positive $t$, including the entire original short-time window above.

Reuse this section's $D,Y,A,B,C,H$. Put

$$
\begin{aligned}
\phi(s)&=3s^3+As^2-Bs-3C,\\
\phi(D)&=-3Y^2(3D+Y)<0,&\phi(D+Y)&=4DY(D+Y)>0.
\end{aligned}
$$

The intermediate value theorem gives $D<s<D+Y$ with $\phi(s)=0$. Set $r=3s+A>D+3Y>0$ and $g=C/s>0$, so $sr-3g=B$. Choose local heat images

$$
\begin{aligned}
P(u)&=u^4-ru^2+g,&Q(u)&=u^3-su,\\
\operatorname{Wr}(P,Q)&=u^6+(r-3s)u^4+(sr-3g)u^2+sg=H(u).
\end{aligned}
$$

Write $L(v)=v^2-rv+g$. Since $g=(sr-B)/3$,

$$
L(s)=-\{(s-D)(3s-D)+6Ys+3Y^2\}/3<0.
$$

As $L(0)=g>0$ and $L(v)\to+\infty$, it has two distinct positive roots, one in $(0,s)$ and one in $(s,\infty)$. Thus the four simple real roots of $P$ strictly interlace the three simple real roots of $Q$, and both heat images are nonzero at every nonreal probe. Inverse heat gives the local initial sources

$$
\begin{aligned}
p_0&=T_{-t}P=u^4-(r+12t)u^2+g+2tr+12t^2,\\
q_0&=T_{-t}Q=u^3-(s+6t)u.
\end{aligned}
$$

The squared-variable quadratic of $p_0$ has positive constant and takes the value $L(s)-4rt-24t^2<0$ at $v=s+6t$. It too has two distinct positive roots straddling $s+6t$. Hence $p_0,q_0$ have respectively four and three simple real roots, for every positive $t$.

**Six remainder equations give an exact branch.** Use real parameters $\boldsymbol\theta=(a,b,c,e,f,g)$ and define

$$
\begin{aligned}
P_{\boldsymbol\theta}&=u^4+eu^2+fu+g,&Q_{\boldsymbol\theta}&=u^3+au^2+bu+c,\\
p_{\boldsymbol\theta}&=T_{-t}P_{\boldsymbol\theta},&q_{\boldsymbol\theta}&=T_{-t}Q_{\boldsymbol\theta},\\
\boldsymbol\theta_0&=(0,-s,0,-r,0,g),&\varepsilon&=1/R,\\
F_s(z)&=z p_{\boldsymbol\theta}(z-R),&F_m(z)&=z^2q_{\boldsymbol\theta}(z-R),\\
G_s(u)&=(1+\varepsilon u)p_{\boldsymbol\theta}(u)=\varepsilon F_s(R+u),\\
G_m(u)&=(1+\varepsilon u)^2q_{\boldsymbol\theta}(u)=\varepsilon^2F_m(R+u).
\end{aligned}
$$

Fixing the quartic's cubic coefficient at zero is an existence ansatz, not a classification of quintics. Let $\mathcal R(\varepsilon,\boldsymbol\theta)$ be the six ascending coefficients of the remainder of $\operatorname{Wr}(T_tG_s,T_tG_m)$ modulo the fixed monic $H$. This is a real polynomial map with $\mathcal R(0,\boldsymbol\theta_0)=0$. At $\varepsilon=0$, the undivided expression is

$$
u^6+2au^5+(3b-e)u^4+(4c-2f)u^3+(be-af-3g)u^2+(2ce-2ag)u+cf-bg.
$$

Its leading coefficient is always one, so taking the remainder subtracts only the fixed $H$ when differentiating in the parameters. At $a=c=f=0$, the Jacobian in the stated parameter order and its determinant at the base point are

$$
\begin{aligned}
J&=\begin{pmatrix}
0&-g&0&0&0&-b\\
-2g&0&2e&0&0&0\\
0&e&0&b&0&-3\\
0&0&4&0&-2&0\\
0&3&0&-1&0&0\\
2&0&0&0&0&0
\end{pmatrix},\\
\det J&=8e(3b^2+be+3g)=-8r(3s^2+sr+3g)<0.
\end{aligned}
$$

The analytic implicit-function theorem therefore gives real analytic $\boldsymbol\theta(\varepsilon)$ tending to $\boldsymbol\theta_0$ and satisfying $\mathcal R=0$ exactly for every sufficiently small $|\varepsilon|$. Thus $H$ divides the actual heat Wronskian; no finite Taylor approximation is substituted for an exact solution.

**Real roots and actual denominators persist separately.** Choose disjoint small intervals with opposite endpoint signs around each simple real root of $p_0,q_0$. Coefficient continuity preserves the signs; the intermediate value theorem and degree count give exactly four and three simple real roots for nearby $p_{\boldsymbol\theta},q_{\boldsymbol\theta}$, all in some fixed $[-M,M]$. For $R>2M$, every translated nonzero physical root is positive and exceeds $R/2$, avoiding the origin. The two sources therefore have degree exactly five and precisely the required simple/double origin zeros, with multiplicity cap two; they are nonproportional.

At $\varepsilon=0$, both $P,Q$ are nonzero at all six $jd\pm iy$. Coefficient continuity keeps every normalized heat value of $T_tG_s,T_tG_m$ on this finite bank nonzero. Heat commutes with translation and nonzero constant scaling, so the displayed normalization transfers both valid denominators and divisibility by $H$ to the original $T_tF_s,T_tF_m$, with the same physical time $t$. Division is now justified and all three full complex readings agree pairwise. Also require $R>\mu$ for the same $X>0$. These are finitely many sufficiently-large-$R$ conditions; their intersection covers every larger real centre, rather than only a sequence.

**All budgets and gauges hold simultaneously.** The simple source has four nonzero roots and the double source three, all exceeding $R/2$. Hence

$$
\begin{aligned}
\sum_s r_j^{-2}&<16/R^2,&\sum_m r_j^{-2}&<12/R^2,\\
\sum_s|r_j^{-1}|&<8/R,&\sum_m|r_j^{-1}|&<6/R,\\
\left|-y\frac{F_s'(iy)}{F_s(iy)}\right|&<1+8y/R,&
\left|-y\frac{F_m'(iy)}{F_m(iy)}\right|&<2+6y/R.
\end{aligned}
$$

The last bounds use $|iy-r_j|\ge r_j$. Increase $R$ until both square sums are at most $C_0$ and $16Y/R^2\le1/4$, retaining the normalized simple-tail bound. Requiring also $R>8/(C_0y)$ makes both raw readings strictly smaller than $K$. No explicit certified overall threshold $R_0$ is supplied.

For each original polynomial, use its actual $a_i=-\sum_j1/r_j$ and $b_i=0$. Finite factorization gives exactly

$$
F_i(z)=C_i z^{m_i}e^{a_i z}\prod_j(1-z/r_j)e^{z/r_j},\qquad
\frac1{iy-r_j}+\frac1{r_j}=\frac{iy}{r_j(iy-r_j)}.
$$

The exponentials cancel exactly, leaving the heat input unchanged. The stripped source $f_i=e^{-a_i z}F_i$ consequently satisfies $|-yf_i'(iy)/f_i(iy)|\le m_i+Y\sum_jr_j^{-2}\le K$. Uniformly bounded local roots also give $R/(R+v_j)\to1$ for each root, hence $(Ra_s,Ra_m)\to(-4,-3)$. Any fixed positive absolute gauge bound follows by further increasing $R$; exact zero, exact shared or arbitrary prescribed gauges are not imposed, and shrinking gauge windows are not classified.

Choose $t$ in the original $0<t\le y^2/(8192K^2)$ from the outset. Every step and every budget still hold together, with original affine and chordal distances exactly zero. Thus in this common short-time window the degree-four exclusion boundary for three fixed symmetric readings is sharp: degree at most four excludes collisions at every common centre, while quintics collide at every sufficiently large common centre. The quintic construction itself holds for every positive time; it does not remove the quartic exclusion's time restriction.

This three-probe construction supplies neither unknown-position recovery, uniform noisy separation, radius sharpness nor a sufficient classification of long-time surviving centres. Arbitrary nonsymmetric banks, multiple times, $C_0=0$, infinite canonical products, additional exponentials and nonzero Gaussian coefficients remain outside this existence construction. The exclusion argument below, however, permits arbitrary fixed upper-half-plane banks.

**A fourth fixed probe excludes remote quintic ambiguity (complete manual derivation).** More generally, fix an integer $n\ge2$, a real physical time $t$, and $n-1$ distinct complex numbers $\xi_j$ in the open upper half-plane before choosing sources. There is a finite radius depending only on these fixed data such that every common real centre $R$ beyond it has the following property: if nonzero real polynomials $F_s,F_m$ have degree at most $n$, both vanish at the origin, all actual heat denominators at $R+\xi_j$ are nonzero, and their full complex logarithmic derivatives agree at every probe, then the sources differ by a nonzero constant factor. Both sources may vary arbitrarily with $R$; real-rootedness, origin multiplicity, symmetry and gauge bounds are unnecessary here. One radius also works throughout any bounded physical-time interval.

Finite heat is a real-linear automorphism of coefficient space and commutes with translation:

$$
T_tu^m=\sum_{k=0}^{\lfloor m/2\rfloor}
\frac{m!t^k}{k!(m-2k)!}u^{m-2k},\qquad T_{-t}T_t=I.
$$

The inverse identity follows by multiplying the terminating exponentials, or coefficientwise from the binomial theorem. Suppose a nonproportional collision exists, and put $P(u)=(T_tF_s)(R+u)$, $Q(u)=(T_tF_m)(R+u)$. They span a real two-dimensional plane whose every member has inverse heat zero at $u=-R$. Nonzero actual denominators justify cross multiplication; real coefficients then give the conjugate zeros. Thus

$$
H(u)=\prod_{j=1}^{n-1}(u-\xi_j)(u-\overline{\xi_j}),\qquad
\operatorname{Wr}(P,Q)=cH,\qquad c\ne0.
$$

Here $H$ is monic of degree exactly $2n-2$ with distinct roots. The Wronskian's degree-$2n-1$ coefficient cancels, so its degree is at most $2n-2$, proving the equality. Nonvanishing also has an algebraic proof: if $A=ga$, $B=gb$ with coprime $a,b$ and $A'B-AB'=0$, then $a'b-ab'=0$. Coprimality forces $a\mid a'$, so in characteristic zero $a$ is constant; then $b'=0$, making $b$ constant too. Independent polynomials therefore cannot have zero Wronskian.

Choose a coefficient-Euclidean orthonormal basis $A=\sum_{j=0}^na_ju^j$, $B=\sum_{j=0}^nb_ju^j$ for this plane. A constant basis change multiplies the Wronskian by a nonzero determinant and preserves both inverse-heat common-zero equations. Consider all coefficient pairs satisfying

$$
\begin{aligned}
\mathcal K_H&=\{(A,B):\|a\|_2=\|b\|_2=1,\ a\cdot b=0,
\ \operatorname{Wr}(A,B)=c(A,B)H\},\\
c(A,B)&=[u^{2n-2}]\operatorname{Wr}(A,B)
=a_nb_{n-1}-a_{n-1}b_n.
\end{aligned}
$$

Orthonormality defines a closed bounded set in finite-dimensional space, and the Wronskian coefficient equations are closed, so $\mathcal K_H$ is compact. If it is empty, there is no nonproportional collision at any centre. Otherwise every pair is independent, and the algebraic argument above gives $c\ne0$ everywhere. The continuous minimum therefore satisfies

$$
m_H:=\min_{(A,B)\in\mathcal K_H}|c(A,B)|>0.
$$

This constant depends only on $n$ and the fixed bank; its numerical value is not evaluated here. Separately normalizing the original sources cannot replace orthonormalizing their plane, since the former may have coincident limits.

For $T\ge0$ define the finite coefficient bound

$$
B_n(T)=\max_{0\le j\le n}
\sum_{k=0}^{\lfloor(n-j)/2\rfloor}
\frac{T^k(j+2k)!}{k!j!}.
$$

Since every $|a_j|\le1$, the inverse-heat formula bounds every coefficient of $T_{-t}A$ by $B_n(|t|)$, while its leading coefficient remains $a_n$. Its zero at $-R$ consequently gives, for $|R|\ge1$,

$$
\begin{aligned}
|a_n|\,|R|^n&\le B_n(|t|)\sum_{j=0}^{n-1}|R|^j,&
|a_n|&\le nB_n(|t|)/|R|,\\
|b_n|&\le nB_n(|t|)/|R|,&
m_H\le|c(A,B)|&\le|a_n|+|b_n|\le2nB_n(|t|)/|R|.
\end{aligned}
$$

Hence every nonproportional collision satisfies

$$
|R|\le r_n:=\max\{1,2nB_n(|t|)/m_H\}.
$$

This is a finite radius expressed through an unevaluated variational constant; no numerical effectiveness or sharpness is claimed. If $\mathcal K_H$ is empty, radius zero suffices. Monotonicity of $B_n$ on nonnegative parameters permits replacing $B_n(|t|)$ by $B_n(T)$ uniformly throughout $|t|\le T$. For quintics the inverse-heat coefficients and row sums are

$$
\begin{aligned}
T_{-t}A={}&a_5u^5+a_4u^4+(a_3-20ta_5)u^3+(a_2-12ta_4)u^2\\
&+(a_1-6ta_3+60t^2a_5)u+a_0-2ta_2+12t^2a_4,\\
B_5(T)&=\max\{1+20T,1+6T+60T^2\},&
r_5&=\max\{1,10B_5(|t|)/m_H\}.
\end{aligned}
$$

For example, the four fixed probes $\pm\delta+iy,\pm3\delta+iy$, with $\delta,y>0$, have monic bank polynomial

$$
H(u)=[u^4+2(y^2-\delta^2)u^2+(\delta^2+y^2)^2]
[u^4+2(y^2-9\delta^2)u^2+(9\delta^2+y^2)^2].
$$

This excludes every nonproportional quintic collision with the known origin zero at every $|R|>r_5$; different origin orders in particular rule out proportionality.

To compare the preceding three readings directly, keep the positions $\mu-d,\mu,\mu+d$ and add only the fixed fourth position $\mu+2d$. They are symmetric about $\mu+d/2$ and fit the displayed bank with $\delta=d/2$. Their actual midpoint is $R_4=X+\mu+d/2$, whereas the three-probe construction uses $R_3=X+\mu=R_4-d/2$; the physical position error $X$ and the first three readings are unchanged. At every sufficiently large $R_4$, that construction still supplies a three-reading collision under all budgets, but agreement at all four is impossible when $|R_4|>r_5$. If both fourth-probe actual heat denominators are also nonzero, the fourth full readings must differ; acquisition of that extra reading is not guaranteed.

The exclusion was proved on a larger candidate class, so the original $C_0>0$, $K=2+C_0y^2$, $0<t\le y^2/(8192K^2)$, real-rootedness, simple/double origin, multiplicity cap two, simple remaining roots, both inverse-square tails, normalized simple tail and raw/stripped reading bounds all remain intact. Taking $T=y^2/(8192K^2)$ also gives a radius uniform over the entire original time window. The actual finite canonical gauges $a_i=-\sum_{r\ne0}1/r$, $b_i=0$ may vary arbitrarily with the sources; exact-zero, exact-shared, prescribed and small gauges are subclasses covered by exclusion, without a separate existence construction for each. The cancelling canonical factors still describe the same polynomial heat input.

The remote-radius conclusion compares candidates at the same actual centre and time with nonzero actual denominators; it alone leaves bounded centres, unknown-position recovery and noise separation unresolved. The same polynomial plane now supplies an all-centre conclusion on a positive short-time interval.

**The same bank excludes every centre on a positive short-time interval.** The bounded centres left by the remote radius can also be controlled using the same $m_H$. Fix $n\ge2$ and $n-1$ distinct upper-half-plane probes $\xi_j=\alpha_j+i\beta_j$, $\beta_j>0$, before choosing the sources. There is $t_*>0$, depending only on $n$ and this bank, such that for every $|t|\le t_*$ and every real common centre $R$, equal readings above force the nonzero real degree-at-most-$n$ sources with $F_s(0)=F_m(0)=0$ to be nonzero constant multiples, provided all actual heat denominators are nonzero. Sources may vary with $R,t$; no real-rootedness, symmetry, common height or gauge bound is required. Here is the complete manual proof, not separately checked in Lean.

If $\mathcal K_H$ is empty, the preceding argument already excludes nonproportional collisions at every time and centre. Otherwise use the positive $m_H$ already proved. For real $x$, each probe factor satisfies the exact identity

$$
\begin{aligned}
&(1+\alpha_j^2+\beta_j^2)((x-\alpha_j)^2+\beta_j^2)-\beta_j^2(1+x^2)\\
&\qquad=(x-\alpha_j)^2+(-\alpha_jx+\alpha_j^2+\beta_j^2)^2.
\end{aligned}
$$

Both terms are nonnegative. Using $(1+|x|)^2\le2(1+x^2)$ then gives the explicit lower bound on the whole real axis

$$
h_H:=\prod_{j=1}^{n-1}\frac{\beta_j^2}{2(1+\alpha_j^2+\beta_j^2)}>0,
\qquad H(x)\ge h_H(1+|x|)^{2n-2}.
$$

For any $T>0$, define the finite positive constants

$$
D_n=\frac{n(n+1)}2,\qquad
C_n(T)=\sum_{k=1}^{\lfloor n/2\rfloor}\frac{T^{k-1}}{k!}
\sum_{j=2k}^n\frac{j!}{(j-2k)!}.
$$

Put $s=1+|x|$. Every coefficient of a coefficient-unit polynomial $A$ has absolute value at most one, so $|A'(x)|\le D_ns^{n-1}$. If $(T_{-t}A)(x)=0$ and $|t|\le T$, then

$$
\begin{aligned}
A(x)&=-\sum_{k=1}^{\lfloor n/2\rfloor}\frac{(-t)^k}{k!}A^{(2k)}(x),\\
|A(x)|&\le |t|C_n(T)s^{n-2}.
\end{aligned}
$$

This follows term by term: every derivative monomial has power $j-2k\le n-2$, and $|t|^k\le|t|T^{k-1}$; it includes $t=0$. Both orthonormal basis polynomials $A,B$ of the collision plane satisfy the inverse-heat zero condition at $x=-R$, hence

$$
\begin{aligned}
m_Hh_Hs^{2n-2}&\le |cH(x)|=|A'(x)B(x)-A(x)B'(x)|\\
&\le2D_nC_n(T)|t|s^{2n-3},\\
|t|&\ge\tau_T(1+|R|),&
\tau_T&:=\frac{m_Hh_H}{2D_nC_n(T)}>0.
\end{aligned}
$$

Taking $t_*:=\min\{T,\tau_T/2\}$ contradicts $|t|\le t_*$, including its closed endpoint. No division by $t$ is used. More generally, every nonproportional collision within $|t|\le T$ must satisfy $|R|\le|t|/\tau_T-1$; a negative right side means no collision. For degree five, $D_5=15$ and $C_5(T)=40+72T$, so every constant except the unevaluated $m_H$ is explicit. No fixed unit convention is needed: choose any positive physical bound $T$ and use the same coefficient coordinates.

In the preceding physical subclass, keep the original $t_{\rm phys}=y^2/(8192K^2)$ and state the new interval as

$$
0<t\le\min\{t_{\rm phys},t_*\}.
$$

The degree, simple/double origin, simple remaining roots, multiplicity cap two, both inverse-square tails, normalized simple tail, raw/stripped initial $K$ bounds, gauges and actual denominators remain unchanged: exclusion was proved on a larger candidate class. This general-degree variational estimate alone gives no comparison between $t_*$ and $t_{\rm phys}$; the explicit quintic argument below covers the entire physical window. The earlier explicit quartic all-centre bound $0<t\le y^2/24$ retains its scope too; $n-1$ is four probes in degree five, consistently with three-probe collisions.

**An explicit quintic bound covers the entire original physical window.** Fix $y>0$ and four distinct probes $\xi_j$ with $\operatorname{Im}\xi_j\ge y$ before choosing sources. For every real common centre $R$ and every $0<t\le y^2/1024$, nonzero real polynomials of degree at most five with $F_s(0)=F_m(0)=0$ must be nonzero real constant multiples if all four full complex logarithmic derivatives agree and all actual heat denominators are nonzero. Sources may vary arbitrarily with $R,t$; real-rootedness, symmetry, equal heights, multiplicity and gauge bounds are unnecessary. The constant $1024$ is sufficient, without an optimality claim. The following complete manual proof turns probe height into uniform coefficient bounds.

Suppose the sources are nonproportional. Put $s=\sqrt t>0$, $P(v)=(T_tF_s)(sv)$ and $Q(v)=(T_tF_m)(sv)$. Finite-heat scaling gives $P=T_1[F_s(s\,\cdot)]$, and likewise for $Q$, hence $T_{-1}P(0)=T_{-1}Q(0)=0$. Only proof coordinates change, without changing the physical clock or budgets. Valid readings and real conjugation give eight distinct zeros $z_j=(R+\xi_j)/s,\overline{z_j}$ of $W=P'Q-PQ'$, all of modulus at least $y/s\ge32$. By the nonvanishing and degree bound proved above, $W$ is exactly a nonzero constant times the product of these eight root factors; in particular $W(0)\ne0$. Expanding in reciprocal roots gives

$$
W(v)/W(0)=\sum_{k=0}^8w_kv^k,\qquad
w_0=1,\qquad |w_k|\le\binom8k/32^k.
$$

The last step uses only the elementary symmetric sums of eight reciprocals and the triangle inequality, uniformly over unbounded $R$ and arbitrary horizontal spacings. For $A(v)=\sum_{j=0}^5a_jv^j$, the inverse-heat zero condition is $a_0-2a_2+12a_4=0$, with ordered basis

$$
(b_1,b_2,b_3,b_4,b_5)=(v,v^2+2,v^3,v^4-12,v^5).
$$

Write $P=\sum A_ib_i$, $Q=\sum B_ib_i$, and define normalized minors $p_{ij}=(A_iB_j-A_jB_i)/W(0)$ for $i<j$. Dividing by the same nonzero number preserves the homogeneous Plücker relation $p_{12}p_{34}-p_{13}p_{24}+p_{14}p_{23}=0$. Expanding the Wronskian term by term gives all coefficient identities

$$
\begin{aligned}
w_0&=2p_{12}-12p_{14},&w_1&=-24p_{24},\\
w_2&=-p_{12}-6p_{23}-36p_{34},&w_3&=-2p_{13}-8p_{24},\\
w_4&=-3p_{14}-p_{23}-10p_{25}+60p_{45},\\
w_5&=-4p_{15}-2p_{24},&w_6&=-3p_{25}-p_{34},\\
w_7&=-2p_{35},&w_8&=-p_{45}.
\end{aligned}
$$

Put

$$
\begin{aligned}
\lambda&=p_{34},&\delta&=1/12+w_2/6,\\
\beta&=1/24+w_2/12-w_4/2+5w_6/3-30w_8,\\
L&=1/2-28\beta/3-14\delta/3,\\
E&=w_1^2/144-w_1w_3/48.
\end{aligned}
$$

The preceding linear identities give

$$
\begin{aligned}
p_{12}&=28\lambda+6\beta+1/2,&p_{14}&=14\lambda/3+\beta,\\
p_{23}&=-32\lambda/3-\beta-\delta,\\
p_{13}&=w_1/6-w_3/2,&p_{24}&=-w_1/24.
\end{aligned}
$$

Substitution into that single Plücker relation yields the necessary real quadratic equation

$$
\begin{aligned}
0=q(\lambda)&=-196\lambda^2/9+L\lambda-\beta(\beta+\delta)+E\\
&=-\frac{196}{9}\left(\lambda-\frac{9L}{392}\right)^2
  +\frac{9L^2}{784}-\beta(\beta+\delta)+E.
\end{aligned}
$$

The reciprocal coefficient bounds give $|\beta-1/24|\le28/(12\cdot32^2)+70/(2\cdot32^4)+140/(3\cdot32^6)+30/32^8<1/240$ and $|\delta-1/12|\le7/1536<1/120$. Therefore

$$
\begin{aligned}
3/80\le\beta\le1/20,&\qquad3/40\le\delta\le1/10,\\
-13/30\le L\le-1/5,&\qquad\beta(\beta+\delta)\ge27/6400.
\end{aligned}
$$

The bounds on $L$ follow from the endpoints of its decreasing affine formula; the positive product uses both lower endpoints. Also $|w_1|\le1/4$ and $|w_3|\le7/4096$, so dropping the nonpositive square gives, for every real $\lambda$,

$$
q(\lambda)\le\frac{169}{78400}-\frac{27}{6400}
+\frac1{2304}+\frac7{786432}
=-\frac{4682627}{2890137600}<-\frac1{1000}<0.
$$

This contradicts the necessary equation. No source coefficient, potentially singular determinant or centre was used as a divisor; the proof includes degree loss and the closed time endpoint without classifying the full Wronskian fibre.

The original $C_0>0$ gives $K>2$, hence $t_{\rm phys}=y^2/(8192K^2)<y^2/32768<y^2/1024$. Thus the entire original physical window is covered, retaining real-rootedness, simple/double origin, simple remaining roots, cap two, both inverse-square tails, normalized simple tail, actual gauges $a_i=-\sum_{r\ne0}1/r$, $b_i=0$, raw and stripped initial $K$ bounds, and actual heat denominators. For the preceding fixed positions $\mu-d,\mu,\mu+d,\mu+2d$, the same $X$ and first three readings are unchanged: three-reading remote quintic collisions still exist, whereas four-reading collisions are impossible at every real common centre. If two valid fourth readings can be acquired, they must differ; acquisition and minimality for arbitrary nonsymmetric three-probe protocols are not proved.

**The short-time restriction cannot be removed.** An exact positive-time collision with real-rooted sources follows for a general four-probe bank; it does not meet the original small-tail/short-time promises above. Take $h=1/100$, $t=1$, $R=0$, and put

$$
\begin{aligned}
F_s(x)&=x(x^2-h)(x^2-4h),&F_m(x)&=x^2(x^2-h),\\
P=T_1F_s&=x^5+(20-5h)x^3+(60-30h+4h^2)x,\\
Q=T_1F_m&=x^4+(12-h)x^2+12-2h.
\end{aligned}
$$

The origin orders are one and two; the remaining roots are real and simple, and both actual linear gauges and Gaussian coefficients are zero. Direct differentiation gives

$$
\operatorname{Wr}(P,Q)=W(x)
=x^8+\frac{801}{50}x^6+\frac{1199993}{10000}x^4
+\frac{298801}{250000}x^2+\frac{89401349}{125000}.
$$

Every displayed coefficient is positive, so $W$ is strictly positive on the real axis. Squarefreeness and denominators require separate checks. Set $\widehat W=500000W$, $\widehat P=2500P$, $\widehat Q=100Q$, all integer polynomials. Over $\mathbb F_{101}$, the Euclidean algorithm gives coprimality of $\widehat W$ with its derivative and with $\widehat P\widehat Q$ (the final remainder is $49$ in both cases); the successive remainder degrees, after placing the higher-degree input first, are $8,7,6,5,4,3,2,1,0$ and $9,8,7,6,5,4,3,2,1,0$. All leading coefficients remain nonzero modulo $101$. Consequently

$$
\gcd(W,W')=\gcd(W,PQ)=1.
$$

The fundamental theorem of algebra and conjugation now give four distinct upper-half-plane roots of $W$, with their conjugates as the other four roots, none a zero of $P,Q$. Fix those four upper roots as probes. All valid readings then satisfy $P'/P=Q'/Q$, despite the different origin multiplicities. This only refutes injectivity for all positive times for every bank; it does not turn the bank selected from this example into an arbitrary prescribed bank. The source inverse-square tails are $250,200$; the probes need not share a height, and no original normalized-tail budget is certified. This collision satisfies neither the original physical promises nor the explicit short-time bound just proved.

The all-centre short-time conclusion still compares candidates at the same actual centre and time, modulo nonzero constants. It supplies no unknown-position recovery, denominator acquisition, comparison across centres/times, uniform positive noise separation, general-degree sampling minimum or infinite-product theorem. Multiplying equal-height readings by the same nonzero $-y$ preserves equality. Actual $\Xi$ simplicity and general Hecke/Dedekind/Artin GRH remain open, while Alpöge's Stepanov/theta-lift arithmetic route retains its separate evidence. The next section returns to the two endpoints and the complete gauge fibre still permitted by a fixed double source.

## Prescribed simple gauges and shared gauges {#sec-appm-quartic-shared-gauges}

**Which simple gauges can accompany the same double source?** Fix the exact analytic branch with a negative root above, and write $S_0=F_s$, $Q_R=F_m$. At each sufficiently large $R$, every real $G$ has a unique simple-origin source up to a nonzero constant, of degree at most four, with $a_s=G/R$ and the same two full heat readings as this fixed $Q_R$. It is quartic except at the sole value $G_{\rm exc}(R)$, which gives a cubic; all nonzero roots are real and simple, all actual heat denominators are nonzero, and

$$
G_{\rm exc}(R)=-2-2\sigma/R^2+O(R^{-3}).
$$

The physical budgets require a separate quantifier: for every finite $M\ge0$, a starting centre $R_0(M)$ depending only on the fixed input and $M$ makes every $R\ge R_0(M)$ and every $|G|\le M$ satisfy every original budget, including the exceptional cubic. Neither continuity of $G(R)$ nor separation from $-3$ or the exception is required. Thus every fixed real $G$, including $0,-2,-3$, is eventually realized by quartics, with a starting centre that may depend on $G$. An unbounded gauge set at a fixed centre is not claimed to obey the tail budgets: quartics necessarily satisfy $|G|/R=|a_s|\le\sqrt{3C_0}$. More importantly, one can require exactly $a_s=a_m=f_+(R)$, where $f_+(R)$ is the gauge of this unchanged double source. Every width classification and equality endpoint below remains valid in this shared-gauge subclass. This does not prescribe an arbitrary common gauge.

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

Positivity follows from $(\rho-\sigma)(9\sigma-\rho)=16d^2y^2>0$ and $\rho,\sigma>0$, giving $1<\rho/\sigma<9$. Thus the shared scaled gauge is eventually bounded and differs from the exception; the source stays quartic. Merely taking the limit $F_R,G_{\rm exc}\to-2$ would miss this source. An exact formula avoiding denominators is

$$
S_{\rm shared}=D_0^2S_0+(q_3C-B_2D_0)Q_R.
$$

Its gauge is exactly $q_3/D_0=a_m$, and its leading coefficient is $D_0^2L>0$. A nonzero constant makes it monic, preserving the same heat-Wronskian zeros.

**Strict interlacing controls every real parameter.** Put $B_{\rm sh}=\rho-\sigma+4t>0$ and $\ell_0=\sqrt{\sigma+2t}$. The simple real roots $p_\pm(\varepsilon),q_\pm(\varepsilon)$ of the local quadratics $P,Q$ tend to $\pm\ell_0$ and vary analytically by the simple-root implicit-function theorem. Differentiate the two root equations at zero parameter and subtract: the common derivatives of the coefficients of $Q$ cancel, while $a_{\rm loc}(0)=0$ and $b(0)=B_{\rm sh}/2$ give

$$
p'_\pm(0)-q'_\pm(0)=-b(0)/2=-B_{\rm sh}/4<0.
$$

Consequently, at sufficiently large $R$, the roots of the monic cubics $p(z)=S_0(z)/z=(z+R)P(z-R)$ and $q(z)=Q_R(z)/z=zQ(z-R)$ strictly interlace:

$$
-R<0<R+p_-<R+q_-<R+p_+<R+q_+.
$$

Set $\beta_1=0$, $\beta_2=R+q_-$, $\beta_3=R+q_+$. At each pole, interlacing makes $p(\beta_j)$ and $q'(\beta_j)$ have the same sign, so the exact partial fractions are

$$
\frac{p(z)}{q(z)}=1+\sum_{j=1}^3\frac{c_j}{z-\beta_j},\qquad
c_j=\frac{p(\beta_j)}{q'(\beta_j)}>0.
$$

The ratio strictly decreases on every real pole-free interval, falling from positive to negative infinity on both inner intervals. Its ranges on the left and right exterior intervals are $(-\infty,1)$ and $(1,\infty)$. Thus for every real $\lambda$, $p+\lambda q$ has exactly one simple root in each inner interval; $\lambda>-1$ gives one further negative simple root, and $\lambda<-1$ gives one further positive simple root beyond $\beta_3$. It has no pole root, and $p(0)\ne0$. At $\lambda=-1$, the quadratic leading coefficient of $p-q$ is $\sum c_j>0$, so it has degree exactly two and only the two positive inner roots. Degree count excludes other roots. Since $\delta,\gamma>0$ and $L=\gamma(G-G_{\rm exc})/\delta$, the quartic's three nonzero roots are all positive for $G<G_{\rm exc}$, and exactly one is negative for $G>G_{\rm exc}$; the exceptional cubic has two positive nonzero roots. This proves real-rootedness, simplicity and degree classification over the entire real gauge range.

**The actual heat denominators have no real-parameter exception.** Initial interlacing does not replace an argument about the heat images. Write $\mathsf s(u)=S_0(R+u)/R^2=2G_s(u)$, $\mathsf q(u)=Q_R(R+u)/R^2=G_m(u)$. For every coefficient tuple, $\mathsf s-2\mathsf q$ is divisible by $\varepsilon$, and its quotient tends at the analytic base point to $-u^3+(\rho+6t)u$. The identically zero order-zero expression cancels the branch derivatives. Finite heat gives coefficientwise

$$
\begin{aligned}
T_t\mathsf q&\longrightarrow u^2-\sigma,\\
(T_t\mathsf s-2T_t\mathsf q)/\varepsilon&\longrightarrow u(\rho-u^2),\\
A_R(u):=\frac{T_t\mathsf s}{T_t\mathsf q}
 &=2+\varepsilon f(u)+O(\varepsilon^2),\\
f(u)&=-u+\frac{(\rho-\sigma)u}{u^2-\sigma}.
\end{aligned}
$$

At fixed $u=x+iy$, $y>0$, we have $u^2-\sigma\ne0$, and direct calculation gives

$$
\operatorname{Im}f(x+iy)
=-y\left[1+\frac{(\rho-\sigma)(x^2+y^2+\sigma)}
{(x^2-y^2-\sigma)^2+4x^2y^2}\right]<-y.
$$

At the two fixed probes $u=\pm d+iy$, continuity first gives $T_t\mathsf q\ne0$, then $\operatorname{Im}A_R<-\varepsilon y/2$ for sufficiently large $R$. Therefore, for every real $\lambda$, even with arbitrary dependence on $R$, the actual simple-source denominator

$$
(T_tS_\lambda)(R+u)=R^2(T_t\mathsf q)(u)[A_R(u)+\lambda]
$$

is nonzero: adding a real number preserves the imaginary part. Together with the pencil's exact Wronskian identity this proves exact equality of both full complex readings, hence zero original affine and chordal distances, at the same physical time and $X=R-\mu>0$. This denominator starting centre is independent of $\lambda$; no real-rootedness after heat is assumed.

**Every bounded gauge set preserves all budgets uniformly.** Write $\alpha_0=A/R=-1+\varepsilon D+\varepsilon^2b$, $\kappa_0=q_3/R=-2+\varepsilon D$. For any nonzero physical root $r$, put $w=R/r$; substitute $z=R/w$ into $S_\lambda(z)/z$, multiply by $w^3/R^3$ and divide by $\gamma$ to obtain the monic reciprocal-root equation

$$
\begin{aligned}
w^3+Gw^2+J_R(G)w+L/\gamma&=0,&
J_R(G)&=(\alpha_0+\lambda\kappa_0)/\gamma,\\
J_R(G)&\longrightarrow-2G-3,&L/\gamma&\longrightarrow G+2,\\
w^3+Gw^2+(-2G-3)w+G+2&=(w-1)^2(w+G+2).
\end{aligned}
$$

The coefficients converge uniformly on every $|G|\le M$. At the exception, the equation's extra zero represents infinity; every actual nonzero root still gives a nonzero root of this equation. At sufficiently large $R$, uniformly $|J_R|\le2M+4$ and $|L/\gamma|\le M+3$. The elementary Cauchy root bound gives $|R/r|\le H_M:=2M+5$: if the three other coefficients have magnitude at most $A_0$ and $|w|>1+A_0$, the leading term strictly exceeds $A_0(|w|^2+|w|+1)$ in magnitude and cannot cancel. Hence

$$
\sum_{S_\lambda,\ r\ne0}r^{-2}\le3H_M^2/R^2,\qquad
\sum_{S_\lambda,\ r\ne0}|1/r|\le3H_M/R.
$$

The unchanged double source retains its bounds $8/R^2$, $4/R$. Take also $3H_M^2/R^2\le\min(C_0,1/(4y^2))$, $R\ge3H_M/(C_0y)$ and $R>\mu$. Since $H_M\ge5$, both inverse-square tails and the normalized simple tail hold. The raw initial readings are at most $1+3H_My/R$ and less than $2+4y/R$, both strictly below $K$. Finite canonical factorization remains the same physical polynomial, with $a_i=-\sum1/r$ and zero Gaussian coefficient. After stripping, $1/(iy-r)+1/r=iy/[r(iy-r)]$ still gives $|-yf_i'(iy)/f_i(iy)|\le m_i+y^2\sum r^{-2}\le K$. Strict interlacing already supplies origin multiplicities one/two and simple remaining roots; the previous argument supplies actual heat denominators and exact readings. These finitely many starting-centre conditions are independent of $G$ in the compact set, so every original budget holds simultaneously at every larger centre, without separation from the exception or $-3$. The construction allows every fixed positive $t$; the endpoint exclusions below remain confined to their original short-time window.

**The zero-order degeneration at $G=-3$ creates no exception.** The coefficient formulas and $a_{\rm loc}(0)=D(0)=0$ give $\lambda=-2+O(\varepsilon^2)$, so retain the next normalization:

$$
\begin{aligned}
S_\lambda(R+u)/R&\longrightarrow-u^3+(\rho+6t)u,\\
(T_tS_\lambda)(R+u)/R&\longrightarrow u(\rho-u^2).
\end{aligned}
$$

The first limit has three distinct simple real roots $-\sqrt{\rho+6t},0,\sqrt{\rho+6t}$. Fixed disjoint intervals with strict opposite endpoint signs around these roots, continuity and degree count give the actual three nonzero roots as $R+u_j+o(1)$, where $u_j$ runs over those three limiting roots. They are eventually all positive. The second limit is nonzero at $\pm d+iy$, consistently with the all-parameter denominator proof. Thus $G=-3$ is an ordinary quartic; the vanishing zero-order local limit does not imply degree loss.

For other fixed $G\ne-3$, the exact local representation also gives

$$
\begin{aligned}
S_\lambda(R+u)/R^2
&=(1+\varepsilon u)(2+\varepsilon u)P(u)
  +\lambda(1+\varepsilon u)^2Q(u)\\
&=(G+3)(u^2-\sigma-2t)+o(1).
\end{aligned}
$$

Sign intervals around the two simple roots give $r_1,r_2=R+O(1)$. For $G\ne-2,-3$, the exact gauge sum yields $r_3/R\to-1/(G+2)$. At $G=-2$, $L/\varepsilon^2\to2\sigma>0$ and $r_1r_2r_3=-C/L$ give $r_3/R^3\to-1/(2\sigma)$, still quartic. The shared gauge has $G=F_R\to-2$; the same local representation gives two local roots, while $L/\varepsilon^2\to B_{\rm sh}$ gives the extra negative root $r_3/R^3\to-1/B_{\rm sh}$. These refinements agree with the all-real sign and uniform-budget classifications.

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

Resonance also excludes $|\ell a_m|\le\beta<2$ without a bound on $a_s$, including two absolute gauges $o(1/\ell)$. Uncertainty around a nonzero or varying nominal gauge is different. Arbitrarily prescribed common nominal gauges, $C_0=0$, unequal degrees, additional exponential multipliers, arbitrary nonsymmetric spatial banks, adaptive probes and multiple times remain outside this two-probe classification. The fixed three-symmetric-probe exclusion above has its separate degree and same-centre hypotheses. The correctly positioned moving-probe certificate holds; actual $\Xi$ simplicity remains open.
