# Fixed-budget quintic acquisition radii and drift transitions {#sec-appm-quintic-acquisition}

[The preceding exact minimax characterization](appendix-m-remote-noise-boundary.md#sec-appm-local-quadrature-fixed-budget) reduces zero-time classification from one imaginary component to a compact optimization over four reciprocal roots. This page evaluates the small-budget acquisition radius: a second-order enclosure uniform in every positive drift cap, the cubic coefficient at fixed drift ratio, the distinct threshold scales with next-order competition near their crossovers, and a direct determination of each layer's unique exact switch and radius plateau. The first plateau comes from a fixed balanced vector; the second comes from a free optimizing vector that moves with the budget. The estimates complement one another; the original explicit remainders remain available for quantitative certificates.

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

### Next-order competition near the crossovers {#sec-appm-quintic-refined-crossovers}

When the leading coefficients tie, asymmetry in the tangent direction begins to affect the guaranteed acquisition radius. Abbreviate $S(c,\kappa)=S_{c,\kappa\sqrt c}(1)$ and define

$$
\mathcal B_1(\lambda)=-\frac{\lambda^3}{9}-\frac{3\lambda}{8},\qquad
\mathcal B_2(\lambda)=\frac{2\lambda^{3/2}}{\sqrt3}.
$$

For every compact interval $I=[\lambda_-,\lambda_+]\subset(0,\infty)$ there exist $c_I,C_I>0$ such that all $\lambda\in I$ and $0<c<c_I$ satisfy, simultaneously,

$$
\begin{aligned}
S(c,1-\lambda\sqrt c)
&=1+H_0+c^3\max\left\{\frac1{16},
\frac18-\frac{\lambda^2}3+\sqrt c\,\mathcal B_1(\lambda)\right\}+R_1,\\
S(c,2-\lambda c)
&=1+H_0+c^3\max\left\{\frac18,
\frac5{16}-\lambda+\sqrt c\,\mathcal B_2(\lambda)\right\}+R_2,\\
|R_1|,|R_2|&\le C_Ic^4.
\end{aligned}
$$

Decrease $c_I$ if necessary so both drift ratios are positive. These constants are uniform but unevaluated; this result replaces neither the explicit $170c^{7/2}$ radius bound nor the sharper $480c^4$ bound on its original domain.

**First prove that the proxy maximum exhausts the norm budget.** On the unit ball put $a_2=(v_i^2)_{i=1}^4$. Direct differentiation gives

$$
\begin{aligned}
\nabla^2J_c(v)
&=2c\,\mathrm{Id}-12c^2\operatorname{diag}(v_i^2)\\
&\quad+c^3\left[30\operatorname{diag}(v_i^4)
+18a_2a_2^{\mathsf T}+12p_3\operatorname{diag}(v_i)\right]\\
&\ge(2c-12c^2-12c^3)\,\mathrm{Id}>0.
\end{aligned}
$$

Here $|v_i|\le1$, $|p_3|\le1$, and the first two bracketed terms are positive semidefinite. If a maximizer had $s<1$, choose a nonzero zero-sum direction $e$. A sufficiently short chord $v\pm te$ remains inside the unit ball and preserves the drift sum exactly, so both endpoints are feasible. Strict convexity makes the midpoint value smaller than the average of the endpoint values, a contradiction. Thus every global proxy maximizer has $s=1$. This step proves a statement about $J_c$ alone; the present asymptotic comparison uses the proved $32c^4$ error to reach the actual rational reading. Norm saturation for the actual maximizer is proved directly below.

Consequently $q=0$, $r=p_4-1/4\le2c$, and $\|v-w\|_2\le2\sqrt{2c}$. As $c\to0$, every global proxy maximizer therefore lies in an arbitrarily small fixed neighbourhood of an equal-magnitude sign vertex. Reflection and permutation reduce all cases to $m=\sum w_i=0,1,2$, covering every sign pattern.

**Sphere charts and common remainder bounds.** Near each vertex use tangent coordinates

$$
\begin{aligned}
v(z)&=\sqrt{1-\|z\|_2^2}\,w+z,&z\cdot w&=0,\\
F_c(z)&=-p_4(v(z))+cG(v(z)),&J_c(v(z))&=c+c^2F_c(z),\\
g_m(z)&=\sum_i v_i(z)=m\sqrt{1-\|z\|_2^2}+t_m\cdot z,
&t_m&=(1,1,1,1)-mw.
\end{aligned}
$$

On a fixed small tangent ball, Taylor expansion gives

$$
\begin{aligned}
p_4(v(z))&=\frac14+\|z\|_2^2
+2\sum_i\operatorname{sign}(w_i)z_i^3+O(\|z\|_2^4),\\
G(w)&=\frac1{16}+\frac{m^2}{16},&
\nabla_zG(0)&=\frac{3m}{8}t_m,\\
\nabla_z^2F_0(0)&=-2\,\mathrm{Id}.
\end{aligned}
$$

These functions are analytic in the charts. The finite vertex set, continuity of derivatives, and compactness of smaller closed balls give a common chart radius and sufficiently small $c$ for which $\nabla^2F_c\le-\mathrm{Id}$ and all Taylor remainders below are uniformly bounded. Thus the required local nondegeneracy follows from direct calculation.

For $m=0$, $\nabla F_c(0)=0$ exactly. In both drift families, the constraint is inactive throughout this chart for sufficiently small $c$, so strict concavity gives the exact local maximum $H_0+c^3/16$. In the family near threshold two, the $m=1$ chart is also unconstrained. Its maximum satisfies $\nabla F_c(z)=0$; since $\nabla F_c(0)=O(c)$ and the Hessian has the negative bound above, $\|z\|_2=O(c)$. This branch therefore has maximum $H_0+c^3/8+O(c^4)$, while the vertex itself gives the lower bound without error. The $m=0$ branch is lower by a fixed $c^3/16$ and cannot enter this maximum competition.

**An exact constrained maximizer in the first layer.** Put $\delta=\lambda\sqrt c$ and $\kappa=1-\delta$. Global neighbourhood localization excludes $m=2$. For $w=(1,1,1,-1)/2$ take

$$
\begin{aligned}
D&=\sqrt{\frac{4-\kappa^2}{3}},&
A&=\frac{\kappa+D}{4},&B&=\frac{3D-\kappa}{4},\\
v_\delta&=(A,A,A,-B),&3A^2+B^2&=1,&3A-B&=\kappa.
\end{aligned}
$$

For sufficiently small $c$, $A,B>0$ and its chart coordinate satisfies $z_\delta=-(\delta/3)t_1+O(\delta^2)$. Symmetry alone does not prove maximality: the multiplier sign and a sufficient condition must also be checked. Permuting the first three coordinates fixes this point and both chart functions; the common fixed subspace in the tangent space is the line spanned by $t_1$. Thus the gradients are collinear, and $\nabla g_1\ne0$, giving a multiplier

$$
\nabla F_c(z_\delta)=\tau\nabla g_1(z_\delta),\qquad
\tau=\frac{2\delta}{3}+O(\delta^2+c)>0.
$$

The last inequality holds uniformly because $\lambda$ lies in a positive compact interval. The expansion follows from $\nabla F_0(z)=-2z+O(\|z\|_2^2)$, $\nabla F_c-\nabla F_0=O(c)$, and $\nabla g_1=t_1+O(\|z\|_2)$. The Lagrangian $F_c-\tau g_1$ has zero gradient there. Since $\nabla^2g_1$ is bounded and $\tau\to0$, its Hessian remains uniformly negative definite on the common chart ball. Taylor's integral remainder along segments in that ball gives a fixed $\eta_0>0$ such that

$$
F_c(z)\le F_c(z_\delta)+\tau(g_1(z)-\kappa)
-\eta_0\|z-z_\delta\|_2^2.
$$

Every feasible point has $g_1(z)\le\kappa$, so $v_\delta$ is the unique maximizer in this chart. The containing chart ball is convex; the constrained feasible set need not be.

Expanding the exact vector gives

$$
\begin{aligned}
A&=\frac12-\frac\delta6-\frac{\delta^2}{18}
+\frac{\delta^3}{54}+O(\delta^4),\\
B&=\frac12+\frac\delta2-\frac{\delta^2}{6}
+\frac{\delta^3}{18}+O(\delta^4),\\
p_4(v_\delta)&=\frac14+\frac{\delta^2}{3}
+\frac{\delta^3}{9}+O(\delta^4),\\
G(v_\delta)&=\frac18-\frac{3\delta}{8}+O(\delta^2).
\end{aligned}
$$

Substitution into $J_c$ gives $H_0+c^3(1/8-\lambda^2/3)+c^{7/2}\mathcal B_1(\lambda)+O_I(c^4)$. Take the maximum with the exact balanced branch, then add the proved $32c^4$ actual-reading error to obtain the first comparison. The analytic remainders are uniform for $\lambda\in I$.

**A sharp cubic moment selects the second-layer direction.** Put $\delta=\lambda c$ and $\kappa=2-\delta$. Only the $m=1$ branch and the all-positive $m=2$ chart remain in competition. For $w=(1,1,1,1)/2$ we have $t_2=0$, so the drift condition is equivalent to

$$
g_2(z)=2\sqrt{1-\|z\|_2^2}\le2-\delta,
\qquad \|z\|_2\ge\rho:=\sqrt{\delta-\delta^2/4}.
$$

Also $\nabla F_c(0)=0$. The negative Hessian bound gives, for every unit tangent vector $e$ and positive chart radius $r_0$,

$$
\frac{d}{dr_0}F_c(r_0e)
=\int_0^{r_0}e^{\mathsf T}\nabla^2F_c(te)e\,dt<0.
$$

Thus a chart maximizer must have $\|z\|_2=\rho$: an active drift constraint is a conclusion. Set $a=1-\delta/2$ and write $v=aw+\rho e$, with $\sum e_i=0$ and $\|e\|_2=1$. Exact expansion and the vanishing first tangent derivative of $G$ give

$$
\begin{aligned}
p_4(v)-\frac14
&=\rho^2+2a\rho^3p_3(e)
+\rho^4\left(p_4(e)-\frac54\right),\\
G(v)&=\frac5{16}+O(\delta),\\
J_c(v)&=H_0+c^3(5/16-\lambda)
-2c^{7/2}\lambda^{3/2}p_3(e)+O_I(c^4).
\end{aligned}
$$

The remainder is uniform over the whole unit tangent sphere. The sharp cubic-moment bound has a direct proof: every such $e$ has a unique representation

$$
e=\frac{(x+y+z,\ x-y-z,\ -x+y-z,\ -x-y+z)}2,
\qquad x^2+y^2+z^2=1,\qquad p_3(e)=3xyz.
$$

AM--GM applied to $x^2,y^2,z^2$ gives $|p_3(e)|\le1/\sqrt3$, and

$$
e_* =\frac{(-3,1,1,1)}{\sqrt{12}},\qquad
p_3(e_*)=-\frac1{\sqrt3}
$$

attains the lower endpoint. This gives matching upper and lower bounds over every direction, with correction $\mathcal B_2(\lambda)$. The symmetric direction $(1,1,-1,-1)/2$ used for the earlier coarse bound has zero cubic moment and misses this positive correction. For sufficiently small $c$, the coordinates of $aw+\rho e_*$ remain positive. This is a compact witness; physical approximants still follow from strict-budget density. Taking the maximum with the $m=1$ value and adding the $32c^4$ actual-reading error proves the second comparison.

**Finer crossover windows and the exact radius.** For every finite $M\ge0$, allow $|\mu|\le M$ and define

$$
\begin{aligned}
\kappa_1(c,\mu)&=1-\frac{\sqrt3}{4}\sqrt c-\mu c,&
\mathcal P_1(\mu)&=\max\left\{0,-\frac{\sqrt3}{6}
\left(\mu+\frac{19}{32}\right)\right\},\\
\kappa_2(c,\mu)&=2-\frac3{16}c-\mu c^{3/2},&
\mathcal P_2(\mu)&=\max\left\{0,\frac3{32}-\mu\right\}.
\end{aligned}
$$

As $c\downarrow0$, uniformly,

$$
\begin{aligned}
S(c,\kappa_1)&=1+H_0+\frac{c^3}{16}
+c^{7/2}\mathcal P_1(\mu)+O_M(c^4),\\
S(c,\kappa_2)&=1+H_0+\frac{c^3}{8}
+c^{7/2}\mathcal P_2(\mu)+O_M(c^4),\\
\beta(c,\kappa_1\sqrt c)&=1-c+\frac34c^2-\frac{13}{16}c^3
-c^{7/2}\mathcal P_1(\mu)+O_M(c^4),\\
\beta(c,\kappa_2\sqrt c)&=1-c+\frac34c^2-\frac78c^3
-c^{7/2}\mathcal P_2(\mu)+O_M(c^4).
\end{aligned}
$$

Here $O_M(c^4)$ means that a finite constant and positive cutoff depending only on $M$ bound the absolute error by that constant times $c^4$ throughout the supplied interval, including bounded $c$-dependent $\mu$. For the first two formulas, substitute $\lambda=\sqrt3/4+\mu\sqrt c$ and $\lambda=3/16+\mu\sqrt c$ into the outer-layer formulas. Direct calculation gives

$$
-\frac{2(\sqrt3/4)}3\mu+\mathcal B_1(\sqrt3/4)
=-\frac{\sqrt3}{6}\left(\mu+\frac{19}{32}\right),
\qquad \mathcal B_2(3/16)=\frac3{32}.
$$

Taylor expansion leaves coefficient error $O_M(c)$. The maximum function is $1$-Lipschitz in the joint supremum norm of its two inputs, so taking the maximum preserves an $O_M(c^4)$ value error, including at a tie. Finally, $\phi(S)=\sqrt{2/S-1}$ is analytic near $1$ and $\phi'(1)=-1$. For $A_0$ equal to $1/16$ or $1/8$,

$$
\begin{aligned}
S&=1+c-c^2/4+A_0c^3+Pc^{7/2}+O_M(c^4)\\
\Longrightarrow\quad
\phi(S)&=1-c+3c^2/4-(3/4+A_0)c^3-Pc^{7/2}+O_M(c^4).
\end{aligned}
$$

This proves the two radius formulas, with no additional unknown factor in the new fractional-order term.

The refined asymptotic branches therefore tie at $\mu=-19/32$ and $\mu=3/32$. The corresponding asymptotic ties in the outer parameter are $\lambda=\sqrt3/4-(19/32)\sqrt c$ and $\lambda=3/16+(3/32)\sqrt c$. These expansions alone compare only the computed orders: they locate neither a unique exact finite-$c$ switch nor the optimizing sources for the actual rational reading at a tie. An $O(c^4)$ value remainder cannot resolve the next $O(c)$ displacement in the outer parameter. At a fixed positive $\mu$-distance from a tie, the sign of the refined branch difference is determined for sufficiently small $c$; at the tie, the maximum formulas remain valid.

### The unique exact first-layer switch and radius plateau {#sec-appm-quintic-exact-first-switch}

For the first layer, a direct analysis of the actual reading resolves the uncertainty left by the asymptotic tie. First prove the exact classification in this window, then address the second layer's free optimizing branch. Fix

$$
\varepsilon=\sqrt c,\qquad \lambda_0=\frac{\sqrt3}{4},\qquad
I_1=[\lambda_0/2,3\lambda_0/2],\qquad
\kappa=1-\lambda\sqrt c,\quad\lambda\in I_1.
$$

For every sufficiently small $c>0$, there is a unique exact switch $\lambda_*(\varepsilon)$ in $I_1$. It is real analytic near zero and satisfies

$$
\begin{aligned}
\lambda_*(\varepsilon)&=\frac{\sqrt3}{4}
-\frac{19}{32}\varepsilon+O(\varepsilon^2),\\
\kappa_*(c)&=1-\frac{\sqrt3}{4}\sqrt c
+\frac{19}{32}c+O(c^{3/2}).
\end{aligned}
$$

Write $w_0=(1,1,-1,-1)/2$ and retain the first layer's exact vector $v_\delta=(A,A,A,-B)$, with $\delta=1-\kappa$. Let $E_1(c,\kappa)$ be its actual reading at the unique localized maximizing position constructed below, and put $E_0(c)=S_0=1+4c/(4+c)$. Then exactly

$$
S(c,\kappa)=\max\{E_0(c),E_1(c,\kappa)\}.
$$

For $\lambda<\lambda_*$, $E_1>E_0$, and all compact optimizing vectors are permutations and common sign reflections of $v_\delta$. For $\lambda>\lambda_*$, $E_0>E_1$, and all optimizers are permutations of $w_0$. At equality, exactly these two families optimize. Each optimizing vector has a unique maximizing position: zero for the balanced vector, and reversed by common reflection for the other family. No claim is needed that the losing branch's localized maximum is its fixed vector's global spatial maximum. The exact radius satisfies

$$
\begin{aligned}
\beta(c,\kappa\sqrt c)&=\sqrt{\frac{4-3c}{4+5c}}
&& (\lambda\ge\lambda_*),\\
\beta(c,\kappa\sqrt c)&<\sqrt{\frac{4-3c}{4+5c}}
&& (\lambda<\lambda_*).
\end{aligned}
$$

The small-budget cutoff and remainder constants here are proved to exist but are not numerically evaluated. The earlier explicit $170c^{7/2}$ and $480c^4$ bounds remain available on their respective domains.

**The actual objective also exhausts the norm budget.** The preceding complete-square bound already places every joint global source-position maximizer at $|x|<6c^{3/2}$. It is not a statement about every fixed vector's spatial extrema. Set $x=c^{3/2}\xi$ and write the actual rational objective as

$$
\begin{aligned}
R(c,\xi,v)&=\frac1{1+c^3\xi^2}
+\sum_i\frac{cv_i^2}{1+cv_i^2-2c^2\xi v_i+c^4\xi^2v_i^2},\\
I_{\sqrt c v}(x)&=R(c,\xi,v),\qquad
\|v\|_2\le1,\quad |\xi|\le6.
\end{aligned}
$$

All denominators equal one at $c=0$, so $R$ is analytic near this compact set. The physical source denominators are also directly positive. For one coordinate term put $a_0=-2c^2\xi$, $b_0=c+c^4\xi^2$. Then

$$
\frac{d^2}{dv_i^2}\frac{cv_i^2}{1+a_0v_i+b_0v_i^2}
=\frac{2c(1-3b_0v_i^2-a_0b_0v_i^3)}
{(1+a_0v_i+b_0v_i^2)^3}.
$$

For $0<c\le1/100$, $|a_0|\le1/500$, $0\le b_0\le11/1000$, the denominator base is at least $499/500$, and the numerator factor is at least $1-33/1000-11/500000>24/25$. Thus the diagonal Hessian in $v$ is positive definite, with uniform expansion $\nabla_v^2R=2c\,\mathrm{Id}+O(c^2)$. If a joint maximizer had $\|v\|_2<1$, keep its $\xi$ fixed and take a sufficiently short two-sided chord along a nonzero zero-sum direction. Both norm and drift constraints remain feasible, while strict convexity contradicts maximality. Hence every actual joint maximizer also has $\|v\|_2=1$.

**Unique analytic elimination of the position.** The function $H=\partial_\xi R/(2c^3)$ has a removable analytic extension, with exact formula

$$
\begin{aligned}
H(c,\xi,v)&=-\frac{\xi}{(1+c^3\xi^2)^2}
+\sum_i\frac{v_i^3(1-c^2\xi v_i)}
{(1+cv_i^2-2c^2\xi v_i+c^4\xi^2v_i^2)^2},\\
H(0,\xi,v)&=p_3(v)-\xi,\qquad \partial_\xi H(0,\xi,v)=-1.
\end{aligned}
$$

Since $|p_3|\le1$ on the unit ball, compactness and uniform continuity give $H_\xi<-1/2$ and $H$ of opposite signs at $\xi=-6,6$, positive at the former and negative at the latter, for sufficiently small $|c|$. The intermediate value theorem and strict decrease give a unique root $\xi(c,v)$. The analytic implicit function theorem makes it analytic on a neighbourhood of $\{0\}$ times the unit ball; uniqueness joins the local solutions. It is permutation invariant, odd under common reflection, and satisfies $\xi(c,v)=p_3(v)+O(c)$ uniformly. Since $R_{\xi\xi}=2c^3H_\xi<0$, this root is the unique maximizing position in the localized interval. Every joint maximizer must use it.

Define $E(c,v)=R(c,\xi(c,v),v)$. Analytic division and substitution give

$$
\begin{aligned}
R&=1+cp_2-c^2p_4+c^3(p_6+2\xi p_3-\xi^2)+O(c^4),\\
E&=1+cp_2-c^2p_4+c^3G(v)+O(c^4).
\end{aligned}
$$

The remainders are uniform also for every fixed finite number of derivatives, because the denominators remain nonzero on a slightly larger compact neighbourhood. On the sphere compare a joint maximum with $E(c,w_0)=E_0$. Boundedness of $G$ gives $p_4-1/4=O(c)$. The identities and bound

$$
p_4-\frac14=\sum_i(v_i^2-1/4)^2,\qquad
\|v-w\|_2\le2\sqrt{p_4-1/4},\quad
w_i=\operatorname{sign}(v_i)/2
$$

therefore cover every actual maximizer by arbitrarily small common neighbourhoods of the equal-magnitude vertices. All coordinates are nonzero for sufficiently small $c$. Since $\kappa\to1$ uniformly over $\lambda\in I_1$, the all-equal-sign vertices are excluded, leaving only the balanced and $3{:}1$, $1{:}3$ patterns. Thus global chart coverage holds for the actual objective.

**Exact local branches and a sufficient maximum condition.** In these sphere charts define the new actual reduced function

$$
\widetilde F_c(z)=\frac{E(c,v(z))-1-c}{c^2}
=-p_4(v(z))+cG(v(z))+O(c^2).
$$

Its singularity at $c=0$ is removable, it is jointly analytic, and $\nabla_z^2\widetilde F_0(0)=-2\,\mathrm{Id}$. Choose common small convex chart balls and a small-budget range so that $\nabla^2\widetilde F_c\le-\mathrm{Id}$ throughout. At $w_0$, $H(c,0,w_0)=0$ exactly, because the positive and negative cubic terms have equal denominators. The $i$th entry of $R_v$ there is $2cv_i/(1+cv_i^2)^2$, parallel to $w_0$. Since $R_\xi=0$, the envelope identity gives $E_v=R_v$. The balanced chart's tangent gradient therefore vanishes exactly. Its drift constraint is inactive, so strict concavity gives the unique local maximizer $w_0$, with value $E_0$.

In a positive-sum $3{:}1$ chart retain $w=(1,1,1,-1)/2$, $t=(1,1,1,1)-w$, and put $g(z)=\sum_i v_i(z)=\sqrt{1-\|z\|_2^2}+t\cdot z$. The preceding exact $v_\delta$ satisfies $g(z_\delta)=\kappa$. The fixed tangent subspace of the first-three-coordinate permutation group is still the line through $t$. Thus for the actual function too,

$$
\begin{aligned}
\nabla\widetilde F_c(z_\delta)&=\tau(c,\delta)\nabla g(z_\delta),\\
\tau(c,\delta)&=2\delta/3+O(\delta^2+c)>0.
\end{aligned}
$$

This follows from $z_\delta=-(\delta/3)t+O(\delta^2)$, $\nabla\widetilde F_c(z)=-2z+O(\|z\|_2^2+c)$, and $\nabla g=t+O(\|z\|_2)$. The positive lower endpoint of $I_1$ makes multiplier positivity uniform. Since $\tau\to0$, the Lagrangian $\widetilde F_c-\tau g$ still has a uniformly negative Hessian throughout the common chart ball. Taylor's integral formula along segments therefore gives a fixed $\eta_1>0$ such that

$$
\widetilde F_c(z)\le\widetilde F_c(z_\delta)
+\tau(g(z)-\kappa)-\eta_1\|z-z_\delta\|_2^2.
$$

Every feasible point has $g(z)\le\kappa$; the other drift inequality is inactive in this chart. Hence $v_\delta$ is the unique constrained chart maximum of the actual reduced objective, without assuming the feasible set convex. Permutation and reflection handle the remaining charts. Actual global coverage and the strict bound below $E_0$ outside the localized position interval then prove the exact two-branch formula and the full classification of optimizing vectors and positions.

**Exact monotonicity turns the asymptotic tie into a unique switch.** Differentiate along the $v_\delta$ branch with respect to $\kappa$. The identity $g(z_\kappa)=\kappa$ and the actual multiplier identity give the error-free envelope derivative

$$
\partial_\kappa E_1(c,\kappa)=c^2\tau(c,1-\kappa)>0.
$$

Thus for each sufficiently small $c>0$, $E_1-E_0$ is strictly decreasing in $\lambda$ throughout $I_1$. Set $c=\varepsilon^2$, $\delta=\varepsilon\lambda$, and use the preceding expansions of $p_4(v_\delta)$ and $G(v_\delta)$ to obtain

$$
\begin{aligned}
Q(\varepsilon,\lambda)
&=\frac{E_1(\varepsilon^2,1-\varepsilon\lambda)-E_0(\varepsilon^2)}
{\varepsilon^6}\\
&=\frac1{16}-\frac{\lambda^2}{3}
+\varepsilon\left(-\frac{\lambda^3}{9}-\frac{3\lambda}{8}\right)
+O(\varepsilon^2).
\end{aligned}
$$

The numerator is jointly analytic, and all its coefficients below degree six in $\varepsilon$ vanish identically in $\lambda$. The quotient therefore has a jointly analytic extension at zero, with uniform remainder and derivative bounds on $I_1$. At the two endpoints $Q(0,\lambda)$ has opposite signs; its unique zero is $\lambda_0$, with $Q_\lambda(0,\lambda_0)=-\sqrt3/6\ne0$. The analytic implicit function theorem supplies a local analytic root. Endpoint signs and exact strict monotonicity make it the only root in the whole window. For positive $\varepsilon$ the exact identity is also $Q_\lambda=-\tau/\varepsilon<0$. Differentiating at zero gives

$$
\lambda_*'(0)=
\frac{-\lambda_0^3/9-3\lambda_0/8}{2\lambda_0/3}
=-\frac{19}{32}.
$$

This proves the switch expansion and exact branch selection. The formula $\beta=\sqrt{2/S-1}$ gives the balanced plateau. The radius is continuous at the switch but has an exact corner: its derivative in $\lambda$ on the unbalanced side is $\varepsilon c^2\tau/(S^2\beta)>0$, and on the balanced side it is zero. At the switch the former is $(\sqrt3/6)c^3+O(c^{7/2})$. The radius is not asserted analytic across the switch.

The optimizing vectors have repeated coordinates and cannot themselves be physical quintics with simple remaining roots. First contract them to obtain norm and strict-drift slack, then take a smaller generic real perturbation making all four coordinates nonzero and distinct. The source $z\prod_i(1-\sqrt c\,v_i z/y)$ is then a physical exact quintic. Its tail remains at most $c<1/4$, its raw initial reading at most $1+2\sqrt c\le2+c=K$, and its stripped reading at most $1+c<K$. Density therefore transfers the compact maximum to the physical supremum without asserting physical attainment. The double-class infimum and its nonattainment are unchanged. This exact first-switch determination respects the critical-radius endpoint trichotomy; the second layer requires the separate local optimization below.

### The unique exact second-layer switch and moving-optimizer plateau {#sec-appm-quintic-exact-second-switch}

In the second layer, the $3{:}1$ branch has an inactive drift constraint, and its optimizing vector no longer stays at the equal-magnitude vertex. This moving branch must be calculated before determining the next coefficient of the exact switch. Retain $\varepsilon=\sqrt c$ and now fix

$$
I_2=[3/32,9/32],\qquad \kappa=2-\lambda c,\quad\lambda\in I_2.
$$

For every sufficiently small $c>0$, there is a unique exact switch $\lambda_2(\varepsilon)$ in $I_2$, real analytic near zero, with

$$
\begin{aligned}
\lambda_2(\varepsilon)&=\frac3{16}+\frac3{32}\varepsilon
+\frac{93}{1024}\varepsilon^2+O(\varepsilon^3),\\
\kappa_2(c)&=2-\frac3{16}c-\frac3{32}c^{3/2}
-\frac{93}{1024}c^2+O(c^{5/2}).
\end{aligned}
$$

Retain the actual position-reduced reading $E(c,v)$. There is a unique free maximizing vector $v_f(c)$ near $w_1=(1,1,1,-1)/2$; it is real analytic in $c$, has norm one and equal first three coordinates, and satisfies $v_f(0)=w_1$. Put

$$
\begin{aligned}
E_f(c)&=E(c,v_f(c)),&w_2&=(1,1,1,1)/2,\\
a&=\kappa/2,&\rho&=\sqrt{1-\kappa^2/4},\\
v_+(\kappa)&=aw_2+\rho e_*,&E_+(c,\kappa)&=E(c,v_+(\kappa)).
\end{aligned}
$$

Here $e_*=(-3,1,1,1)/\sqrt{12}$. Throughout this second window, exactly

$$
S(c,\kappa)=\max\{E_f(c),E_+(c,\kappa)\}.
$$

For $\lambda<\lambda_2$, all compact optimizing vectors are permutations and common reflections of $v_+(\kappa)$; for $\lambda>\lambda_2$, they are permutations and common reflections of $v_f(c)$; at equality, exactly these two families optimize. Each optimizing vector still has a unique maximizing position, reversed by common reflection. Therefore

$$
\begin{aligned}
\beta(c,\kappa\sqrt c)&=\beta_f(c):=\sqrt{2/E_f(c)-1}
&& (\lambda\ge\lambda_2),\\
\beta(c,\kappa\sqrt c)&<\beta_f(c)&& (\lambda<\lambda_2).
\end{aligned}
$$

This is a plateau in the drift parameter, with value supplied by a moving free optimizer, rather than the first layer's balanced closed radical. The cutoff and new remainder constants are proved to exist but are unevaluated; the result covers the stated second window and sufficiently small positive budgets.

**The actual reading's fourth coefficient and free branch.** Before excluding sign patterns, the preceding proofs of actual norm saturation, unique analytic position elimination and equal-magnitude chart coverage do not depend on a particular drift window. They therefore apply here too, but all balanced, $3{:}1$ and equal-sign charts must now be retained. Extend analytic division of the already defined $R$ by one order:

$$
\begin{aligned}
R&=1+cp_2-c^2p_4+c^3(p_6+2\xi p_3-\xi^2)
+c^4(-p_8-4\xi p_5)+O(c^5),\\
E&=1+cp_2-c^2p_4+c^3G+c^4W+O(c^5),\\
G&=p_6+p_3^2,\qquad W=-p_8-4p_3p_5.
\end{aligned}
$$

Since $\xi=p_3+O(c)$ and $2\xi p_3-\xi^2=p_3^2-(\xi-p_3)^2$, the position correction first affects the optimized value at order $c^5$; no fourth-order term is missing. These remainders are uniform for every fixed finite number of derivatives. Only on the norm-one sphere chart, denote the actual reduced function by

$$
F(c,z)=\widetilde F_c(z)
=-p_4(v(z))+cG(v(z))+c^2W(v(z))+O(c^3).
$$

Its singularity at $c=0$ is removable, with Hessian $-2\,\mathrm{Id}$ at the chart origin. Uniformly shrinking the convex chart balls and budget range gives $\nabla_z^2F\le-\mathrm{Id}$ throughout. Global localization puts all maximizers inside smaller chart balls.

At $w_1$, let $t=(1,1,1,1)-w_1$, so $t\perp w_1$, $\|t\|_2^2=3$, and

$$
\nabla_zG(w_1)=3t/8,\qquad W(w_1)=-5/64,\qquad
\nabla_zF(c,0)=3ct/8+O(c^2).
$$

The analytic implicit function theorem and strict concavity give a unique analytic stationary point $z_f(c)$ in the chart, also its unique maximum. Invariance under permutations of the first three coordinates and uniqueness put it on the line spanned by $t$. Specifically,

$$
\begin{aligned}
z_f(c)&=3ct/16+O(c^2),\\
v_f(c)&=\sqrt{1-\|z_f(c)\|_2^2}\,w_1+z_f(c),\\
\sum_i v_f(c)_i&=1+9c/16+O(c^2).
\end{aligned}
$$

The drift sum in this chart is near one while $\kappa\to2$, so the drift constraint is inactive throughout the small chart, uniformly for $\lambda\in I_2$. Optimizing the displacement adds $\|\nabla G(w_1)\|_2^2/4=27/256$ to the $c^2$ coefficient of $F$. Hence

$$
\begin{aligned}
E_f(c)&=1+c-\frac{c^2}4+\frac{c^3}8
+\left(-\frac5{64}+\frac{27}{256}\right)c^4+O(c^5)\\
&=1+c-\frac{c^2}4+\frac{c^3}8+\frac7{256}c^4+O(c^5).
\end{aligned}
$$

Keeping $w_1$ fixed would miss $27c^4/256$ and change the switch coefficient. The balanced chart is still uniquely maximized by $w_0$, with value $E_0=1+c-c^2/4+c^3/16+O(c^4)$. It lies below $E_f$ by $c^3/16+O(c^4)$ and cannot supply a global maximum in this window.

**In the all-positive chart, select the radius before the exact direction.** At $w_2$, the tangent space is $V=\{z:\sum z_i=0\}$, and the drift sum is exactly $2\sqrt{1-\|z\|_2^2}$. All chart coordinates are positive, so feasibility is exactly $\|z\|_2\ge\rho$. The function $F$ is invariant under every coordinate permutation, and $V$ has no nonzero fixed vector. Thus $\nabla_zF(c,0)=0$ exactly for every small $c$. For unit $e\in V$ and small $r>0$,

$$
\partial_rF(c,re)
=\int_0^r e^{\mathsf T}\nabla_z^2F(c,se)e\,ds\le-r<0.
$$

Every all-positive chart maximum must therefore have $r=\rho$. This proves drift saturation for the actual objective without relying on an asymptotic value remainder.

Permutation invariance also forces $\nabla_z^2F(c,0)=h(c)\,\mathrm{Id}$: a symmetric matrix commuting with every coordinate permutation has constant diagonal and constant off-diagonal entries, and hence acts as a scalar on the zero-sum space. Subtract this full, $c$-dependent quadratic term and define

$$
L(c,r,e)=\frac{F(c,re)-F(c,0)-h(c)r^2/2}{r^3}.
$$

Analytic Taylor expansion in $r$ extends this quotient jointly analytically through $r=0$, with uniform angular second-derivative bounds. The preceding exact identity for $p_4$ gives

$$
L(c,r,e)=-2p_3(e)+O(c+|r|)
$$

in angular $C^2$ norm on the entire unit tangent sphere. Subtracting only the quadratic at $c=0$ would leave a potentially singular $O(c/r)$ term and would not justify this conclusion.

The preceding Hadamard coordinates and AM--GM also give the complete equality classification: $p_3(e)=-1/\sqrt3$ exactly when $|x|=|y|=|z|=1/\sqrt3$ and $xyz<0$, giving precisely the four permutations of $e_*$. These are nondegenerate maxima of $-2p_3$. At $e_*$, angular tangent vectors satisfy $u_1=0$ and $u_2+u_3+u_4=0$. The multiplier equation $\nabla p_3=A\mathbf1+Be_*$ has $B=-\sqrt3$, so the constrained Hessian of $p_3$ is $\operatorname{diag}(6e_*)-B\,\mathrm{Id}$, restricting to $2\sqrt3\,\mathrm{Id}$ on that tangent space. The angular Hessian of $-2p_3$ is therefore $-4\sqrt3\,\mathrm{Id}$.

For every small $c,r$, $e_*$ remains an exact stationary point of $L$: its last-three-coordinate permutation stabilizer has no nonzero fixed vector on this angular tangent space, so the gradient of an invariant function must vanish. Angular $C^2$ convergence retains negative Hessians in four small sphere charts, making each corresponding permutation of $e_*$ the unique maximum in its chart. The compact complement of these charts has a fixed positive gap below the maximum of $-2p_3$; uniform convergence places all angular maximizers inside the four charts. Thus for every sufficiently small positive $c,r$, these four directions are the complete exact maximum set. Taking $r=\rho=O(\sqrt c)$, all maximizing vectors in the all-positive branch are precisely the permutations of $v_+(\kappa)$; common reflection gives the all-negative chart. Together with the free branch, the strict balanced-branch gap and global chart coverage, this proves the stated exact two-branch formula and complete optimizer classification.

**The actual monotone switch and its next coefficient.** Since $\rho_\kappa=-\kappa/(4\rho)<0$, the exact all-positive branch satisfies

$$
\partial_\kappa E_+(c,\kappa)
=-\frac{c^2\kappa}{4\rho}\,\partial_rF(c,\rho e_*)>0.
$$

The value $E_f$ is independent of $\lambda$ and $\kappa=2-\lambda c$, so $E_+-E_f$ is exactly strictly decreasing in $\lambda$. To prove a crossing exists and compute its coefficients, put

$$
c=\varepsilon^2,\qquad a=1-\lambda\varepsilon^2/2,\qquad
\rho=\varepsilon\sqrt{\lambda-\lambda^2\varepsilon^2/4}.
$$

These expressions have jointly real analytic extensions in signed $\varepsilon$ near $I_2$, so the actual $E_+$ is jointly analytic, while $E_f(\varepsilon^2)$ is analytic and even. At $e_*$, $p_4=7/12$. The exact sphere identity and direct expansion give

$$
\begin{aligned}
p_4(v_+)-1/4&=\rho^2-2a\rho^3/\sqrt3-2\rho^4/3,\\
p_3(v_+)&=1/2+3\rho^2/4+O(\rho^3),\\
p_6(v_+)&=1/16+3\rho^2/4+O(\rho^3),\\
G(v_+)&=5/16+3\rho^2/2+O(\rho^3),\qquad W(w_2)=-17/64.
\end{aligned}
$$

Substitution into the actual fourth-order expansion gives, uniformly with derivatives on $I_2$,

$$
\begin{aligned}
E_+&=1+c-c^2/4+c^3(5/16-\lambda)
+c^{7/2}B(\lambda)+c^4A(\lambda)+O(c^{9/2}),\\
B(\lambda)&=2\lambda^{3/2}/\sqrt3,\\
A(\lambda)&=11\lambda^2/12+3\lambda/2-17/64.
\end{aligned}
$$

Here $11\lambda^2/12$ includes both the $\lambda^2/4$ correction from $\rho^2$ and the $2\lambda^2/3$ directional quartic term. Subtracting the actual free-branch value gives

$$
\begin{aligned}
Q_2(\varepsilon,\lambda)&=\frac{E_+-E_f}{\varepsilon^6}
=\frac3{16}-\lambda+\varepsilon B(\lambda)
+\varepsilon^2C(\lambda)+O(\varepsilon^3),\\
C(\lambda)&=11\lambda^2/12+3\lambda/2-75/256.
\end{aligned}
$$

All numerator coefficients below degree six in $\varepsilon$ vanish identically in $\lambda$, so this quotient is jointly analytic at zero. At $\varepsilon=0$, it has opposite signs at the endpoints of $I_2$, and its only zero $\lambda_{20}=3/16$ satisfies $Q_{2,\lambda}=-1$. The analytic implicit function theorem gives a local analytic root; uniform endpoint signs and the preceding exact monotonicity make it the unique crossing throughout the window. Writing $\lambda_2=\lambda_{20}+b_1\varepsilon+b_2\varepsilon^2+O(\varepsilon^3)$ gives

$$
\begin{aligned}
b_1&=B(\lambda_{20})=3/32,&B'(\lambda_{20})&=3/4,\\
C(\lambda_{20})&=21/1024,&
b_2&=B'(\lambda_{20})b_1+C(\lambda_{20})=93/1024.
\end{aligned}
$$

This proves the switch expansion, exact branch selection and free-branch plateau. The radius is continuous at the switch but has an actual corner: its derivative in $\lambda$ on the all-positive side is $c\,\partial_\kappa E_+/(S^2\beta)>0$, and on the free-branch side it is zero. Since $F_r=-2\rho+O(c\rho+\rho^2)$, the nonzero one-sided slope at the switch is $c^3+O(c^{7/2})$. No analyticity across the corner is asserted.

Both optimizing families have repeated coordinates and still belong only to the compact problem. The same contraction and generic real perturbation make reciprocal coordinates nonzero and distinct while preserving the original strict drift, norm, tail and both initial-reading budgets. The physical exact-quintic supremum therefore has the exact two-branch value and stated plateau without physical attainment. The double-class infimum and its nonattainment, the earlier sharper explicit error bounds and the original heat-time window are unchanged.

Every saturated compact witness still returns, by contraction and a generic perturbation depending on the supplied positive drift cap, to physical exact quintics with simple nonzero roots. The original endpoint trichotomy remains: positive uniform noise margin for $b<\beta$, noiseless threshold classification but no positive uniform margin at $b=\beta$, and actual scalar collisions for $b>\beta$. The uniform transition formula asserts neither full complex equality nor positive-clock sharp radii, actual $\Xi$ simplicity, or general Hecke, Dedekind, or Artin GRH.
