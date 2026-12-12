# Positive-clock quintic acquisition radii and centre optimization {#sec-appm-positive-clock-acquisition}

[The zero-time quintic radius and drift transitions](appendix-m-quintic-acquisition.md) separate budget optimization from clock error. Here the original physical experiment is retained while deriving the positive-clock critical radius, its noiseless endpoint and the next correction after optimizing the centre. For fixed $0<\kappa<1$, the exact balanced simple envelope is then evaluated and the first heat-dependent switch near drift cap one located, separating compact extrema from an unattained physical supremum. The [remote-noise and local-classification comparison](appendix-m-remote-noise-boundary.md#sec-appm-local-quadrature-positive-clock) retains the entry to these results and the explicit operating points.

The sharp zero-time boundary does not transfer directly to positive time: heat converts real gauge drift into a position displacement. The following manual derivation retains the original budgets; it is not Lean verification. Fix $y,\kappa>0$ and set

$$
\begin{aligned}
\epsilon&=\sqrt c,& C_0&=c/y^2,&\alpha&=\kappa\epsilon/y,\\
K&=2+c,&H(c)&=\frac1{8192(2+c)^2},&T&=y^2H(c),\\
\sigma(\kappa)&=\min\{\kappa,\sqrt{12/7}\},&H_*&=1/32768.
\end{aligned}
$$

These budgets stay fixed within each experiment. Sources remain real-rooted exact quintics of origin order one or two, with simple remaining roots, zero canonical Gaussian coefficient, $|a|<\alpha$, nonorigin inverse-square sum at most $C_0$, both raw and stripped initial reading moduli at most $K$, and the simple-class tail cap $1/4$. No exponential is applied before heat. The scalar of the same physical source is

$$
I_F(x,h)=\operatorname{Im}\left[-y\frac{(T_{y^2h}F)'(y(x+i))}{(T_{y^2h}F)(y(x+i))}\right],\qquad
|x|\le b,\quad 0\le h\le H(c).
$$

Centres and clocks may be independently unknown for the two candidates; write $\beta_u=\beta_{\rm heat}$ for their unique critical robust radius. When both clocks are known and fixed at $H(c)$, write $\beta_f$ for the corresponding radius. Put $H=H(c)$, $b_0=\sqrt{1-2H}$, $\sigma=\sigma(\kappa)$ and $b_*=\sqrt{1-2H_*}$. For every fixed $\kappa>0$, finite constants $M_\kappa,c_\kappa>0$ exist such that, for $0<c<c_\kappa$, both radii lie in $(0,1)$ and satisfy

$$
\begin{aligned}
\mathcal A(H)&=1-\frac{2H^2}{1-2H},\\
b_{\rm app}&=b_0-2H\sigma\sqrt c-b_0\left(1-\frac{\sigma^2 \mathcal A(H)}3\right)c,\\
|\beta_j-b_{\rm app}|&\le M_\kappa c^{3/2},\quad j\in\{u,f\},\\
\beta_u&=\beta_f,\\
\beta_j&=b_*-2H_*\sigma\sqrt c\\
&\quad+\frac{-1+3H_*+(\sigma^2/3)(1-2H_*-2H_*^2)}{b_*}c
+O_\kappa(c^{3/2}).
\end{aligned}
$$

Below the common radius there is a positive source-uniform additive scalar tolerance. At the critical point noiseless classification still succeeds, while every positive uniform tolerance fails. Above it actual quintics satisfying every original budget have identical scalars. Thus the admissible noiseless radius interval is closed at its critical point. Exact equality follows because both class extrema select the final clock, rather than from subtracting two asymptotic expansions. The argument below computes the optimized simple peak's order-$c^2$ coefficient with a uniform clock derivative.

**Compactification retaining the original reading.** Write $\zeta=z/y$ and use reciprocal-root coordinates

$$
P_m(\zeta)=\zeta^m\prod_{i=1}^{5-m}(1-\epsilon v_i\zeta),\qquad
p_2=\sum_i v_i^2\le1,\quad s=\sum_i v_i,\quad |s|\le\kappa.
$$

The lowest origin coefficient stays one; zero and repeated coordinates occur only in the compactification. Actual reciprocal roots are $\epsilon v_i/y$ and the drift is $-\epsilon s/y$. For $c<1/4$ the simple tail is at most $c$. At the initial point, put $u=\epsilon v$; then

$$
q_m(i,0)=A(u)+iB_m(u),\qquad
A(u)=\sum_i\frac{u_i}{1+u_i^2},\quad B_m(u)=m+\sum_i\frac{u_i^2}{1+u_i^2}.
$$

Stripping subtracts the real number $\sum_i u_i$; each nonorigin term has modulus $u_i^2/\sqrt{1+u_i^2}$, so the total modulus is at most $m+c\le2+c$. The simple raw modulus is at most $1+2\sqrt c\le2+c$. Thus the exact compact parameter sets are

$$
\begin{aligned}
U&=\{v\in\mathbb R^4:p_2\le1,\ |s|\le\kappa\},\\
V_c&=\{v\in\mathbb R^3:p_2\le1,\ |s|\le\kappa,\ A(\epsilon v)^2+B_2(\epsilon v)^2\le(2+c)^2\}.
\end{aligned}
$$

The double-class raw modulus constraint cannot be dropped. Uniformly on the unit ball,

$$
A(\epsilon v)^2+B_2(\epsilon v)^2=4+c(4p_2+s^2)+r,\qquad |r|\le9c^2.
$$

Indeed, $|A-\epsilon s|\le\epsilon^3$ and $|A|+\epsilon|s|\le2\sqrt3\epsilon$. With $q=B_2-2$, we have $0\le cp_2-q\le c^2$ and $q^2\le c^2$; the two squared-term errors are respectively less than $4c^2$ and at most $5c^2$. Since $p_2\ge s^2/3$, feasible vectors obey $7s^2/3\le4+10c$. Conversely set $s_c=(1-2c)\sigma(\kappa)$ and take all three coordinates equal to $s_c/3$. Its squared norm is at most $4/7$, and its raw squared modulus is at most $4+4c-7c^2+16c^3<(2+c)^2$ for $0<c<1/2$. Including reflection gives

$$
\sigma(\kappa)-3c\le\max_{v\in V_c}|s|\le\sigma(\kappa)+2c.
$$

This produces $\sqrt{12/7}$; retaining only the norm budget would incorrectly give $\sqrt3$.

For sufficiently small $c>0$, the support can also be evaluated exactly. Put $R_c(v)=A(\epsilon v)^2+B_2(\epsilon v)^2$ and $\bar v=(s/3,s/3,s/3)$. Even analyticity strengthens the expansion above to a uniform $C^2$ remainder $O(c^2)$; for $\sum_iw_i=0$, it gives $w^T\nabla^2R_c\,w=8c\|w\|^2+O(c^2)\|w\|^2\ge4c\|w\|^2$. Permutation symmetry makes the gradient at $\bar v$ parallel to $(1,1,1)$. Integrating along the fixed-sum segment inside the unit ball gives $R_c(v)\ge R_c(\bar v)+2c\|v-\bar v\|^2$. Averaging therefore preserves the raw budget and drift, and improves the norm. With $t=\epsilon s/3$, direct calculation gives

$$
\begin{aligned}
R_c(\bar v)&=\frac{4+25t^2}{1+t^2}=4+\frac{21t^2}{1+t^2},\\
\sigma_c&=3\sqrt{\frac{4+c}{21-4c-c^2}},&
\max_{v\in V_c}|s|&=\min\{\kappa,\sigma_c\}.
\end{aligned}
$$

Indeed the raw budget is equivalent to $(21-4c-c^2)t^2\le c(4+c)$. For $c<1/4$, the denominator is positive and $\sigma_c<\sqrt3$, so the diagonal norm constraint holds automatically. Averaging proves the support upper bound; the diagonal vector at every permitted sum proves the reverse inclusion. Moreover $\sigma_c=\sqrt{12/7}(1+37c/168+O(c^2))$; the earlier explicit coarse bounds remain valid.

Actual exact quintics are dense in both compact sets: contract the vector, then perturb to distinct nonzero coordinates, obtaining strict drift and norm slack. For $V_c$ the raw modulus must also improve. Put $\mathcal R(u)=A(u)^2+B_2(u)^2$; its even analyticity gives uniformly

$$
\frac d{d\lambda}\mathcal R(\lambda u)
=2\lambda\left(4\|u\|^2+\left(\sum_i u_i\right)^2\right)+O(\lambda^3\|u\|^4)>0,
\qquad 0<\lambda\le1,\quad 0<\|u\|\ll1.
$$

The leading term is at least $8\lambda\|u\|^2$ and uniformly dominates the remainder. Contraction therefore gives strict raw slack; the zero vector already has it. A sufficiently small generic perturbation preserves all constraints, including the stripped and simple-tail bounds proved above. This proves physical density without assuming a general raw constraint is star shaped.

**Heat converts drift into centre displacement.** For a real-rooted source of degree at most five, product differentiation gives $|P^{(k)}/P|\le5!/(5-k)!$ on $\operatorname{Im}\zeta\ge1$. Hence, for $0\le h\le H_*$,

$$
\left|\frac{T_hP}{P}-1\right|\le20h+60h^2<\frac1{1000},\qquad
T_h(\zeta f)=\zeta T_hf+2h(T_hf)'.
$$

All actual denominators are nonzero; positive heat is not assumed to preserve real-rootedness. Put $q_m^0=-(T_h\zeta^m)'/(T_h\zeta^m)$ and $j_m=\operatorname{Im}q_m^0(x+i,h)$. From $P_m=\zeta^m-\epsilon s\zeta^{m+1}+O(c)$ and the commutator above,

$$
\begin{aligned}
q_{P_m}(\zeta,h)&=q_m^0(\zeta,h)+\epsilon s\left[1-2h(q_m^0)'(\zeta,h)\right]+O(c),\\
I_{P_m}(x,h)&=j_m(x,h)-2h\epsilon s\,\partial_xj_m(x,h)+O(c)\\
&=j_m(x-2h\epsilon s,h)+O(c).
\end{aligned}
$$

On bounded centre intervals these remainders, including the needed centre and time derivatives, are uniform: finite polynomial heat, compactness and the denominator bound supply analytic Taylor estimates. The real first-order offset disappears on taking the imaginary part, while its heat-induced displacement remains. Direct calculation gives

$$
\begin{aligned}
j_1(x,h)&=\frac1{1+x^2},&
j_2(x,h)&=\frac{2(x^2+1-2h)}{(x^2-1+2h)^2+4x^2},\\
b_0(h)&=\sqrt{1-2h},&j_2(b_0(h),h)&=1,\qquad
\partial_xj_2(b_0(h),h)=-\frac1{b_0(h)}.
\end{aligned}
$$

**Optimizing the simple centre.** For fixed $v\in U$ and $h\in[0,H_*]$, let $F(\epsilon,x;v,h)=I_{P_1}(x,h)$. At $\epsilon=0$ the entire family is $1/(1+x^2)$. On a closed radius interval near one, uniform convergence gives a fixed peak-height gap outside a small neighbourhood of zero. Inside it, uniform convergence of second derivatives gives $F_{xx}<-1$ for small $|\epsilon|$. Each source and clock therefore has exactly one interior maximizing centre $x_*$. Since $F_x(0)=O(\epsilon)$, the mean value theorem gives $x_*=O(\epsilon)$ uniformly in all parameters.

Let $e_k$ be the degree-$k$ elementary symmetric function of the four coordinates, with $e_2=(s^2-p_2)/2$, and put $Q_j=T_hz^j$ in this paragraph. Finite heat gives an exact identity and its logarithmic-derivative expansion:

$$
\begin{aligned}
T_hP_1&=Q_1-\epsilon sQ_2+ce_2Q_3-\epsilon^3e_3Q_4+c^2e_4Q_5,\\
Q_1&=z,&Q_2&=z^2+2h,&Q_3&=z^3+6hz,\\
A_s&=Q_2/Q_1=z+2h/z,&B_s&=Q_3/Q_1=z^2+6h,\\
-\frac{(T_hP_1)'}{T_hP_1}
&=-\frac1z+\epsilon sA_s'
+c\left[\frac{s^2}2(A_s^2)'-e_2B_s'\right]+O(\epsilon^3),\\
\frac{s^2}2(A_s^2)'-e_2B_s'&=p_2z-\frac{4h^2s^2}{z^3}.
\end{aligned}
$$

At $z=x+i$, the first-order imaginary term is $4h\epsilon sx/(1+x^2)^2$; the second-order coefficient has imaginary part $p_2-4h^2s^2$ at $x=0$. Reality and parity give $F(-\epsilon,-x;v,h)=F(\epsilon,x;v,h)$, because the heat polynomial at $(-\epsilon,-\bar z)$ is minus the conjugate of its original value. All odd total-degree terms in $(\epsilon,x)$ therefore vanish. The nonzero denominator gives analyticity on a fixed compact neighbourhood, with uniform Taylor remainders including one centre derivative. Hence

$$
\begin{aligned}
F&=1-x^2+4h\epsilon sx+c(p_2-4h^2s^2)
+O((|x|+|\epsilon|)^4)\\
&=1+cp_2-(x-2h\epsilon s)^2+O((|x|+|\epsilon|)^4),\\
x_*&=2h\epsilon s+O(\epsilon^3),&
\max_{|x|\le b}F&=1+cp_2+O(c^2).
\end{aligned}
$$

The third line follows from the first-derivative equation at $x_*=O(\epsilon)$, whose derivative remainder is $O(\epsilon^3)$. Moving to the true peak cancels the order-$c$ drift penalty by completing the square. The bound $p_2\le1$ gives the upper peak estimate. For the reverse bound, $v=(1/2,1/2,-1/2,-1/2)$ is feasible for every $\kappa>0$. Slight contraction and perturbation within the sum-zero plane give distinct nonzero coordinates and actual sources retaining every budget, with peak heights approaching this compact value.

**Why optimized peaks select the final clock.** The next coefficient and its clock derivative determine the exact cost of an unknown clock. Everything in this paragraph is uniform on the entire four-dimensional unit ball, $h\in[0,H_*]$ and $9/10\le b\le11/10$. The nonzero denominator gives joint real analyticity on a slightly extended parameter neighbourhood, including repeated or zero reciprocal coordinates; at $\epsilon=x=0$, we have $F_{xx}=-2$. The implicit function theorem and compactness therefore give one common analytic maximizing centre $x_*(\epsilon,v,h)$. Uniqueness and the parity relation above make $x_*$ odd in $\epsilon$ and the peak $M(c,v,h)=F(\epsilon,x_*;v,h)$ even. After shrinking the common neighbourhood, all needed derivatives of fixed finite order are uniformly bounded, including the mixed derivatives needed for two $v$ derivatives and one $h$ derivative.

Put $p_j=\sum_{i=1}^4v_i^j$. Finite Laurent polynomials give every fourth-order coefficient explicitly:

$$
\begin{aligned}
e_3&=(s^3-3sp_2+2p_3)/6,\\
e_4&=(s^4-6s^2p_2+3p_2^2+8sp_3-6p_4)/24,\\
Q_4&=z^4+12hz^2+12h^2,&Q_5&=z^5+20hz^3+60h^2z,\\
C_s&=Q_4/z,&D_s&=Q_5/z,\\
u_1&=-sA_s,&u_2&=e_2B_s,&u_3&=-e_3C_s,&u_4&=e_4D_s,\\
L_1&=u_1,&L_2&=u_2-u_1^2/2,\\
L_3&=u_3-u_1u_2+u_1^3/3,\\
L_4&=u_4-u_1u_3-u_2^2/2+u_1^2u_2-u_1^4/4.
\end{aligned}
$$

Here $L_j$ is the coefficient of $\epsilon^j$ in $\log[(T_hP_1)/z]$, using the analytic logarithm near one. Thus the negative logarithmic derivative is $-1/z-\sum_{j=1}^4\epsilon^jL_j'$ plus an analytic remainder. Differentiating at $z=x+i$ and retaining total degree at most four gives

$$
\begin{aligned}
\operatorname{Im}(-1/z)&=1-x^2+x^4+O(x^6),\\
\operatorname{Im}(-L_1')&=4hsx-8hsx^3+O(x^5),\\
\operatorname{Im}(-L_2')&=p_2-4h^2s^2+24h^2s^2x^2+O(x^4),\\
\operatorname{Im}(-L_3')&=[2(1+4h^2)p_3-32h^3s^3]x+O(x^3),\\
\operatorname{Im}(-L_4')&=16h^4s^4-4h(1+4h^2)sp_3\\
&\quad+(10h-1)p_4-2hp_2^2+O(x^2).
\end{aligned}
$$

Set $\delta=x-2hs\epsilon$ and $E_h(v)=(10h-1)p_4-2hp_2^2$. Collecting these coefficients and using parity to remove every odd total degree gives the full jet

$$
\begin{aligned}
F&=1+cp_2-\delta^2+\delta^4
+2(1+4h^2)p_3\epsilon^3\delta+c^2E_h(v)\\
&\quad+O((|x|+|\epsilon|)^6),\\
x_*&=2hs\epsilon+(1+4h^2)p_3\epsilon^3+O(\epsilon^5),\\
M(c,v,h)&=1+cp_2+c^2E_h(v)+O(c^3),\\
\partial_hM(c,v,h)&=c^2(10p_4-2p_2^2)+O(c^3).
\end{aligned}
$$

One $x$ derivative of the analytic Taylor remainder has order five; one $h$ derivative still has order six. The critical-point equation at $x_*=O(\epsilon)$ first gives $\delta=O(\epsilon^3)$. Substitution then gives $0=-2\delta+2(1+4h^2)p_3\epsilon^3+O(\epsilon^5)$, proving the centre formula. Inserting it into $F$ makes both $\delta^2$ and $\epsilon^3\delta$ of order $O(\epsilon^6)$ and proves the peak expansion. Analytic evenness writes the peak remainder as $c^3R(c,v,h)$, where the $C^2_v$ norm of $R$ and one $h$ derivative are uniformly bounded. The $h$ derivative justifies the last line; the two $v$ derivatives will support exact optimization below. A value-only remainder would not supply these derivative controls. Moving the centre cancels both the order-$c$ drift penalty and all fourth-order $s,p_3$ terms.

Four real coordinates satisfy the exact sum-of-squares identity

$$
4p_4-p_2^2=\sum_{i<j}(v_i^2-v_j^2)^2\ge0,\qquad
10p_4-2p_2^2\ge\frac{p_2^2}{2}.
$$

Since $10h-1<0$, we have $E_h(v)\le(h/2-1/4)p_2^2$. For small $c$, the function $t\mapsto ct+(h/2-1/4)c^2t^2$ increases on $[0,1]$ and supplies the upper envelope bound. The balanced feasible vector above has $p_2=1,p_4=1/4,s=0$ and supplies the reverse bound. Therefore

$$
S(c,h):=\max_{v\in U}M(c,v,h)
=1+c+(h/2-1/4)c^2+O(c^3).
$$

This assumes neither exact norm saturation nor that optimizing the coefficient selects an exact balanced maximizer. Uniformity of the peak remainder supplies a finite $A$ with $|M-(1+cp_2)|\le Ac^2$. If $p_2<1/2$, then $M\le1+c/2+Ac^2$, whereas the balanced feasible vector gives $M\ge1+c-Ac^2$. For sufficiently small $c$, the latter is strictly larger. Thus every compact maximizer at every clock has $p_2\ge1/2$.

The uniform clock-derivative remainder supplies a finite $B$ with $\partial_hM\ge c^2p_2^2/2-Bc^3$. Choose $c$ so small that $Bc\le1/16$. Then $\partial_hM\ge c^2/16$ on the whole clock interval for each fixed source with $p_2\ge1/2$. For $h_1<h_2$, choose $v_1$ attaining the envelope at $h_1$. It remains feasible at $h_2$, because the original preparation budgets are independent of observation time. Integrating the derivative of this same source gives

$$
\begin{aligned}
S(c,h_2)&\ge M(c,v_1,h_2)\\
&\ge S(c,h_1)+\frac{c^2}{16}(h_2-h_1)>S(c,h_1).
\end{aligned}
$$

No maximizing vector or envelope was differentiated, and not every source increases strictly: the zero vector has constant peak one. Every compact global maximizer with an unknown clock therefore selects $H(c)$. Physical density transfers its value to the actual supremum without asserting physical attainment. Let $S_f$ denote the fixed-final-clock envelope and $S_u=S_c$ the unknown-clock envelope. For all $b$ near one, the exact identity is

$$
S_u(b)=\max_{0\le h\le H(c)}S(c,h)=S(c,H(c))=S_f(b).
$$

Four nonorigin roots are essential to the sign argument. For example, the six coordinates $v=(-11,-10,-9,9,10,11)/\sqrt{604}$ have $p_2=1$ but $10p_4-2p_2^2=-13199/45602<0$. The additional degree-seven terms start at $\epsilon^5$ and leave the fourth-order jet unchanged. This example only limits extension of the individual clock-derivative argument to arbitrary degree; it does not determine the degree-seven global envelope.

**Six remote roots reverse the globally optimal clock.** The example can be strengthened to a global comparison. In this auxiliary comparison alone, replace four remote roots by six: sources are real-rooted exact septics with a simple origin and six distinct nonzero remaining roots. Retain the same $y,C_0,\alpha,K,T,H(c)$, zero canonical Gaussian coefficient, strict drift cap, raw and stripped initial reading budgets and simple tail cap, with no exponential before heat. Fix $0<\kappa<\sqrt{2/3}$ and use six coordinates to define

$$
\begin{aligned}
U_7&=\{v\in\mathbb R^6:r=\sum_i v_i^2\le1,\ |s=\sum_i v_i|\le\kappa\},\\
P_v(z)&=z\prod_{i=1}^6(1-\epsilon v_i z),\\
M_7(c,v,h)&=\max_{|x|\le b}\operatorname{Im}\frac{-(T_hP_v)'(x+i)}{(T_hP_v)(x+i)},\\
S_7(c,h)&=\max_{v\in U_7}M_7(c,v,h),\\
v_7&=(1,1,1,-1,-1,-1)/\sqrt6.
\end{aligned}
$$

There is an unevaluated $0<c_{7,\kappa}\le1/4$ such that, for $0<c<c_{7,\kappa}$, simultaneously for all $9/10\le b\le11/10$ and $0\le h\le H_*$, the complete compact maximizing set is the permutation orbit of $v_7$ and its maximizing centre is exactly zero. The envelope $S_7$ strictly decreases with the clock, so zero is the unique optimal clock on the original interval $[0,H(c)]$. Physical sources have the same supremum and never attain it. The following is a manual proof; its cutoff depends on the fixed drift cap, without uniformity near either endpoint.

First supply the analytic control required by the change in degree. Initially real-rooted polynomials of degree at most seven satisfy $|P^{(k)}/P|\le7!/(7-k)!$ for $\operatorname{Im}z\ge1$, hence $|T_hP/P-1|\le42h+420h^2+840h^3<1/700$, including compact limits with repeated or zero reciprocal coordinates. This proves a nonzero denominator without assuming that positive heat preserves real-rootedness. At $\epsilon=0$ the reading is $1/(1+x^2)$; its fixed height gap away from zero and negative second derivative near zero give a unique interior maximizing centre. The analytic implicit-function theorem and compactness give a uniform analytic centre. The preceding Newton identities and fourth-order jet still hold with six coordinates: the additional fifth and sixth elementary symmetric coefficients start only at $\epsilon^5$, while reality and reflection symmetry remove odd total degrees. Thus, writing $p_j=\sum_i v_i^j$, we obtain

$$
\begin{aligned}
M_7&=1+cr+c^2E_h(v)+c^3R(c,v,h),\\
E_h&=(10h-1)p_4-2hr^2=a_hr^2-(1-10h)q,\\
a_h&=-1/6-h/3,&q&=p_4-r^2/6\ge0,\\
6p_4-r^2&=\sum_{i<j}(v_i^2-v_j^2)^2,\\
(c-c^2/2)(1-r)&+(1-10h)c^2q\le2Bc^3.
\end{aligned}
$$

Here the $C^2_v$ norm of $R$ and one $h$ derivative are uniformly bounded; the higher coefficients remain in the remainder. The last line compares any maximizer with the feasible vector $v_7$, which has $r=1,q=0$, using $|R|\le B$, $a_h\ge-1/4$ and $1-r^2\le2(1-r)$. Hence $1-r=O(c^2)$ and $q=O(c)$. Every limiting maximizer has all six coordinate magnitudes equal to $1/\sqrt6$, with possible sums $(-6,-4,-2,0,2,4,6)/\sqrt6$. The fixed cap $\kappa<2/\sqrt6$ permits only three positive and three negative signs. Compactness therefore first concentrates all global maximizers uniformly in arbitrarily small neighbourhoods of that finite orbit.

Choose these neighbourhoods with inactive drift constraint and radial projections still in the corresponding sphere charts. Since $v\cdot\nabla_vM_7=2cr+4c^2E_h+O(c^3)>0$, a maximizer with unsaturated norm could move slightly outwards and improve, so exactly $r=1$. On the sphere, $\nabla p_4(v_7)=(2/3)v_7$ and the ordinary Hessian is $2I$, giving sphere Hessian $(4/3)(10h-1)I$, uniformly negative definite. On a fixed small convex ball in the chart $v(w)=(v_7+w)/\sqrt{1+\|w\|^2}$, $w\cdot v_7=0$, the uniform $C^2_v$ remainder makes the full peak strictly concave, because $cr$ is constant on the sphere.

Exact stationarity follows from symmetry. Permutations within each triple force the gradient to have the form $(A,A,A,B,B,B)$. Common reflection preserves the peak; composing it with exchange of the triples fixes $v_7$ and forces $B=-A$. The gradient is therefore exactly radial, with zero tangent gradient. Strict concavity gives the unique maximum in each chart; global concentration and norm saturation complete the entire maximizing-set classification. The balanced polynomial is odd and its reading is even in the centre. Uniqueness of the maximizing centre forces it to be exactly zero.

Finite heat gives a closed expression. Set $Q_7=T_hz^7$; then

$$
\begin{aligned}
P_7(z)&=z(1-cz^2/6)^3=z-\frac c2z^3+\frac{c^2}{12}z^5-\frac{c^3}{216}z^7,\\
Q_7&=z^7+42hz^5+420h^2z^3+840h^3z,\\
D_7&=1+\frac{1-6h}{2}c+\frac{1-20h+60h^2}{12}c^2\\
&\quad+\frac{1-42h+420h^2-840h^3}{216}c^3,\\
N_7&=1+\frac{3-6h}{2}c+\frac{5-60h+60h^2}{12}c^2\\
&\quad+\frac{7-210h+1260h^2-840h^3}{216}c^3,\\
(T_hP_7)(i)&=iD_7,&(T_hP_7)'(i)&=N_7,&S_7&=N_7/D_7.
\end{aligned}
$$

For $0<c\le1/4$ and $0\le h\le H_*$, every denominator coefficient is positive and at most its zero-clock value, so $0<D_7\le(1+c/6)^3$. Exact differentiation gives

$$
\begin{aligned}
\partial_hS_7&=c^2J_7/D_7^2,\\
J_7&=-\frac13+\frac{2(1-10h)}9c+\frac{(1-10h)^2}{6}c^2\\
&\quad+\frac{5(1-30h+252h^2-840h^3)}{162}c^3\\
&\quad+\frac{7(1-40h+600h^2-3360h^3+8400h^4)}{3888}c^4,\\
J_7&\le-\frac13+\frac{2c}{9}+\frac{c^2}{6}+\frac{5c^3}{162}+\frac{7c^4}{3888}\\
&\le-\frac{265625}{995328}<-\frac14.
\end{aligned}
$$

The bound uses $0\le1-10h\le1$, $252h\le30$ and $600h+8400h^3\le40$. The remaining positive-degree coefficients are positive, so their upper bound occurs at $c=1/4$. Consequently $\partial_hS_7\le-c^2/(4D_7^2)<0$. Factoring numerator and denominator at zero clock gives $S_7(c,0)=1+c/(1+c/6)$. Expansion also gives $S_7=1+c+(-1/6-h/3)c^2+(1+20h-76h^2)c^3/36+O(c^4)$, hence $S_7(c,0)-S_7(c,H(c))=H(c)c^2/3+O(H(c)c^3)$. This retains the original $H(c)$ throughout and compares only simple-source peaks, changing no acquisition radius.

Physical budgets must also be preserved. On the six-coordinate unit ball, the raw reading modulus is at most $1+\sqrt{6c}\le2+c$; the latter inequality follows from $1-4c+c^2\ge0$ for $c\le1/4$. The stripped modulus is at most $1+c\le2+c$ and the simple tail at most $c<1/4$. For $0<d<1/10$, take $w=(-1,0,1,-1,0,1)$ and $v_d=(v_7+dw)/(1+d)$. Then $\sum_i(v_d)_i=0$ and $\|v_d\|^2=(1+4d^2)/(1+d)^2<1$. Its six reciprocal roots are distinct and nonzero, and its zero drift is strictly below the positive cap. These actual real-rooted septics approach $v_7$. Continuity of the reading gives the same physical supremum at every clock and after optimizing the clock. Every compact maximizer, however, has triple remote roots in each group, excluding physical attainment.

The drift-cap range is sharp for this exact classification covering every clock. At $h=0$, take $w_7=(1,1,1,1,-1,-1)/\sqrt6$, with unit norm and sum $2/\sqrt6$. Equal squared coordinates give $I_{P_{w_7}}(0,0)=S_7(c,0)$, but $\partial_xI_{P_{w_7}}(0,0)=2\epsilon^3/[3\sqrt6(1+c/6)^2]>0$. A slightly positive centre inside the interval strictly beats the balanced value. Thus the classification already fails at $\kappa=\sqrt{2/3}$. Slight contraction and sufficiently small splitting of coordinates preserve the strict improvement while making drift and norm strict and all roots distinct; the same original budgets hold. This does not classify maximizers or the optimal clock at larger caps.

The decreasing quantity is the global envelope, not every source. For example, $(1,1,-1,-1,0,0)/2$ has $r=1,p_4=1/4$, so its leading individual clock derivative is $c^2/2>0$; zero-sum perturbations with norm slack give actual septics with that sign. An even balanced number $n$ of remote roots gives clock coefficient $10/n-2$ in the universal fourth-order formula: $1/2$ for four roots and $-1/3$ for six. Only the global argument above promotes the six-root coefficient to an exact envelope conclusion. This supplies no classification of other degrees, actual $\Xi$ simplicity or independent arithmetic RH proof. We now return to the original quintic experiment.

**The exact balanced envelope below drift cap one.** For the original quintic experiment, the preceding asymptotic and clock selection hold for every fixed $\kappa>0$, without classifying the exact reciprocal-vector maximizers. Now impose $0<\kappa<1$. There is $0<\widehat c_\kappa\le1/4$ such that, whenever $0<c<\widehat c_\kappa$, simultaneously for all $9/10\le b\le11/10$ and $0\le h\le H_*$, the complete maximizer set of $M(c,v,h)$ over $U$ consists of the permutations of

$$
v_0=(1/2,1/2,-1/2,-1/2)
$$

and the maximizing centre is exactly zero. This budget cutoff depends on fixed $\kappa$; no uniformity as $\kappa\to0$ or $\kappa\to1$ is asserted. The following is still a manual proof.

First exclude competitors far from the balanced vectors. Put $r=p_2$, $q=p_4-r^2/4\ge0$ and $a_h=h/2-1/4$, so $E_h=a_hr^2-(1-10h)q$. Choose $|R|\le B$ and compare any maximizer with the feasible $v_0$. Since $a_h\ge-1/4$ and $1-r^2\le2(1-r)$,

$$
(c-c^2/2)(1-r)+(1-10h)c^2q\le2Bc^3.
$$

Both terms are nonnegative, giving $1-r=O(c^2)$ and $q=O(c)$ uniformly. Every limit of maximizers as $c\to0$ therefore has $r=1,q=0$; the sum-of-squares identity forces all four coordinate magnitudes to be $1/2$. Their sums can only be $-2,-1,0,1,2$. The fixed closed drift cap $\kappa<1$ permits only sum zero, hence permutations of $v_0$. Compactness now puts every maximizer in any prescribed collection of neighbourhoods of this finite orbit for sufficiently small budgets, uniformly in clock and the listed radii. Remote global competitors have thus been excluded first.

Choose sufficiently small disjoint neighbourhoods whose closures and radial projections satisfy $|s|<\kappa$, with the projections lying in the corresponding sphere-chart neighbourhoods. The preceding $C^1_v$ expansion and homogeneity give

$$
v\cdot\nabla_vM=2cp_2+4c^2E_h(v)+O(c^3)>0
$$

uniformly there, since $p_2$ stays away from zero. If a maximizer had $p_2<1$, a small outward radial displacement would preserve the inactive drift constraint and unit-ball constraint while increasing the peak, a contradiction. Thus every maximizer has exactly $p_2=1$. No arbitrary vector with an active drift constraint has been radially enlarged.

On the unit sphere, $E_h=(10h-1)p_4-2h$. At $v_0$, $\nabla p_4=v_0$ and the ordinary Hessian is $3I$, so the sphere Hessian is $2I$. Consequently

$$
\begin{aligned}
\operatorname{Hess}_{\rm sphere}E_h(v_0)&=2(10h-1)I,\\
v(w)&=\frac{v_0+w}{\sqrt{1+\|w\|^2}},\qquad w\cdot v_0=0.
\end{aligned}
$$

The first matrix is uniformly negative definite on the entire clock interval. Continuity gives a fixed convex ball in the second line's coordinates where the Hessian of $E_h\circ v$ is uniformly negative definite. On the sphere the peak's leading nonconstant term is $c^2E_h$, so the $C^2_v$ remainder keeps $M\circ v$ strictly concave for sufficiently small $c$. The same chart construction applies at every permutation.

Exact stationarity must also be proved; an asymptotic critical point does not suffice. Swapping either the first pair or the second pair preserves the peak and fixes $v_0$, so $\nabla M(v_0)=(A,A,B,B)$. Replacing $v$ by $-v$ reflects the centre and preserves the peak. Composing it with exchange of the two pairs fixes $v_0$ and forces $B=-A$. The gradient is therefore exactly parallel to $v_0$, with zero sphere gradient. Strict concavity in the convex chart makes it the unique maximum there. Every global maximizer has already been placed in these neighbourhoods and on the unit sphere, so the complete maximizer set is the stated permutation orbit. No reciprocal-vector correction moving with $c$ has been omitted. The balanced polynomial is odd and its scalar is even in $x$; uniqueness of the maximizing centre makes that centre exactly zero.

This gives a closed peak formula. Finite heat acts directly on the balanced polynomial:

$$
\begin{aligned}
P_{\rm bal}(z)&=z(1-cz^2/4)^2,\\
T_hP_{\rm bal}&=z-\frac c2(z^3+6hz)
+\frac{c^2}{16}(z^5+20hz^3+60h^2z),\\
D_{\rm bal}&=1+(1/2-3h)c+(1-20h+60h^2)c^2/16,\\
N_{\rm bal}&=1+(3/2-3h)c+(5-60h+60h^2)c^2/16,\\
S(c,h)&=N_{\rm bal}/D_{\rm bal}.
\end{aligned}
$$

Indeed $T_hP_{\rm bal}(i)=iD_{\rm bal}$ and $(T_hP_{\rm bal})'(i)=N_{\rm bal}$, with $D_{\rm bal}>0$ on the listed clock interval. Exact differentiation gives

$$
\begin{aligned}
\partial_hS&=\frac{c^2}{D_{\rm bal}^2}
\left[\frac12+\frac{3(1-10h)}4c
+\frac{5(1-12h+60h^2)}{32}c^2\right]>0,\\
S(c,h)&=1+c+(h/2-1/4)c^2
+\frac{1+4h-36h^2}{16}c^3+O(c^4).
\end{aligned}
$$

Positivity uses $1-10h>0$ and $1-12h+60h^2=60(h-1/10)^2+2/5>0$. Thus the exact unknown-clock simple supremum is this fraction at the original $h=H(c)$, consistently with the earlier final-clock theorem on its wider domain. The $c^3$ coefficient here belongs to the simple peak, not a new acquisition-radius coefficient. The complete double/simple radius curve has not been evaluated.

Every compact maximizer has two repeated positive and two repeated negative reciprocal coordinates, violating the physical promise of simple nonorigin roots. No actual source therefore attains this supremum. Conversely, for $0<d<1/10$ take

$$
\begin{aligned}
v_d&=\frac{(1/2+3d,\ 1/2+d,\ -1/2+d,\ -1/2-5d)}{1+10d},\\
\sum_i(v_d)_i&=0,&p_2(v_d)&=\frac{1+8d+36d^2}{(1+10d)^2}<1.
\end{aligned}
$$

Its coordinates are distinct and nonzero, and it tends to $v_0$. Its drift is zero, strictly less in modulus than positive $\alpha$. The raw reading modulus is at most $1+2\sqrt c\le2+c$, the stripped modulus at most $1+c\le2+c$, and the tail at most $c<1/4$. These are actual exact quintics satisfying every original budget. Continuity of the reading at $x=0$ proves that the physical supremum is precisely $S$ despite nonattainment. The normalized $y$ scaling does not change these checks.

The restriction $\kappa<1$ is sharp for this assertion covering every clock. At $h=0$, put $w=(1/2,1/2,1/2,-1/2)$, with $p_2=1,s=1$. The actual rational reading $F_w(x)=I_{P_w}(x,0)$ of $P_w(z)=z(1-\epsilon z/2)^3(1+\epsilon z/2)$ satisfies

$$
F_w(0)=\frac{N_{\rm bal}(c,0)}{D_{\rm bal}(c,0)},\qquad
F_w'(0)=\frac{\epsilon^3}{2(1+c/4)^2}>0.
$$

A sufficiently small positive centre therefore gives a value strictly above the balanced peak. The vector $w$ is compact-feasible for $\kappa\ge1$. Even at $\kappa=1$, slight contraction followed by perturbation to distinct nonzero coordinates makes the drift strict and the norm less than one, while continuity preserves the strict improvement. All other budgets follow from the same bounds above. The failure is therefore not an artifact of repeated roots or non-strict drift. This excludes extending the balanced-optimizer assertion uniformly to $\kappa\ge1$ and motivates locating the first transition at the original positive clock below; the example itself does not classify maximizers there.

**The first exact switch near drift cap one.** The fixed-$\kappa<1$ result is not uniform as $\kappa\uparrow1$. To locate the transition, retain the same actual heat reading and original budgets, but allow the drift cap to move with the budget in this paragraph. Write $B(c,h)=N_{\rm bal}/D_{\rm bal}$ and set

$$
\begin{aligned}
L&=\sqrt3/4,&\mathcal I&=[L/2,3L/2],&\kappa&=1-\lambda\epsilon,\\
A(h)&=1-10h,&J(h)&=1+4h-20h^2,&R(h)&=J(h)/A(h),\\
L_0(h)&=\frac{\sqrt3}{4}\sqrt{R(h)},\\
d_\kappa&=\sqrt{(4-\kappa^2)/3},&a_\kappa&=(\kappa+d_\kappa)/4,&
b_\kappa&=(3d_\kappa-\kappa)/4,\\
v_\kappa&=(a_\kappa,a_\kappa,a_\kappa,-b_\kappa),&
E_1(c,\kappa,h)&=M(c,v_\kappa,h).
\end{aligned}
$$

The vector $v_\kappa$ has exactly $p_2=1,s=\kappa$. There is $\epsilon_0>0$ such that, for $0<\epsilon<\epsilon_0$, simultaneously for all $h\in[0,H_*]$, $9/10\le b\le11/10$ and $\lambda\in\mathcal I$, the actual compact envelope is

$$
\begin{aligned}
S(c,\kappa,h)&:=\max_{v\in U}M(c,v,h)=\max\{B(c,h),E_1(c,\kappa,h)\},\\
\lambda_*(\epsilon,h)&=L_0(h)-\frac{19}{32}R(h)\epsilon+O(\epsilon^2),\\
\kappa_*(c,h)&=1-L_0(h)\sqrt c+\frac{19}{32}R(h)c+O(c^{3/2}).
\end{aligned}
$$

Here $\lambda_*\in\mathcal I$ is the unique equality of the two exact branches, extending jointly real analytically to $\epsilon=0$ and a neighbourhood of the listed clock interval. For $\lambda<\lambda_*$, all compact maximizers are exactly the permutations and common reflections of $v_\kappa$; for $\lambda>\lambda_*$, exactly the permutations of $v_0$; at equality, exactly the union of both orbits. Each vector has one maximizing centre, independent of the listed radius $b$. The balanced centre is zero; common reflection negates the other centre. Remainders and their $h$ derivatives are uniform, but the small-budget cutoff and remainder constants are not numerically evaluated. The following manual proof establishes the exact classification and switch.

The preceding analytic peak has the further expansion

$$
M(c,v,h)=1+cp_2+c^2[-A(h)p_4-2hp_2^2]+c^3G_h(v)+O(c^4),
$$

where $G_h$ is analytic and the remainder has uniform $C^2_v$ and $C^1_h$ control. These controls follow from analyticity and evenness, rather than numerical sampling. First, on the whole unit ball $\nabla_v^2M=2cI+O(c^2)$. If a compact maximizer had $p_2<1$, a sufficiently short nonzero zero-sum chord through it would have both endpoints inside the ball and preserve the drift sum exactly. Strict convexity along the chord makes its midpoint smaller than the average of its endpoints, contradicting maximality. Every maximizer therefore has $p_2=1$, even when the drift constraint is active.

On the unit sphere, comparison with the feasible balanced vector gives

$$
p_4-\frac14=\sum_i(v_i^2-1/4)^2=O(c).
$$

Indeed the peak difference gives $A(h)c^2(p_4-1/4)\le Cc^3$, with $A$ uniformly positive. Choose $w_i=\operatorname{sgn}(v_i)/2$; factoring the differences of squares gives $\|v-w\|\le2\sqrt{p_4-1/4}=O(\sqrt c)$. Thus all global maximizers lie in fixed small sphere neighbourhoods of equal-magnitude sign vertices. The same-sign vertices have sums $\pm2$ and are uniformly excluded by $\kappa=1-\lambda\epsilon$. Only balanced, 3:1 and 1:3 vertices remain. This covers every global competitor.

At each vertex use tangent coordinates

$$
\begin{aligned}
v(z)&=\sqrt{1-\|z\|^2}\,w+z,\qquad z\cdot w=0,\\
\Phi(c,z,h)&=\frac{M(c,v(z),h)-1-c}{c^2},\\
\Phi&=-A(h)p_4(v(z))-2h+cG_h(v(z))+O(c^2),\\
\nabla_z^2\Phi(0,0,h)&=-2A(h)I.
\end{aligned}
$$

The quotient's singularity at $c=0$ is removable. Finitely many charts and the compact clock interval supply fixed convex tangent balls on which the Hessian of $\Phi$ is uniformly negative definite. At balanced vertices reuse the exact stationarity argument from pair permutations and common reflection above. Their drift constraint is inactive here, so $v_0$ is the unique maximum in each balanced neighbourhood, with peak $B$.

At $w=(1,1,1,-1)/2$, put $t=(1,1,1,1)-w$ and $\delta=1-\kappa=\lambda\epsilon$. Then $t\cdot w=0$, $\|t\|^2=3$, and

$$
\begin{aligned}
g(z)&:=\sum_i v_i(z)=\sqrt{1-\|z\|^2}+t\cdot z,\\
z_\delta&=-(\delta/3)t+O(\delta^2),&v(z_\delta)&=v_\kappa,\\
\nabla\Phi(c,z_\delta,h)&=\tau(c,\delta,h)\nabla g(z_\delta),&
\tau&=2A(h)\delta/3+O(\delta^2+c)>0.
\end{aligned}
$$

The multiplier identity is exact. Permutations of the first three coordinates fix $v_\kappa$, and their fixed subspace in the tangent plane is precisely the line spanned by $t$. Both gradients therefore lie on that line, with $\nabla g\ne0$. Expanding $\nabla\Phi=-2Az+O(\|z\|^2+c)$ and $\nabla g=t+O(\|z\|)$ gives the multiplier estimate. Since $\lambda$ has a positive lower bound, its leading $O(\epsilon)$ term uniformly dominates the $O(\epsilon^2)$ error. Also $\tau\to0$, so the Hessian of $\Phi-\tau g$ stays uniformly negative definite on the entire convex chart ball, with zero gradient at $z_\delta$. Taylor's integral remainder gives some $\eta>0$ such that

$$
\Phi(c,z,h)\le\Phi(c,z_\delta,h)+\tau[g(z)-\kappa]-\eta\|z-z_\delta\|^2.
$$

Every feasible point has $g(z)\le\kappa$; the opposite drift inequality is inactive in this neighbourhood. Hence $v_\kappa$ is its unique feasible maximum. No convexity of the curved feasible set was assumed. Permutations and common reflection cover every remaining neighbourhood, proving that the envelope is the maximum of the two stated exact branches.

Only two finite heat coefficients determine the switch. Still write $w=(1,1,1,-1)/2$. Dividing its exact heat polynomials at $x=2h\epsilon+a\epsilon^3$ gives

$$
\begin{aligned}
[\epsilon^6]I_{P_w}(2h\epsilon+a\epsilon^3,h)
&=\frac{1+4h-28h^2}{8}-(a-h^2-1/4)^2,\\
G_h(v_0)&=\frac{1+4h-36h^2}{16},&
G_h(w)-G_h(v_0)&=\frac{J(h)}{16},\\
p_4(v_{1-\delta})&=\frac14+\frac{\delta^2}{3}+\frac{\delta^3}{9}+O(\delta^4),\\
G_h(v_{1-\delta})&=G_h(w)-\frac{3J(h)}8\delta+O(\delta^2).
\end{aligned}
$$

The first line is maximized over $a$ at $a=h^2+1/4$; the balanced fraction gives the second line. To reproduce the last line completely, differentiate the following finite polynomial and its heat reading at $\delta=0$:

$$
\begin{aligned}
\widetilde P_\delta(z)&=z[1-\epsilon(1/2-\delta/6)z]^3
[1-\epsilon(-1/2-\delta/2)z],\\
x_\delta&=2h(1-\delta)\epsilon+(1+4h^2)(1/4-3\delta/4)\epsilon^3,\\
q_k&=[\epsilon^k](T_h\widetilde P_\delta)(i+x_\delta),&
n_k&=[\epsilon^k](-(T_h\widetilde P_\delta)')(i+x_\delta),\\
q_0&=i,&r_k&=\frac{n_k-\sum_{j=1}^kq_jr_{k-j}}{i}.
\end{aligned}
$$

Start the recurrence with $r_0=n_0/i$. Substitute the displayed $Q_1,\ldots,Q_5$, differentiate the recurrence term by term and take imaginary parts. The resulting $\epsilon^0,\epsilon^2,\epsilon^4$ coefficients are zero, while the $\epsilon^6$ coefficient is $-3J(h)/8$. Here $v_{1-\delta}'|_{\delta=0}=(-1/6,-1/6,-1/6,-1/2)$, so the polynomial has the same tangent derivative as the exact sphere branch. The preceding centre expansion makes the true and truncated centres differ by only $O(\epsilon^5)$; stationarity and the bounded second derivative make their peak values differ by $O(\epsilon^{10})$. These are therefore coefficients of $G_h$ and its branch derivative, rather than readings at an incorrectly fixed centre. Uniform remainders follow from analytic Taylor bounds.

Along the exact constrained branch, the chain rule and multiplier identity give $\partial_\kappa E_1=c^2\tau>0$. Thus $E_1-B$ strictly decreases with $\lambda$. Its normalized difference admits analytic division:

$$
\begin{aligned}
\mathcal Q(\epsilon,\lambda,h)
&=\frac{E_1(\epsilon^2,1-\lambda\epsilon,h)-B(\epsilon^2,h)}{\epsilon^6}\\
&=\frac J{16}-\frac{A\lambda^2}{3}
+\epsilon\left[-\frac{A\lambda^3}{9}-\frac{3J\lambda}{8}\right]+O(\epsilon^2).
\end{aligned}
$$

Every coefficient below $\epsilon^6$ vanishes identically, so the singularity at $\epsilon=0$ is jointly analytically removable. On the listed clock interval $A,J>0$ and $1\le R<1001/1000$. Thus the two endpoints of $\mathcal I$ have opposite signs at $\epsilon=0$; the only zero there is $L_0(h)$, with $\mathcal Q_\lambda(0,L_0,h)=-2AL_0/3<0$. The analytic implicit function theorem and compactness give a uniform local analytic root. Endpoint signs and the exact derivative $\mathcal Q_\lambda=-\tau/\epsilon<0$ for positive $\epsilon$ exclude any other root in the whole interval $\mathcal I$, and give the complete maximizer classification on both sides and at the tie. Moreover,

$$
\begin{aligned}
\partial_\epsilon\lambda_*(0,h)
&=\frac{-AL_0^3/9-3JL_0/8}{2AL_0/3}
=-\frac{19J}{32A},\\
R'(h)&=\frac{14-40h+200h^2}{A(h)^2}>0,&
14-40h+200h^2&=200(h-1/10)^2+12.
\end{aligned}
$$

This proves the two boundary coefficients. Since $L_0'(h)$ has a positive lower bound on the compact clock interval, the remainder's $C^1_h$ control gives the exact inequality $\partial_h\lambda_*>0$ for sufficiently small positive $\epsilon$, hence $\partial_h\kappa_*<0$. This is heat monotonicity of the actual switch.

Unknown clocks still select the original $H(c)$ exactly, with a uniform proof in this moving-cap window. Norm saturation gives $p_4\ge1/4$, hence $\partial_hM=c^2(10p_4-2)+O(c^3)\ge c^2/4$. For $h_1<h_2$, take a maximizing vector at $h_1$, retain that same feasible source while integrating to $h_2$, and then maximize. This proves $S(c,\kappa,h_2)>S(c,\kappa,h_1)$. No source argmax is differentiated and no nonuniform fixed-$\kappa$ budget cutoff is reused. Thus the exact unknown-clock branches and switch use $h=H(c)$. Only when expanding the boundary may one use $H(c)=H_*+O(c)$ to obtain

$$
\kappa_*^{\rm terminal}(c)
=1-L_0(H_*)\sqrt c+\frac{19}{32}R(H_*)c+O(c^{3/2}).
$$

At $h=0$, $R=1$, recovering the earlier zero-clock first switch. At every listed positive clock the compact witness for $\kappa=1$ also satisfies $M(c,w,h)-B(c,h)=c^3J(h)/16+O(c^4)>0$. Contraction and generic perturbation preserve the strict improvement, so the cap-one obstruction holds for actual sources and the original final clock as well. This does not classify all maximizers for $\kappa\ge1$.

Every compact maximizer in the window has repeated nonorigin reciprocal coordinates. Actual distinct-root sources therefore never attain the peak, including at the tie. Conversely, contract any compact maximizing vector, then perturb generically within its norm and strict-drift slack to obtain four distinct nonzero real reciprocals. The raw modulus stays at most $1+2\sqrt c\le2+c$, the stripped modulus at most $1+c\le2+c$, and the simple tail at most $c<1/4$. The heat readings of these actual exact quintics converge to the compact peak by the nonzero denominator bound. Thus the maximum is the unattained physical supremum. This only gives a simple-envelope plateau on the balanced side: the double envelope still depends on the drift cap, so no positive-clock acquisition-radius plateau or new radius coefficient follows. All preceding fixed-cap results and the double, endpoint and radius arguments below retain their own scopes.

**Near-optimal readings and two source orbits.** The exact maximizer classification leaves an observation question: does a scalar close to the maximum force its source close to the actual winning orbit? In the first-switch window, uniform stability must retain both candidate orbits and their exact branch gaps. This remains a manual derivation, with all preceding budgets, $\lambda\in\mathcal I$, $h\in[0,H_*]$ and centre radii retained; the common small-budget cutoff may be reduced throughout. Set

$$
\begin{aligned}
W_0&=\{\pi v_0:\pi\in\mathfrak S_4\},&
W_1&=\{\sigma\pi v_\kappa:\pi\in\mathfrak S_4,\ \sigma\in\{-1,1\}\},\\
\Delta_0&=S-B,&\Delta_1&=S-E_1,&r&=\|v\|^2.
\end{aligned}
$$

All distances are Euclidean in the $v$ coordinates, minimized over root permutations and common reflection: actual nonorigin reciprocal-root distance divided by $\sqrt{C_0}$, rather than an arbitrary polynomial-coefficient or root-position distance. Constants $a>0$ and $C<\infty$, independent of the listed parameters, exist such that every $v\in U$ at sufficiently small $c>0$ satisfies

$$
\begin{aligned}
S-M(c,v,h)&\ge ac(1-r)
+a\min_{j\in\{0,1\}}\{c^2\operatorname{dist}(v,W_j)^2+\Delta_j\},\\
S-M(c,v,h)\le\rho&\ \Longrightarrow\quad
1-r\le C\rho/c,\qquad
\operatorname{dist}(v,W_0\cup W_1)\le C\sqrt\rho/c.
\end{aligned}
$$

Thus $\rho=O(c^3)$ forces only an $O(c^2)$ norm deficit and $O(\sqrt c)$ distance to the union of the two orbits. These constants and the common budget cutoff are existential results, not numerical certificates for a specified finite budget.

First strengthen the preceding sphere-chart proof to retain exact gaps. In a balanced chart, exact stationarity and the uniformly negative Hessian give the first line below; in a 3:1 chart, the preceding multiplier and Lagrangian inequality give the second:

$$
\begin{aligned}
S-M(c,v(z),h)&\ge\Delta_0+\eta c^2\|z\|^2,\\
S-M(c,v(z),h)&\ge\Delta_1+c^2\tau[\kappa-g(z)]
+\eta c^2\|z-z_\delta\|^2,\\
\tau&=2A(h)\lambda\epsilon/3+O(\epsilon^2)>0.
\end{aligned}
$$

When taking the Hessian, $\tau$ is fixed at the candidate maximizer's multiplier. Reflected charts use $g=-\sum_i v_i$, making the drift slack $\kappa-|s|$ in either case. On the finitely many fixed small chart balls, coordinate maps and their inverses are uniformly Lipschitz, so coordinate differences and Euclidean distances to the associated orbit points are uniformly comparable. The exact $\Delta_j$ has not been multiplied by a loss factor.

Every feasible sphere point outside these charts also has a uniform deficit. Remove the chart interiors from the fixed compact set $\{u:\|u\|=1,\ |\sum_i u_i|\le1\}$. The function $p_4-1/4$ has a positive lower bound there: its zeros are precisely the covered equal-magnitude sign vertices, while same-sign vertices have sums $\pm2$ and are excluded. Comparing with the feasible $v_0$ therefore gives some $\gamma>0$ such that

$$
S-M(c,u,h)\ge B-M(c,u,h)
=A(h)c^2[p_4(u)-1/4]+O(c^3)\ge\gamma c^2.
$$

On the sphere the orbit distances are at most two, and the preceding $\mathcal Q$ expansion gives $|E_1-B|=O(c^3)$. Reducing a fixed positive coefficient therefore combines the local estimates and the outside deficit into the stated sphere stability bound.

The whole ball remains to be covered without radially enlarging a source at an active drift cap. For $r\ge1/2$, write $e=(1,1,1,1)$, $q=v-(s/4)e$, and use the sum-preserving path

$$
\begin{aligned}
v_R&=(s/4)e+\sqrt{\frac{R-s^2/4}{r-s^2/4}}\,q,
\qquad r\le R\le1,&u&=v_1,\\
\sum_i(v_R)_i&=s,&\|v_R\|^2&=R,&
\left\|\frac{dv_R}{dR}\right\|&\le1.
\end{aligned}
$$

Since $|s|\le\kappa<1$, the denominator $r-s^2/4\ge1/4$ and the entire path preserves drift feasibility. The $C^1_v$ peak expansion gives $\nabla_vM=2cv+O(c^2)$, while $v_R\cdot dv_R/dR=1/2$. Hence

$$
\begin{aligned}
\frac d{dR}M(c,v_R,h)&=c+O(c^2)\ge c/2,\\
M(c,u,h)-M(c,v,h)&\ge(c/2)(1-r),\\
\|u-v\|&=\sqrt{1-s^2/4}-\sqrt{r-s^2/4}\le2(1-r).
\end{aligned}
$$

If $u$ lies in a chart of type $j$, its exact local gap and this path give a uniform $\eta_0>0$ such that

$$
\begin{aligned}
S-M(c,v,h)&\ge(c/2)(1-r)+\Delta_j
+\eta_0c^2\operatorname{dist}(u,W_j)^2,\\
\operatorname{dist}(v,W_j)^2
&\le2\operatorname{dist}(u,W_j)^2+8(1-r)^2.
\end{aligned}
$$

Type 1 also retains the nonnegative term $c^2\tau(\kappa-|s|)$ because the path preserves $s$. Choose $2a\le\eta_0$, $a\le1$ and $ac+8ac^2\le c/2$ to obtain the desired whole-ball inequality. If $u$ is outside the charts, use $\gamma c^2$, the radial deficit above, distances at most two and $\Delta_j=O(c^3)$, reducing $a$ again. Finally, if $r<1/2$, the uniform expansion gives $M\le1+c/2+O(c^2)$ whereas $B\ge1+c+O(c^2)$, so $S-M\ge c/4$. A further uniform reduction of $a$ bounds the right side, at most $ac+a(4c^2+O(c^3))$, in this case as well. This covers the zero vector, active drift and all nonphysical compactification points. Dropping nonnegative terms proves the two near-optimality conclusions.

**Exact gaps determine the identifiable branch.** Analytic expansion and the positive lower endpoint of $\mathcal I$ give $0<m\le-\mathcal Q_\lambda\le M_0<\infty$ throughout the window. Integrating from the actual analytic root $\lambda_*$, rather than its truncated expansion, gives

$$
mc^3|\lambda-\lambda_*|\le|E_1-B|
\le M_0c^3|\lambda-\lambda_*|.
$$

At a strict non-tie, suppose $\rho<\min\{c/4,\gamma c^2,\Delta_{\rm loser}\}$ and $S-M\le\rho$. The low-norm estimate first forces $r\ge1/2$. Its sum-preserving sphere lift $u$ can lie neither outside the charts nor in a losing chart: the latter's local estimate would give $S-M\ge\Delta_{\rm loser}>\rho$. It therefore lies in a winning chart and $\operatorname{dist}(v,W_{\rm winner})\le C\sqrt\rho/c$. The excluded chart is that of the sphere lift, and exclusion uses the exact local gap, rather than $a\Delta_j$ from the coarser global bound. If an actual reading itself lies within $\rho$ of $S$, its peak $M$ is at least that reading and this sufficient condition applies; it is not source identification from arbitrary incomplete data. In a type-1 chart, retaining the multiplier term also gives

$$
S-M\ge\Delta_1+(c/2)(1-r)+c^2\tau(\kappa-|s|)
+\eta_0c^2\operatorname{dist}(u,W_1)^2,
\qquad \kappa-|s|\le C\rho/c^{5/2}.
$$

The last conclusion concerns near-optimal sources in that chart. Inward loss at the active constraint is linear and cannot always be replaced by a quadratic drift penalty; the branch-selection scalar scale is $c^3|\lambda-\lambda_*|$.

The distance between the two unit-norm orbits is exact. The largest inner product pairs two positive $a_\kappa$ entries with the balanced vector's $+1/2$, and the remaining $a_\kappa$ and $-b_\kappa$ with $-1/2$, giving $(a_\kappa+b_\kappa)/2=d_\kappa/2$. Common reflection leaves this optimum unchanged. Thus

$$
\operatorname{dist}(W_0,W_1)
=\sqrt{2-d_\kappa}
=\sqrt{2-\sqrt{(4-\kappa^2)/3}}\longrightarrow1.
$$

Fix $h$ and $\lambda$ on either strict side of the limiting switch, and choose the wrong exact branch vector. Its distance to the winning orbit tends to one, but its scalar deficit is only $\Theta(c^3)$. Consequently no $a_0>0$ independent of $c$ makes $S-M\ge a_0c^2\operatorname{dist}(v,W_{\rm winner})^2$ hold uniformly for every feasible source, even when each positive budget has a unique winning orbit. At the exact tie, the maximizer set is already the union of both orbits.

For fixed sufficiently small $c,h$, view the envelope as a function of the cap $\kappa$. It equals the constant branch $B$ to the left of $\kappa_*$ and $E_1$ to the right. It is continuous, but the chain rule and exact multiplier identity give the one-sided derivatives

$$
\begin{aligned}
S_\kappa(\kappa_* -)&=0,&
S_\kappa(\kappa_* +)&=c^2\tau_*>0,\\
c^2\tau_*&=c^{5/2}\left[\frac{\sqrt{A(h)J(h)}}{2\sqrt3}
+O(\sqrt c)\right],\\
\frac{S-B}{c^3}&=\max\{0,\mathcal Q(\epsilon,\lambda,h)\}
\longrightarrow\max\{0,J/16-A\lambda^2/3\}.
\end{aligned}
$$

The last convergence is uniform on the listed compact window. The orbit separation above shows that no exact compact maximizer selection is continuous across the switch, even after quotienting by permutations and common reflection. Normalized reciprocal geometry makes a finite jump while the envelope's slope jump tends to zero; no jump in an unnormalized polynomial metric is asserted.

**Sharp loss scales and physical sources.** On the balanced winning side, take $v_t=\sqrt{1-t}\,v_0$ for $t>0$, and $u_t=\cos t\,v_0+\sin t\,(1,-1,0,0)/\sqrt2$. The first has exact peak $B(c(1-t),h)$; the second preserves unit norm and zero sum. The identity $B_c=1+O(c)$, exact balanced stationarity, the sphere Hessian $2I$ of $p_4$ and the uniform $C^2$ remainder give

$$
\begin{aligned}
S-M(c,v_t,h)&=ct[1+O(c)],\\
S-M(c,u_t,h)&=A(h)c^2t^2+O(c^2|t|^3+c^3t^2),\\
E_1(c,\kappa,h)-E_1(c,\kappa-\xi,h)
&=c^2\tau\xi+O(c^2\xi^2),\qquad \xi\downarrow0.
\end{aligned}
$$

The third line fixes $c,h$ on the type-1 winning side. On the sphere $cr$ is constant, so the analytic branch and peak expansion bound its second derivative by $O(c^2)$, while $\tau=\Theta(\sqrt c)$. The three lines make the radial $c$, tangential $c^2$ and linear inward-drift $c^{5/2}$ loss scales sharp.

All these compact witnesses transfer to physical sources: multiply by $1-\eta$, then add a generic zero-sum vector of norm less than $\eta/100$. A sufficiently small perturbation gives norm and strict-drift slack, four distinct nonzero real reciprocals and a simple origin, still of exact degree five. The raw reading, stripped reading and simple tail retain the respective bounds $1+2\sqrt c\le2+c$, $1+c\le2+c$ and $c<1/4$. The nonzero heat denominator bound makes the peak and its localized centre continuous. Taking $\eta$ sufficiently small at each fixed parameter set therefore transfers the wrong-branch counterexample and sharpness scales to actual distinct-root sources; the original experiment imposes no positive lower bound on root separation. Repeated coordinates in the exact compact maximizers still exclude physical attainment. No continuous family of exact physical maximizers is asserted.

For independently unknown clocks, apply these stability bounds at the original final clock $H(c)$, without replacing it by $H_*$. For every fixed source with $r\ge1/2$, the preceding analytic expansion gives $\partial_hM\ge c^2r^2/2-O(c^3)>0$ throughout the clock interval, so maximizing that source's clock also selects $H(c)$. Low-norm sources are excluded by the uniform $c/4$ deficit. The same conclusions therefore hold for near-optimal sources with independently optimized clocks. This concerns source stability of the finite quintic simple envelope; it supplies no new double/simple radius coefficient, arithmetic positivity proof or actual $\Xi$ zero simplicity. We now return to endpoints and radii of the complete two-class experiment.

**Four spatial probes distinguish the source orbits.** Equal peaks at the switch do not prevent spatial readings from distinguishing the source geometries. Here is a complete manual derivation in the same simple-source experiment, not Lean verification. Retain the preceding $U$, $\lambda\in\mathcal I$, $h\in[0,H_*]$ and $9/10\le b\le11/10$; the physical clock still ends at $H(c)$. Write $I_v(x,h)=I_{P_1}(x,h)$, $X=x_*(\epsilon,v,h)$ and $p_j=\sum_i v_i^j$. Take four readings around an approximate centre $\zeta=X+e$ and define

$$
\begin{aligned}
D_d(\zeta)&=I_v(\zeta+d,h)-I_v(\zeta-d,h),\\
\mathcal Z_v(\zeta,h)&=\frac{25}{32}D_{1/2}(\zeta)
-\frac{289}{256}D_{1/4}(\zeta),\\
\mathcal K&=\frac{111}{256},&\mathcal B&=-\frac{5064}{7225}.
\end{aligned}
$$

There are common $e_0,\epsilon_0>0$ and $C<\infty$ such that, uniformly on the entire four-dimensional unit ball, the listed clocks, $0<\epsilon<\epsilon_0$ and $|e|\le e_0$,

$$
\begin{aligned}
\left|\mathcal Z_v(X+e,h)-\mathcal K\epsilon^3p_3\right|
&\le C\left(\epsilon^5+\epsilon^4|e|+|e|^3\right),\\
|\mathcal Z_{\rm obs}-\mathcal Z_v|&\le\frac{489}{128}\eta.
\end{aligned}
$$

The second line assumes separately bounded deterministic additive errors of absolute value at most $\eta$ in each scalar reading; no probabilistic independence is required. The four absolute weights sum to exactly $2(25/32+289/256)=489/128$, so the triangle inequality proves that line. Choose $e_0\le1/16$ and reduce $\epsilon_0$ so all four probes remain in the original centre interval. Neither the height nor the clock is extended. All constants and small-budget cutoffs are existential, rather than numerically certified finite operating points.

**Deflating the local heat root and cancelling centre error.** Let $e_j$ be the elementary symmetric functions of the four coordinates, with $e_1=s$. The finite heat polynomial is exactly

$$
\begin{aligned}
T_hP_1(z)&=z-\epsilon s(z^2+2h)+\epsilon^2e_2(z^3+6hz)\\
&\quad-\epsilon^3e_3(z^4+12hz^2+12h^2)
+\epsilon^4e_4(z^5+20hz^3+60h^2z).
\end{aligned}
$$

At $\epsilon=0$, the derivative at the origin root is one. The real analytic implicit function theorem and compactness of the parameters give a unique simple real root $R$ near zero on a common analytic neighbourhood. Reflection makes $R$ odd in $\epsilon$. Substituting $R=a\epsilon+d\epsilon^3+O(\epsilon^5)$ gives $a=2hs$ and $d=4h^2(s^3-3se_2+3e_3)=4h^2p_3$. Thus

$$
\begin{aligned}
R&=2hs\epsilon+4h^2p_3\epsilon^3+O(\epsilon^5),\\
T_hP_1(z)&=(z-R)V(z),&V(z)&=\sum_{j=0}^4 b_jz^j,\\
b_0&=1+O(\epsilon^2),&
b_j&=(-\epsilon)^je_j+O(\epsilon^{j+2}),\quad 1\le j\le4.
\end{aligned}
$$

The last line follows directly by synthetic division from the highest coefficient down: $b_j=[z^{j+1}]T_hP_1+Rb_{j+1}$, with $b_5=0$. Heat corrections have at least two extra powers of $\epsilon$, and $R=O(\epsilon)$ preserves the estimate; reflection also gives $b_j$ parity $j$. These are finite polynomial identities, without an assumption that all roots remain real after positive heat. Only the local root $R$ must be real.

On a fixed disk slightly larger than $|z|\le2$, $V$ is uniformly close to one. Expanding the analytic quotient gives real coefficients $\ell_j$ such that

$$
\begin{aligned}
-V'/V&=\ell_0+\ell_1z+\ell_2z^2+\ell_3z^3
+O_{C^2}(\epsilon^5),\\
\ell_j&=\epsilon^{j+1}p_{j+1}+O(\epsilon^{j+3}),\qquad 0\le j\le3,\\
I_v(x,h)&=f(x-R)+\ell_1+2\ell_2x+\ell_3(3x^2-1)
+O_{C^2}(\epsilon^5),\\
f(t)&=\frac1{1+t^2}.
\end{aligned}
$$

Here $O_{C^2}$ controls the reading and two $x$ derivatives together. Indeed, the coefficient of $z^j$ in the quotient has no power below $\epsilon^{j+1}$, has parity $j+1$, and has its leading term given by Newton identities; terms with $j\ge4$ start at least at $\epsilon^5$. Uniform analytic bounds on the larger disk control the remainder and the required derivatives, so this is more than a pointwise series calculation. Taking the imaginary part removes the real constant $\ell_0$. The known bound $X=O(\epsilon)$ and peak stationarity give

$$
\begin{aligned}
0&=f'(X-R)+2\ell_2+6\ell_3X+O(\epsilon^5),\\
X-R&=\epsilon^3p_3+O(\epsilon^5),\\
X&=2hs\epsilon+(1+4h^2)p_3\epsilon^3+O(\epsilon^5).
\end{aligned}
$$

The first line and $f'(t)=-2t+O(t^3)$ first give $X-R=O(\epsilon^3)$; substitution then gives the second line. Put $t=\zeta-R$. The symmetric difference of the local pole satisfies the exact identity

$$
\begin{aligned}
\frac{(1+d^2)^2}{4d}\,[f(t+d)-f(t-d)]
&=\frac{-t}{1+\beta_dt^2+\gamma_dt^4},\\
\beta_d&=\frac{2(1-d^2)}{(1+d^2)^2},&
\gamma_d&=\frac1{(1+d^2)^2}.
\end{aligned}
$$

Take $d=1/2,1/4$ and subtract. The respective weights $25/32,289/256$ cancel the $-t$ term exactly, leaving $\mathcal B t^3+O(t^5)$ from the local pole, where $\mathcal B=\beta_{1/2}-\beta_{1/4}=24/25-480/289$. The remote constant $\ell_1$ also cancels, the linear term contributes $\mathcal K\ell_2$, and the quadratic term contributes $3\mathcal K\ell_3\zeta$, since $(1+(1/2)^2)^2-(1+(1/4)^2)^2=\mathcal K$. Together with $t=e+O(\epsilon^3)$ and $\zeta=O(\epsilon)+e$,

$$
\mathcal Z_v=\mathcal B t^3+O(t^5)
+\mathcal K\ell_2+3\mathcal K\ell_3\zeta+O(\epsilon^5)
=\mathcal K\epsilon^3p_3
+O(\epsilon^5+\epsilon^4|e|+|e|^3).
$$

This proves the stated uniform error bound, including repeated or zero compact coordinates and $v=0$, without differentiating a selected source maximizer.

**From near-optimality to an orbit label.** On $W_0$, $p_3=0$; on $W_1$, $p_3=\pm(1/4+O(\epsilon))$. The latter also follows directly from $p_3(v_{1-\delta})=1/4-3\delta/4+O(\delta^2)$. On the unit ball $\|\nabla p_3\|\le3$, so $p_3$ is $3$-Lipschitz. If $S-M(c,v,h)\le\rho$, the preceding stability bound gives distance to $W_0\cup W_1$ at most $C\sqrt\rho/c$. When $\rho=o(c^2)$, positive separation of the two orbits places the source close to exactly one orbit type. For its associated label,

$$
\begin{aligned}
\frac{\mathcal Z_{\rm obs}}{\mathcal Kc^{3/2}}
&=\begin{cases}
O(\sqrt\rho/c+c+E),&\text{near }W_0,\\
\pm1/4+O(\sqrt c+\sqrt\rho/c+c+E),&\text{near }W_1,
\end{cases}\\
E&=\frac{c^2|e|+|e|^3+\eta}{c^{3/2}}.
\end{aligned}
$$

Consequently, along any family satisfying the following conditions and for sufficiently small $c$, the threshold $|\mathcal Z_{\rm obs}|=\mathcal Kc^{3/2}/8$ identifies the orbit type:

$$
\rho=o(c^2),\qquad e=o(\sqrt c),\qquad\eta=o(c^{3/2}).
$$

Equivalently, sufficiently small fixed positive constants in the three normalized error bounds also suffice after reducing the common budget cutoff; these constants are not evaluated here. At the natural peak-loss scale $\rho=O(c^3)$, the source-distance term is $O(\sqrt c)$. Physical sources require $\rho>0$, while compact sources permit $\rho=0$. This identifies the geometric neighbourhood that produced the data, without guaranteeing that it is the globally winning branch: when the exact branch gap is below the tolerance, both types can be near-optimal. At the exact switch their peaks agree, yet the spatial contrast distinguishes their geometry. Reflection reverses the contrast sign, so the absolute-value decision respects common reflection; permutations leave the readings unchanged.

The error bound between the approximate centre and that source's actual peak remains an input. These four readings have not been proved to acquire the peak themselves, and this is not a four-sample simple-versus-double classification theorem.

**Sharp boundaries for the specified observation experiment.** For the balanced compact source, symmetry gives $X=R=p_3=0$. At $e=\tau\epsilon$, the expansions above give, uniformly for bounded $\tau$ and permitted clocks,

$$
\begin{aligned}
\frac{\mathcal Z_{v_0}(\tau\epsilon,h)}{\epsilon^3}
&\longrightarrow\mathcal B\tau^3,&
\frac{\mathcal Z_{v_\kappa}(X,h)}{\epsilon^3}
&\longrightarrow\mathcal K/4,\\
\tau_0&=-\left(\frac{\mathcal K}{4|\mathcal B|}\right)^{1/3}.
\end{aligned}
$$

At the exact switch $\lambda_*(\epsilon,h)$, divide the difference of the two contrasts by $\epsilon^3$. Its lower coefficients vanish identically, so the quotient extends analytically to $\epsilon=0$. At $\tau=\tau_0$, its $\tau$ derivative is $3\mathcal B\tau_0^2\ne0$. The implicit function theorem gives $e=\epsilon[\tau_0+O(\epsilon)]$ for which the miscentred balanced source and centred 3:1 source have exactly equal contrasts, with both probe banks still in the original interval. Thus arbitrary $O(\sqrt c)$ centre errors cannot guarantee a uniformly vanishing normalized moment error for this fixed scalar contrast; sufficiently small fixed multiples can still satisfy the preceding identification bound.

This is not an impossibility theorem for every estimator using the four individual readings: their uncancelled common odd component may carry centre information. For one unweighted symmetric pair, the local pole term is $-4de/(1+d^2)^2+O(e^3)$; isolating an $\epsilon^3$ moment signal through that difference alone requires $e=o(\epsilon^3)$. The four-probe cancellation relaxes this to $e=o(\epsilon)$, with sharpness referring only to the error-propagation power for this fixed contrast.

A separate boundary concerns independently bounded additive noise. Treat the centre coordinate as an unreported nuisance and observe only the four-dimensional true-centred record. Put $\mathcal U=\{-1/2,-1/4,1/4,1/2\}$. Then

$$
\begin{aligned}
\mathcal R_v&=(I_v(X+u,h))_{u\in\mathcal U},\\
I_v(X+u,h)&=f(u)+\epsilon^2p_2
+\epsilon^3p_3[2u+f'(u)]+O(\epsilon^4),\\
\frac{\|\mathcal R_{v_\kappa}-\mathcal R_{v_0}\|_\infty}{\epsilon^3}
&\longrightarrow\frac9{100}.
\end{aligned}
$$

The second line follows by substituting $X-R=\epsilon^3p_3+O(\epsilon^5)$ into the reading expansion. Both compact branches have $p_2=1$, while their third moments differ by a quantity tending to $1/4$. On this probe bank the maximum of $|2u+f'(u)|=|2u[1-(1+u^2)^{-2}]|$ is $9/25$, attained at $|u|=1/2$. The last line therefore holds at the exact switch and throughout the moving window. The midpoint of the records lies half their distance from each; the separately bounded noise boxes overlap at $(9/200+o(1))c^{3/2}$. Combined with identification for sufficiently small noise above, the power $c^{3/2}$ is sharp for these four true-centred readings with centre location unreported. This does not assert that $9/200$ is the optimal constant for the contrast or a larger observation experiment; if $X$ is reported as well, this lower bound cannot be applied directly to the augmented data.

Finally transfer these witnesses to physical sources. Multiply each compact branch by $1-\delta$, then add a generic zero-sum perturbation of norm less than $\delta/100$, making the four reciprocals distinct and nonzero while retaining strict drift and norm slack. The original raw reading, stripped reading and tail remain bounded respectively by $1+2\sqrt c\le2+c$, $1+c\le2+c$ and $c<1/4$. Analytic bounds give $\nabla_vM=O(c)$; taking $\delta=o(c^2)$ makes the peak loss $o(c^3)$. The nonzero denominator and continuous peak location transfer the contrast, centred-record and noise-overlap asymptotics to these exact quintics. The nonzero $\tau$ derivative at the exact contrast collision persists under sufficiently small source perturbations, so retuning $e$ retains an exact collision. Repeated coordinates still prevent physical attainment of the compact maximum.

**One reading with the original zero registered.** The preceding noise lower bound depends on the centre location being unreported. If the prepared simple zero's original coordinate is known and the same permitted clock $0\le h\le H(c)$ is supplied, heat-induced displacement becomes an observable signal. Retain the first-switch window and the same compact simple-source class, with $S-M(c,v,h)\le\rho$. This assumes source near-optimality; the reading below does not certify it. All constants and small-budget cutoffs remain existential, unevaluated results of manual derivation.

Read only at the original coordinate $x=1/2$ and subtract a balanced reference computed from the known parameters. To distinguish this reference from the balanced peak $B$, denote it by $J_0$:

$$
\begin{aligned}
J_0(c,h)&=I_{v_0}(1/2,h),&Y_v&=I_v(1/2,h)-J_0(c,h),\\
w(c,h)&=\sqrt c\left(\frac{32}{25}h+\frac c4\right)>0,\\
A_0&=1-3ch+\frac{15}{4}c^2h^2,&A_2&=-\frac c2+\frac54c^2h,&A_4&=\frac{c^2}{16},\\
J_0(c,h)&=\operatorname{Im}\left[-\frac{A_0+3A_2z^2+5A_4z^4}
{z(A_0+A_2z^2+A_4z^4)}\right],\qquad z=1/2+i.
\end{aligned}
$$

This formula follows from $T_hP_{v_0}(z)=z(A_0+A_2z^2+A_4z^4)$, with a nonzero denominator by the preceding bound. It requires neither another reference-source measurement nor the unknown source's peak location. Let $\eta$ bound the total deterministic additive error in $Y_v$, including any numerical reference-evaluation error; no probabilistic assumption is made.

Reuse local-root deflation to prove a uniform single-reading expansion. Since $f'(1/2)=-16/25$, $\ell_1=cr+O(c^2)$, $\ell_2=\epsilon^3p_3+O(\epsilon^5)$ and $\ell_3=O(c^2)$, throughout the unit ball and permitted clocks,

$$
\begin{aligned}
I_v(1/2,h)&=f(1/2)+cr
+\epsilon\left(\frac{32}{25}hs+cp_3\right)+O(c(h+c)),\\
Y_v&=c(r-1)+\epsilon\left(\frac{32}{25}hs+cp_3\right)
+O(c(h+c)).
\end{aligned}
$$

Explicitly, $f(1/2-R)=f(1/2)-Rf'(1/2)+O(R^2)$; the root-expansion correction is $O(h^2\epsilon^3+\epsilon^5)$, and $R^2=O(h^2c+\epsilon^{10})$. Using $h^2\le H_*h$ bounds these errors and the remote remainder by $O(c(h+c))$; expanding the balanced reference in the same way gives the second line. Thus relative precision is retained when $h/c$ tends to zero, a finite value or infinity.

Put $d_\rho=C\sqrt\rho/c$. The preceding stability theorem gives both distance at most $d_\rho$ to $W_0\cup W_1$ and $1-r\le C\rho/c$. The latter is essential: orbit distance tending to zero alone would not control $c(r-1)$ at the smaller zero-clock signal scale. For $0\le\rho\le c^2$, use $w\ge c^{3/2}/4$ to obtain

$$
\frac{|c(r-1)|}{w}\le C\frac\rho w\le C\sqrt c,
\qquad \frac{c(h+c)}w\le C\sqrt c.
$$

On the unit ball, $s$ and $p_3$ are respectively $2$- and $3$-Lipschitz. Both vanish on $W_0$; the positive-sum $v_\kappa$ has $s=\kappa=1+O(\epsilon)$ and $p_3=1/4+O(\epsilon)$, with both signs reversed under reflection. Therefore, uniformly for sufficiently small $c$,

$$
\begin{aligned}
\frac{|Y_v|}w&\le C_1(d_\rho+\sqrt c),&&\text{near }W_0,\\
\left|\frac{|Y_v|}w-1\right|&\le C_1(d_\rho+\sqrt c),&&\text{near }W_1.
\end{aligned}
$$

Here each case means distance at most $d_\rho$ to that orbit. When $\rho=o(c^2)$, the uniformly separated orbits give a unique nearby type. These bounds and the triangle inequality show that, along every parameter family satisfying the following conditions, threshold $|Y_{\rm obs}|=w/2$ eventually distinguishes balanced from 3:1/reflected type correctly:

$$
\rho=o(c^2),\qquad \limsup\frac\eta w<\frac12.
$$

Declare readings below the threshold balanced and the rest 3:1 type; the strict upper limit leaves a fixed positive margin on both sides. This identifies the geometry producing the data. If the exact branch gap is below $\rho$, both types can be near-optimal, so it does not identify the globally winning branch.

**The sharp noise boundary for this observation model.** At the exact switch, both compact branches are maximizers. The single-reading expansion gives $Y_{v_\kappa}=w+O(\epsilon w)$ and $Y_{v_0}=0$. Closed noise intervals around two real records intersect exactly when their radius reaches half the record distance: necessity is the triangle inequality, and sufficiency follows by taking the midpoint. Thus this experiment's first-order indistinguishability boundary is $w[1+O(\sqrt c)]/2$, matching the rule above. Equality is a boundary, excluded from the strict sufficient condition. The same supplied parameters permit both types at the switch, so zero unknown-source readings cannot distinguish them.

Adding the other original coordinate $x=-1/2$ does not improve this leading constant. Retaining both individual records, remote terms of even parity differ by only $O(c^2)$ between the two unit-norm branches; the local pole's first-order displacement and $2\ell_2x$ reverse sign at opposite coordinates. Hence

$$
\begin{aligned}
\mathcal R_v^{\rm orig}&=(I_v(-1/2,h),I_v(1/2,h)),\\
\mathcal R_{v_\kappa}^{\rm orig}-\mathcal R_{v_0}^{\rm orig}
&=(-w,+w)+O(\sqrt c\,w).
\end{aligned}
$$

The remainder remains $O(c(h+c))$, so this also holds uniformly for clocks tending to zero. Two-dimensional infinity-norm noise boxes likewise intersect at half the distance, using the coordinatewise midpoint. The midpoint is a possible noisy data record, not a new physical source; no optimality for other probe positions, added coordinates or arbitrary source classes is asserted.

Reuse the strict physical approximation: multiply each compact branch by $1-\tau$, then add a generic zero-sum perturbation of norm less than $\tau/100$. With $\tau=o(c^2)$, the four reciprocals are distinct and nonzero, the original zero stays registered, and drift and norm constraints have strict slack. The original raw, stripped and tail budgets remain respectively $1+2\sqrt c\le2+c$, $1+c\le2+c$ and $c<1/4$. Since $\nabla_vM=O(c)$, the switch peak deficit is $o(c^3)$; uniform analytic bounds on the readings and $w\ge c^{3/2}/4$ make record changes $o(w)$. Actual quintics with $\rho=o(c^2)$ therefore approach the noise boundary, without physical attainment of the maximum.

The noise boundary has a clock crossover:

$$
\begin{aligned}
h=0:&\quad w/2=c^{3/2}/8,\\
h=ac:&\quad w/2=c^{3/2}(16a/25+1/8),\\
h/c\to\infty:&\quad w/2\sim(16/25)h\sqrt c,\\
h=H(c):&\quad w/2\sim\sqrt c/51200.
\end{aligned}
$$

The second line uses fixed $a\ge0$ and the third uses permitted clock families; the last only expands with $H(c)\to H_*$, retaining the original physical clock. A fixed positive heat clock exposes the first reciprocal moment through displacement; at zero clock only third-moment asymmetry remains.

Origin registration has its own cost. For a small uncorrected position offset $e$, uniform differentiability gives $|I_v(1/2+e,h)-I_v(1/2,h)|\le C_2|e|$. Thus this rule survives $e=o(w)$ with the same strict margin for total error; $f'(1/2)=-16/25$ confirms linear sensitivity. This is an error-propagation bound for the rule, not a lower bound for all estimators. The physical offset is $ye$. Errors in supplied $c,h$ also affect the reference and threshold and are not estimated here. An unreported clock does not supply $J_0$ or $w$; independently clock-optimized fixed near-optimal sources still select the original $H(c)$, but an arbitrary near-optimal joint observation need not occur exactly at the final clock. An unreported independent translation of each source removes the original-origin information used here, so the centred four-reading noise lower bound cannot be transferred directly to this single registered reading.

The four-probe estimates include $h=0$ and are uniform over the permitted clocks; independently optimized clocks still use exactly the original $h=H(c)$. The same leading term also applies to a single observation at any permitted clock, without treating different sources' clocks as equal. In physical coordinates the height is $y$, horizontal displacements are $\pm y/4,\pm y/2$, and centre error is $ye$; source distances retain the budget-normalized reciprocal metric. This geometric discriminator for finite simple sources gives neither a degree-free conclusion nor actual $\Xi$ simplicity, an independent arithmetic RH route or general Hecke, Dedekind or Artin GRH. We now return to the original simple/double endpoint and radius question.

**Endpoint localization and the robust threshold.** Let $S_c(b)$ be the maximum scalar over $U$, $|x|\le b$, $0\le h\le H(c)$, and $D_c(b)$ the corresponding minimum over $V_c$. Compactness, continuity and physical density identify these with the physical supremum and infimum. Substituting $x=br$, $|r|\le1$, proves continuity in $b$; $S_c$ is nondecreasing and $D_c$ nonincreasing. The preceding peak calculation gives $S_c(b)=1+c+O(c^2)$ near one, with each maximizing simple centre at $O(\epsilon)$.

The double minimum occurs exactly at $x=\pm b,h=H(c)$. To justify this, the zero-time baseline $2/(1+x^2)$ has a fixed strict gap between $|x|\le9/10$ and outer endpoints near one; it persists throughout $[0,H_*]$ and under the uniform small-$c$ perturbation. Derivative signs on the outer strip follow directly from these polynomials:

$$
\begin{aligned}
\mathcal D&=(x^2-1+2h)^2+4x^2,\\
N_x&=(1+x^2)^2+4h(1-x^2)-12h^2,&\partial_xj_2&=-4xN_x/\mathcal D^2,\\
N_h&=3x^4+2x^2-1+4h(x^2+1)-4h^2,&\partial_hj_2&=-4N_h/\mathcal D^2.
\end{aligned}
$$

On $9/10\le|x|\le11/10$, $0\le h\le H_*$, both $N_x,N_h>0$: the perturbation in the first is less than $1/1000$ in absolute value, while $(1+x^2)^2\ge1$; the heat-free part of the second exceeds two. The denominator has positive lower and finite upper bounds there, so both negative derivatives have uniform strict margins, preserved by the actual sources in $C^1$. Moving outwards in position and forwards in time reduces the reading. Reflecting all reciprocal roots reflects the centre, so the two endpoint envelopes agree. Thus

$$
D_c(b)=\min_{v\in V_c}I_{P_2}(b,H(c)),\qquad
D_c(\beta_{\rm heat})=S_c(\beta_{\rm heat}).
$$

Each function in the first minimum has a negative $b$ derivative uniformly bounded away from zero. Using a minimizing vector at the smaller endpoint and integrating proves that $D_c$, hence $D_c-S_c$, is locally strictly decreasing. The gap is positive at radius zero and negative at $b=1$, since $H(c)\to H_*>0$, $j_2(1,H(c))<1$ and $S_c(1)\ge1$. Uniform baseline estimates confine every zero to a small neighbourhood of $b_0(H(c))$. Continuity and strict decrease give exactly one zero; global monotonicity makes the gap positive below it and negative above it. The fixed-final-clock double envelope is also $D_c$, while $S_f=S_u$ throughout this neighbourhood. The two exact gaps coincide, so their unique zeros satisfy $\beta_f=\beta_u$.

Half the positive gap is the midpoint threshold tolerance. At the critical point physical density supplies opposite-label records arbitrarily close together, whose midpoint defeats every positive uniform tolerance. Above it, density supplies an actual simple reading $s_0<2$ and a smaller actual double endpoint reading. At centre zero the same double source and clock give $2+O(\epsilon)>s_0$; nonzero denominators and the intermediate value theorem yield an exact scalar collision. Larger radii reuse a witness just above the threshold. The same proof works with both clocks fixed at $H(c)$: the simple-envelope bound $1+O(c)$ and centre-zero comparison still hold.

**An exact double envelope unattained by physical sources.** Choose a fixed small closed neighbourhood $J\subset(9/10,11/10)$ of the limiting radius $b_0(H_*)$; it contains the critical radius for sufficiently small $c$. The following statements are uniform for $b\in J$. Put $H=H(c)$, $z=b+i$, $Q_j=T_Hz^j$, $A_0=Q_3/Q_2$ and $B_0=Q_4/Q_2$; primes denote $z$ derivatives. With $e_2=(s^2-p_2)/2$, $e_3=v_1v_2v_3$, the exact identity $T_HP_2=Q_2-\epsilon sQ_3+ce_2Q_4-\epsilon^3e_3Q_5$ gives this logarithmic-derivative expansion:

$$
\begin{aligned}
F_{c,b}(v)&:=I_{P_2}(b,H)=j_2(b,H)+\epsilon s\ell+c(ap_2+ds^2)+O_{C^2}(\epsilon^3),\\
\ell&=\operatorname{Im}A_0'=-2H\partial_xj_2,&
d&=\tfrac12\operatorname{Im}[(A_0^2)'-B_0'],\\
B_0&=z^2+10H-\frac{8H^2}{z^2+2H},&
a&=\tfrac12\operatorname{Im}B_0'=1+8H^2\operatorname{Im}\frac z{(z^2+2H)^2}>\frac{99}{100}.
\end{aligned}
$$

The remainder includes two derivatives in $v$: finite heat polynomials and the nonzero denominator are analytic on a fixed compact neighbourhood, so parameter Taylor estimates and these derivatives are uniform. The last bound uses $|z|<3/2$ and $|z^2+2H|\ge1-2H$, giving $a\ge1-12H_*^2/(1-2H_*)^2>99/100$. In fixed-sum directions the second derivatives of the $s,s^2$ terms vanish, so $w^T\nabla^2F_{c,b}\,w=2ca\|w\|^2+O(c^{3/2})\|w\|^2\ge c\|w\|^2$. Symmetry and integration along the same fixed-sum segment therefore give the strict variance bound

$$
F_{c,b}(v)\ge F_{c,b}(\bar v)+\frac c2\|v-\bar v\|^2.
$$

The averaged vector remains feasible, so every compact minimizer is diagonal. Put $g(s)=F_{c,b}(s/3,s/3,s/3)$; then $g'(s)=\epsilon\ell(b,H)+O(c)$ uniformly for $|s|\le\sqrt3$. Since $H(c)\ge H_*/2>0$, the strict spatial derivative sign gives a uniform positive lower bound for $\ell$. Sufficiently small $c$ makes $g'>0$; its retained $O(c)$ term cannot be ignored. The unique right-endpoint compact vector and the entire local double envelope are consequently

$$
\begin{aligned}
s_*&=-\min\{\kappa,\sigma_c\},&t_*&=\epsilon s_*/3,&v_*&=(s_*/3,s_*/3,s_*/3),\\
W_t&=Q_2-3tQ_3+3t^2Q_4-t^3Q_5,&
D_c(b)&=\operatorname{Im}\left[-\frac{W_{t_*}'(b+i,H)}{W_{t_*}(b+i,H)}\right].
\end{aligned}
$$

Here $Q_j(z,H)=T_Hz^j$; the unique left-endpoint vector is $-v_*$. Since $\kappa>0$, we have $t_*\ne0$, and $z^2(1-t_*z)^3$ has a triple nonorigin root, excluded by the physical simple-root promise. Every actual double vector is non-diagonal, making the variance bound strict. Endpoint and clock localization thus put every one of its allowed readings strictly above $D_c(b)$. First contract $v_*$ to $\lambda v_*$, $\lambda<1$; the exact raw formula supplies strict slack. Add a sufficiently small $(\delta,0,-\delta)$ to make the coordinates distinct and nonzero. As $\lambda\uparrow1,\delta\to0$, all budgets hold and actual endpoint readings tend to $D_c(b)$. It is the true physical infimum, but is unattained.

At $b=\beta_{\rm heat}$ put $\Theta=S_c(b)=D_c(b)$. Every actual simple scalar is at most $\Theta$; every actual double scalar is strictly greater than $\Theta$. Declaring reports at or below $\Theta$ simple therefore classifies exactly, without deciding whether the simple supremum is attained. Physical approximation in both classes still defeats every positive uniform error allowance. No positive margin or closed-form algorithm for the threshold is asserted. The known fixed-final-clock variant shares this envelope and critical radius, so the same endpoint proof applies. Optimizer selection requires sufficiently small budgets, rather than every $c<1/4$. It is not uniform as the clock cutoff tends to zero, since $\ell=0$ at zero time.

**The next radius coefficient and the cost of unknown clocks.** Now write $H=H(c)$, $b_0=b_0(H)$ and $\sigma=\sigma(\kappa)$. The exact support formula and the 1-Lipschitz property of $\min\{\kappa,\cdot\}$ give $s_*=-\sigma+O(c)$, including at $\kappa=\sqrt{12/7}$. Substitution into the exact double expansion, with $p_2=s_*^2/3$, gives uniformly for $b\in J$

$$
D_c(b)=j_2(b,H)-\epsilon\sigma\ell(b,H)
+c\sigma^2\left(\frac{a(b,H)}3+d(b,H)\right)+O_\kappa(\epsilon^3).
$$

The $O(c)$ support correction contributes only $O(\epsilon^3)$; the original raw-reading cap $\sqrt{12/7}$ cannot be replaced by $\sqrt3$. At $z=b_0+i$, we have $Q_2=2ib_0$. Direct differentiation of $B_0=z^2+10H-8H^2/Q_2$ and $A_0=z-2Hq_2^0$ gives

$$
\begin{aligned}
j_2&=1,&j_{2,x}&=-1/b_0,&j_{2,xx}&=3/b_0^2-2,\\
a&=1-2H^2/b_0^2=\mathcal A(H),&d&=2H^2j_{2,xx},&\ell_x&=-2Hj_{2,xx}.
\end{aligned}
$$

Insert a trial radius $b_0+B_1\epsilon+B_2c$ into the double expansion. The first-order coefficient is $j_{2,x}B_1-\sigma\ell$, so $B_1=-2H\sigma$. Its second-order coefficient is

$$
\begin{aligned}
j_{2,x}B_2+\tfrac12j_{2,xx}B_1^2-\sigma\ell_xB_1
+\sigma^2(a/3+d)
&=j_{2,x}B_2+\sigma^2a/3,\\
B_2&=-b_0(1-\sigma^2\mathcal A(H)/3).
\end{aligned}
$$

The first line uses $d=2H^2j_{2,xx}$ to cancel the displacement curvature terms. Setting it equal to the simple peak's order-$c$ coefficient one gives the second line. Consequently $D_c(b_{\rm app})-(1+c)=O_\kappa(c^{3/2})$. All Taylor derivatives are bounded on $J$, and both actual gaps $G_j=D_c-S_j$ have this residual at the trial radius. The strict double derivative bound and monotonicity of the simple envelopes give a fixed $\gamma>0$ with $G_j(b_2)-G_j(b_1)\le-\gamma(b_2-b_1)$ for $b_1<b_2$. Comparing with the unique zero gives $|\beta_j-b_{\rm app}|\le|G_j(b_{\rm app})|/\gamma$. Thus coefficient matching yields a genuine remainder bound.

The original clock itself satisfies $H(c)=H_*(1-c+O(c^2))$, so $b_0(H(c))=b_*+(H_*/b_*)c+O(c^2)$. Expanding $b_{\rm app}$ proves the stated constant-coefficient formula; freezing the clock at $H_*$ would lose $H_*/b_*$. Clock-set inclusion and $0\le S_u-S_f\le Cc^2$ alone give $0\le\beta_f-\beta_u\le Cc^2/\gamma$ by the same strict-decrease bound, stronger than subtracting two $O(c^{3/2})$ expansions. Here final-clock selection gives the sharper identity $S_u=S_f$, so the gaps and radii coincide exactly: the earlier nonnegative $O_\kappa(c^2)$ radius difference is identically zero.

The constants $M_\kappa,c_\kappa$ and new remainder bounds are existential and unevaluated. The simple-envelope remainder is $O(c^3)$; no new order-$c^{3/2}$ radius coefficient or complete positive-time minimax curve is evaluated. The simple final-clock argument is uniform down to $h=0$, but double-optimizer selection still requires $H\sqrt c$ to dominate $O(c)$ and is therefore nonuniform as the clock cutoff tends to zero. The formal order-$c$ coefficient $-1+\sigma^2/3$ obtained by sending $H\to0$ after the small-budget expansion need not equal the actual zero-time coefficient; it is not a crossover formula when $\sqrt c$ and $H$ are comparable. Every earlier explicit zero-time estimate is retained. Scalar collisions imply neither full complex equality, actual $\Xi$ simplicity nor other arithmetic generalizations. The original page's [two positive-time operating points](appendix-m-remote-noise-boundary.md#sec-appm-local-quadrature-wider-window) still supply explicit noise constants.
