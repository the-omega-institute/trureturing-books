# Fixed-budget quintic acquisition radii and drift transitions {#sec-appm-quintic-acquisition}

[The preceding exact minimax characterization](appendix-m-remote-noise-boundary.md#sec-appm-local-quadrature-fixed-budget) reduces zero-time classification from one imaginary component to a compact optimization over four reciprocal roots. This page evaluates the small-budget acquisition radius: a second-order enclosure uniform in every positive drift cap, the cubic coefficient at fixed drift ratio, and two different transition scales near the thresholds. The estimates complement one another; away from the thresholds, the original fourth-order remainder is sharper.

Retain the original $y,C_0,\alpha>0$, $K=2+C_0y^2$, and $T=y^2/(8192K^2)$. Physical sources are real-rooted polynomials of exact degree five, with origin order one or two, simple remaining real roots, zero canonical Gaussian coefficient, strict drift $|a|<\alpha$, nonzero-root inverse-square sum at most $C_0$, and both raw and stripped initial readings bounded by $K$; the simple class also retains its Poisson tail cap $1/4$. No exponential is applied before heat. Put $c=C_0y^2$, $d=\alpha y$, and retain $I_u,S_{c,d},\beta(c,d),b_*$ from the preceding page. Zero coordinates and repeated roots enter only the compact extrema: contraction followed by a generic real perturbation sufficiently small for the supplied drift cap approximates them by actual quintics satisfying every strict budget.

The arguments below are complete written proofs, not Lean verification. Every sharp radius assertion concerns zero-time scalar readings only; it asserts neither positive-time sharpness, full complex equality nor actual $\Xi$ simplicity.

## A small-budget enclosure uniform in every positive drift cap {#sec-appm-quintic-small-budget-proof}

The four reciprocal coordinates also reveal how the critical radius changes when the inverse-square budget is small. Suppose $0<c\le1/100$ and allow every $d>0$, however small. Put

$$
S_0=1+\frac{4c}{4+c},\qquad
B_0=\sqrt{\frac{4-3c}{4+5c}},\qquad
B_1=\sqrt{\frac2{S_0+4c^3}-1}.
$$

The original dimensional radius is $y\beta(c,d)$, with the uniform explicit enclosure

$$
B_1\le\beta(c,d)\le B_0,\qquad
1-c+\frac34c^2-6c^3<\beta(c,d)<1-c+\frac34c^2.
$$

Here is the complete estimate. For $P_x(u)=\sum_i g_x(u_i)$, concavity and monotonicity of $h(v)=v/(1+v)$ on $v\ge0$ give

$$
P_0(u)\le4h(c/4)=\frac{4c}{4+c},\qquad
h''(v)=-\frac2{(1+v)^3}<0.
$$

The compact vector $(\sqrt c/2,\sqrt c/2,-\sqrt c/2,-\sqrt c/2)$ attains this bound, has zero drift and tail $4c/(4+c)\le1/4$. Thus $S_{c,d}(b)\ge S_0$ for every $b\ge0$ and every $d>0$. Actual approximants can also have exactly zero drift: take reciprocal vectors $(p,-p,q,-q)$ with distinct positive $p,q$ close to $\sqrt c/2$ and $2p^2+2q^2<c$. No positive lower bound on the supplied drift cap has entered.

For $|x|\le1$ and $|u|\le\sqrt c\le1/10$, the denominator of $g_x$ is at least $1-2|x||u|\ge4/5$. Exact subtraction gives

$$
g_x(u)-g_0(u)
=\frac{u^2(2xu-x^2u^2)}{(1+u^2)((1-xu)^2+u^2)}.
$$

Since $\sum_i|u_i|^3\le c^{3/2}$ and $\sum_i u_i^4\le c^2$, and since the origin pole loses at least $x^2/2$, this implies

$$
\begin{aligned}
P_x(u)-P_0(u)&\le\frac52|x|c^{3/2}+\frac54x^2c^2,\\
I_u(x)&\le S_0+\frac52|x|c^{3/2}-Ax^2
\le S_0+\frac{25}{16A}c^3<S_0+4c^3,\\
A&=\frac12-\frac54c^2\ge\frac{3999}{8000}>\frac{25}{64}.
\end{aligned}
$$

The quadratic increment is strictly negative whenever $|x|\ge6c^{3/2}$, because $6A>5/2$. Since $S_0$ is attained at zero, every global maximum on $[-1,1]$ therefore lies at $|x|<6c^{3/2}\le3/500<b_*$. Consequently $S_{c,d}(b)=S_{c,d}(1)$ for $b\in[b_*,1]$, and

$$
\beta(c,d)=\sqrt{\frac2{S_{c,d}(1)}-1},\qquad
S_0\le S_{c,d}(1)<S_0+4c^3.
$$

This proves the radical enclosure. To obtain the explicit polynomial remainder, set $Q=1-c+3c^2/4$. Multiplication gives

$$
(4+5c)Q^2-(4-3c)
=c^3\left(\frac{13}2-\frac{21}4c+\frac{45}{16}c^2\right)>0.
$$

On the stated range the parenthesis is less than $13/2$, and $B_1,B_0,Q>49/50$. For the smallest radical, use $S_0+4c^3<1011/1000$ and compare $2/(1011/1000)-1$ with $(49/50)^2$; the other two quantities are larger. Rationalization therefore yields

$$
\begin{aligned}
0<Q-B_0&<\frac{13/2}{4\cdot49/25}c^3<c^3,\\
B_0^2-B_1^2&=\frac{8c^3}{S_0(S_0+4c^3)},\\
0<B_0-B_1&<\frac8{49/25}c^3<5c^3.
\end{aligned}
$$

Combining these inequalities proves the asserted strict enclosure. In particular $\beta(c,d)=1-c+3c^2/4+O(c^3)$ uniformly over all positive drift caps. The second-order coefficient uses all four reciprocal roots with balanced signs; it is not supplied by concentrating on one root. These are manual zero-time proofs. The earlier finite heat-error bound can perturb a sufficient noise margin, but cannot transfer the sharp radius, its exact endpoint semantics or its collision witnesses to positive clocks.

The cubic term is the first to distinguish the drift budget. Put $\kappa=d/\sqrt c=\alpha/\sqrt{C_0}>0$, and define

$$
A_\kappa=\begin{cases}
1/16,&0<\kappa<1,\\
1/8,&1\le\kappa<2,\\
5/16,&\kappa\ge2,
\end{cases}
\qquad B_\kappa=\frac34+A_\kappa.
$$

Fix any $0<\eta\le1$. For $0<\kappa\le1-\eta$ or $1\le\kappa\le2-\eta$, require $0<c\le\min\{1/100,\eta^2/128\}$; for $\kappa\ge2$, only $0<c\le1/100$ is needed. Then

$$
\left|\beta(c,\kappa\sqrt c)
-\left(1-c+\frac34c^2-B_\kappa c^3\right)\right|<480c^4.
$$

Thus every fixed $\kappa>0$ has this cubic expansion. At $\kappa=1,2$ the right-hand coefficients apply, respectively $B_\kappa=7/8,17/16$, while $0<\kappa<1$ gives $13/16$. The uniform estimate requires the stated distance from the next excluded threshold; approaching a threshold from below as $c$ varies does not automatically satisfy this remainder bound. This is consistent with the preceding second-order estimate uniform over all $d>0$. Keeping the original $C_0,\alpha$ fixed and sending the probe height $y\to0$ fixes $\kappa$ and gives the dimensional law

$$
y\beta(C_0y^2,\alpha y)
=y-C_0y^3+\frac34C_0^2y^5
-B_{\alpha/\sqrt{C_0}}C_0^3y^7+O(C_0^4y^9),
$$

with absolute error less than $480C_0^4y^9$ under the stated conditions. The two drift thresholds are $\alpha=\sqrt{C_0},2\sqrt{C_0}$.

The proof uses the same compactification without changing the physical sources. Since the tail is at most $c<1/4$, substituting $u=\sqrt c\,v$ gives exactly the feasible domain $V_\kappa=\{v\in\mathbb R^4:\sum v_i^2\le1,\ |\sum v_i|\le\kappa\}$. Write $s=\sum v_i^2$ and $p_j=\sum v_i^j$. The preceding centre localization restricts the required expansion to $|x|\le6c^{3/2}$, where uniformly

$$
\begin{aligned}
I_{\sqrt c v}(x)
&=1+cs-c^2p_4+c^3p_6+2xc^{3/2}p_3-x^2+E,\\
|E|&\le32c^4.
\end{aligned}
$$

To check the remainder, put $D_0=1+u^2$, $\delta=-2xu+x^2u^2$, and use the exact identity

$$
\frac1{D_0+\delta}
=\frac1{D_0}-\frac\delta{D_0^2}
+\frac{\delta^2}{D_0^2(D_0+\delta)}.
$$

The bounds $|\delta|\le3|x||u|$ and $D_0+\delta\ge4/5$ give $|g_x(u)-g_0(u)-2xu^3/D_0^2|\le13x^2u^4$. Also use $|D_0^{-2}-1|\le2u^2$, $g_0(u)=u^2-u^4+u^6-u^8/(1+u^2)$ and an origin-term remainder at most $x^4$. The total error obeys

$$
|E|\le c^4+4|x|c^{5/2}+13x^2c^2+x^4
\le(25+468c+1296c^2)c^4<32c^4.
$$

Complete the square in $x$. Setting $G(v)=p_6+p_3^2$ and $J_c(v)=cs-c^2p_4+c^3G(v)$ gives

$$
\left|S_{c,d}(1)-\left(1+\max_{v\in V_\kappa}J_c(v)\right)\right|
\le32c^4.
$$

For the upper bound, discard the negative square at the actual maximum. For the lower bound, choose $x=c^{3/2}p_3$ at any proxy maximizer; $|p_3|\le1$ puts it in the expansion interval. Neither step requires an unproved exchange of extrema.

Put $q=1-s\ge0$ and $r=\sum_i(v_i^2-s/4)^2\ge0$, so $p_4=s^2/4+r$. The balanced vector $(1/2,1/2,-1/2,-1/2)$ belongs to every $V_\kappa$ and gives $J_c=c-c^2/4+c^3/16$. Since $G\le2$ on the unit ball, a proxy maximizer must satisfy

$$
(1-c/2)cq+c^2r\le2c^3,\qquad
q\le3c^2,\qquad r\le2c.
$$

Choose $\sigma_i=\operatorname{sign}(v_i)$, with either sign at zero, and set $w_i=\sigma_i/2$. Factoring the difference of squares gives $||v_i|-1/2|\le2|v_i^2-1/4|$, and $\sum(v_i^2-1/4)^2=r+q^2/4$, hence

$$
\begin{aligned}
h:=\|v-w\|_2&\le2\sqrt r+q,&
\left|\sum v_i-\sum w_i\right|&\le2h,\\
|G(v)-G(w)|&\le21h\le42\sqrt r+21q,&
G(w)&=\frac1{16}+\frac{(\sum w_i)^2}{16}.
\end{aligned}
$$

Here the mean-value estimate for sixth powers gives $|p_6(v)-p_6(w)|\le12h$, and that for cubes gives $|p_3(v)-p_3(w)|\le6h$. Since $|p_3(v)|\le1$ and $|p_3(w)|\le1/2$, the squared-cube difference is at most $9h$. Thus the constant $21$ holds on the whole unit ball.

Now $|\sum w_i|$ is one of $0,1,2$, corresponding to sign counts $2{:}2,3{:}1,4{:}0$. If $\kappa\le1-\eta$ and an unbalanced pattern occurred, feasibility would force $\eta\le4\sqrt r+2q\le4\sqrt{2c}+6c^2<\eta$, a contradiction: under $c\le\eta^2/128$ the last expression is at most $\eta/2+6\eta^4/16384<\eta$. For $1\le\kappa\le2-\eta$, the same argument excludes the all-equal-sign pattern. For $\kappa\ge2$, Cauchy--Schwarz makes the entire unit ball drift-feasible. The largest allowed $G(w)$ is therefore exactly $A_\kappa$, attained by a feasible equal-magnitude vector.

At a proxy maximizer, substitute the defect identity and complete another square:

$$
\begin{aligned}
J_c(v)&\le c-\frac{c^2}4+A_\kappa c^3
-cq(1-c/2-21c^2)-\frac{c^2q^2}4
-c^2r+42c^3\sqrt r\\
&\le c-\frac{c^2}4+A_\kappa c^3+441c^4.
\end{aligned}
$$

Here $1-c/2-21c^2>0$, and $-c^2r+42c^3\sqrt r\le441c^4$. The matching equal-magnitude vector gives the lower bound without the $441c^4$ term. Writing $S_{\rm ref}=1+c-c^2/4+A_\kappa c^3$ yields $S_{\rm ref}-32c^4\le S_{c,d}(1)\le S_{\rm ref}+473c^4$. The compactification allows repeated roots, while the preceding contraction and generic perturbation approximate these vectors by actual quintics satisfying every original budget, including the strict drift endpoints at $\kappa=1,2$.

Finally put $\phi(S)=\sqrt{2/S-1}$. Both $S_{c,d}(1),S_{\rm ref}\in[1,1.02]$, where $|\phi'(S)|^2=1/[S^3(2-S)]\le1$, so $|\beta-\phi(S_{\rm ref})|\le473c^4$. For $R_c=1-c+3c^2/4-(3/4+A_\kappa)c^3$, direct multiplication cancels the coefficients through degree three in $S_{\rm ref}(1+R_c^2)-2$. The absolute coefficients of degrees four through nine are bounded respectively by $35/16,89/32,581/256,303/128,799/1024,1445/4096$; their weighted sum at $c\le1/100$ is less than $3$. Also $R_c,\phi(S_{\rm ref})>49/50$, so

$$
|\phi(S_{\rm ref})-R_c|
=\frac{|S_{\rm ref}(1+R_c^2)-2|}
{S_{\rm ref}(\phi(S_{\rm ref})+R_c)}<2c^4.
$$

Combining the bounds gives $|\beta-R_c|<475c^4<480c^4$ and completes the cubic comparison. It preserves the exact-quintic endpoint meanings at the critical radius and still evaluates only zero-time scalar acquisition.

## Different transition scales at the two drift thresholds {#sec-appm-quintic-drift-transitions}

The cubic coefficient at fixed drift ratio jumps at two thresholds, while the compact optimization remains continuous for each positive $c$. To distinguish these statements, write $r_+=\max\{r,0\}$ and define

$$
\mathcal A(c,\kappa)=\max\left\{
\frac1{16},\quad \frac18-\frac{(1-\kappa)_+^2}{3c},\quad
\frac5{16}-\frac{(2-\kappa)_+}{c}\right\}.
$$

For every $0<c\le1/100$ and every $\kappa>0$, simultaneously,

$$
\begin{aligned}
\left|S_{c,d}(1)-\left(1+c-\frac{c^2}4+\mathcal A(c,\kappa)c^3\right)\right|
&\le160c^{7/2},\\
\left|\beta(c,d)-\left(1-c+\frac34c^2
-\left(\frac34+\mathcal A(c,\kappa)\right)c^3\right)\right|
&<170c^{7/2},\qquad d=\kappa\sqrt c.
\end{aligned}
$$

This formula covers all positive drift ratios, including arbitrarily rapid approaches to zero; it does not replace the sharper $480c^4$ bound on its preceding domain.

**A common neighbourhood of the three sign patterns.** Retain $J_c,G,q,r,w,h$ and put $H_0=c-c^2/4$, $\zeta=v-w$. At a proxy maximizer, the preceding proof gives $q\le3c^2$, $r\le2c$. Thus $h\le2\sqrt r+q\le3\sqrt c$, and exact expansion gives

$$
\begin{aligned}
w\cdot\zeta&=-\frac{q+h^2}{2},\\
r&=h^2+2\sum_i\sigma_i\zeta_i^3+\sum_i\zeta_i^4-\frac{q^2}4,\\
J_c(v)&=H_0-cq(1-c/2)-\frac{c^2q^2}4-c^2r+c^3G(v).
\end{aligned}
$$

Consequently $|r-h^2|\le2h^3+h^4+q^2/4<63c^{3/2}$, $q+h^2<10c$, and $|G(v)-G(w)|\le21h\le63\sqrt c$. The coefficient in the first error is at most $54+81\sqrt c+(9/4)c^{5/2}<63$. Reflect all coordinates if necessary to arrange $m=\sum w_i\in\{0,1,2\}$; reflection preserves feasibility and the objective, and $G(w)=1/16+m^2/16$. The norm slack $q$ remains explicit; no maximizer is assumed to lie on the unit sphere.

**Threshold one: a nonzero tangent drift derivative.** First suppose $0<\kappa\le1$, and put $\delta=1-\kappa$, $\lambda=\delta/\sqrt c$. The pattern $m=2$ is impossible: $|\sum(v_i-w_i)|\le2h\le3/5$ would force $\sum v_i\ge7/5>\kappa$. For $m=1$, take $t=(1,1,1,1)-w$, so $t\perp w$, $\|t\|_2^2=3$, and

$$
\delta\le-\sum_i\zeta_i
=\frac{q+h^2}2-t\cdot\zeta
\le5c+\sqrt3h.
$$

Such a maximizer therefore satisfies $\lambda\le3\sqrt3+5\sqrt c<6$. Using $(a-b)_+^2\ge a^2-2ab$ also gives

$$
\frac rc\ge\frac{\lambda^2}3
-\left(63+\frac{10\lambda}3\right)\sqrt c.
$$

Insert this into the defect identity and discard the nonpositive $q$ terms. The $m=1$ branch is at most $H_0+c^3(1/8-\lambda^2/3)+146c^{7/2}$; the $m=0$ branch is at most $H_0+c^3/16+63c^{7/2}$. The third entry of $\mathcal A$ is less than $1/16$ here.

The balanced lower entry already has an exact witness. The other entry needs a construction only when $\lambda^2\le3/16$, hence $\lambda<1/2$, $\delta\le1/20$. Take

$$
w=\frac{(1,1,1,-1)}2,\qquad t=(1,1,1,1)-w,\qquad
N=(1+\delta^2/3)^{-1/2},\qquad
v=N(w-\delta t/3).
$$

Then $\|v\|_2=1$, $0<\sum v_i=N(1-\delta)\le\kappa$, so the vector is feasible. Also $h^2=2(1-N)\le\delta^2/3$, $r\le\delta^2/3+3\delta^3$, and $G(v)\ge1/8-13\delta$. Therefore

$$
\begin{aligned}
J_c(v)&\ge H_0+c^3(1/8-\lambda^2/3)
-(3\lambda^3+13\lambda)c^{7/2}\\
&>H_0+c^3(1/8-\lambda^2/3)-7c^{7/2}.
\end{aligned}
$$

Adding the preceding $32c^4$ error between the proxy and actual $S$ gives upper error at most $149.2c^{7/2}$ and lower error at most $10.2c^{7/2}$, both less than $160c^{7/2}$. The construction also covers $\lambda=0$ and the asymptotic tie.

**Threshold two: the first tangent derivative vanishes.** Suppose $1\le\kappa\le2$, and put $\delta=2-\kappa$, $\lambda=\delta/c$. The $m=0,1$ branches share the upper bound $H_0+c^3/8+63c^{7/2}$. For $m=2$, $w=(1,1,1,1)/2$, and the exact norm identity gives

$$
\sum v_i=2-(q+h^2)\le2-\delta,\qquad
h^2\ge\delta-q,\qquad
r\ge\delta-q-63c^{3/2}.
$$

Insert this into the defect identity, use $q\le3c^2$ and $G(v)\le5/16+63\sqrt c$, and add $32c^4$. The actual $S$ has upper error at most $126c^{7/2}+35c^4\le129.5c^{7/2}$ above $1+H_0+c^3\max\{1/8,5/16-\lambda\}$.

A feasible $m=1$ equal-magnitude vector gives the $1/8$ entry exactly. The other witness is needed only when $\lambda\le3/16$, so $\delta\le3/1600$. Put

$$
\begin{aligned}
w&=\frac{(1,1,1,1)}2,& e&=\frac{(1,1,-1,-1)}2,\\
a&=1-\delta/2,& b&=\sqrt{\delta-\delta^2/4},&v&=aw+be.
\end{aligned}
$$

Since $a^2+b^2=1$, $a>b\ge0$, the vector lies on the unit sphere with positive coordinates and $\sum v_i=2a=\kappa$. Direct computation gives $r=a^2b^2\le\delta$. Jensen applied to $v_i^2$ gives $p_6\ge1/16$, $p_3\ge1/2$, hence $G\ge5/16$. Thus $J_c(v)\ge H_0+c^3(5/16-\lambda)$, and the actual $S$ has lower error only $32c^4$.

For $\kappa\ge2$, the entire unit ball is feasible and the all-positive equal-magnitude vector gives $H_0+5c^3/16$ exactly. The common neighbourhood estimate bounds every maximizing sign pattern by this quantity plus $63c^{7/2}$; adding $32c^4$ still costs less than $160c^{7/2}$. The three intervals prove the first uniform bound for every $\kappa>0$.

**Returning to the exact radius and the transition limits.** Set $A=\mathcal A(c,\kappa)\in[1/16,5/16]$, $S_{\rm ref}=1+c-c^2/4+Ac^3$, and $R_c=1-c+3c^2/4-(3/4+A)c^3$. Both $S,S_{\rm ref}\in[1,1.02]$, so the preceding Lipschitz bound for $\phi$ transfers the same $160c^{7/2}$ error to the radius. Check that the algebraic remainder also holds for continuous $A$: writing $B=3/4+A$, the coefficients of degrees four through nine in $S_{\rm ref}(1+R_c^2)-2$ are

$$
\begin{gathered}
-(25/16+2A),\quad 27/16+7A/2,\quad -(69/64+7A/2+A^2),\\
B^2+(3/8+2A)B+9A/16,\quad
-(B^2/4+3AB/2),\quad AB^2.
\end{gathered}
$$

Their absolute values increase with $A\ge0$, so the preceding six coefficient bounds hold throughout the interval. The same rationalization gives $|\phi(S_{\rm ref})-R_c|<2c^4$, and total error less than $160.2c^{7/2}<170c^{7/2}$.

For fixed $\lambda\ge0$ and $c\downarrow0$,

$$
\begin{aligned}
\kappa=1-\lambda\sqrt c:
&\quad\mathcal A(c,\kappa)=\max\{1/16,1/8-\lambda^2/3\},\\
\kappa=2-\lambda c:
&\quad\mathcal A(c,\kappa)=\max\{1/8,5/16-\lambda\}
\end{aligned}
$$

hold exactly for sufficiently small $c$, uniformly over bounded $\lambda$ intervals. Dividing the remainder by $c^3$ leaves at most $170\sqrt c\to0$. The two limiting cubic-coefficient competitions occur at $\lambda_1=\sqrt3/4$, $\lambda_2=3/16$. These are crossings of the leading asymptotic coefficient; they neither locate an exact finite-$c$ switch nor select an optimizing sign pattern at a tie.

The geometric distinction is that the $m=1$ drift has a tangent gradient of squared norm $3$, so deficit $\delta$ has least quartic-defect cost $\delta^2/3$. At $m=2$ the first tangent derivative vanishes: the deficit is $q+h^2$, with leading cost $\delta$. Balancing $c^2$ times these costs against a $c^3$ sign-pattern gain gives $\delta\asymp\sqrt c$ and $\delta\asymp c$, respectively.

In dimensional form the layers are $\alpha=\sqrt{C_0}-\lambda C_0y$ and $\alpha=2\sqrt{C_0}-\lambda C_0^{3/2}y^2$. These describe families of supplied budgets; each experiment retains its own fixed original budgets. The radius remainder is less than $170C_0^{7/2}y^8$. Keeping $C_0,\alpha$ fixed as $y\to0$ fixes $\kappa$, recovering the preceding fixed-ratio expansion without traversing a transition layer.

Every saturated compact witness still returns, by contraction and a generic perturbation depending on the supplied positive drift cap, to physical exact quintics with simple nonzero roots. The original endpoint trichotomy remains: positive uniform noise margin for $b<\beta$, noiseless threshold classification but no positive uniform margin at $b=\beta$, and actual scalar collisions for $b>\beta$. The uniform transition formula asserts neither full complex equality nor positive-clock sharp radii, actual $\Xi$ simplicity, or general Hecke, Dedekind, or Artin GRH.
