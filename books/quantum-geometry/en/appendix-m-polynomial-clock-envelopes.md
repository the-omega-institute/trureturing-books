# Polynomial heat envelopes and critical-degree deformation {#sec-appm-polynomial-clock-envelopes}

Remote-root count changes the optimal observation clock under preparation budgets. The [quintic acquisition comparison](appendix-m-positive-clock-acquisition.md#sec-appm-positive-clock-acquisition) supplies the four-root fourth-order jet, final-clock theorem and exact balanced peak. Here retain its $\epsilon,c,y,C_0,\alpha,K,T,H(c),H_*$ and original reading, first treating six remote roots with equal-size groups, then five with quadratic cancellation. These comparisons are manual proofs, not Lean verification; they change only the auxiliary source degree and leave the original quintic radii intact.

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

The decreasing quantity is the global envelope, not every source. For example, $(1,1,-1,-1,0,0)/2$ has $r=1,p_4=1/4$, so its leading individual clock derivative is $c^2/2>0$; zero-sum perturbations with norm slack give actual septics with that sign. An even balanced number $n$ of remote roots gives clock coefficient $10/n-2$ in the universal fourth-order formula: $1/2$ for four roots and $-1/3$ for six. Only the global argument above promotes the six-root coefficient to an exact envelope conclusion. This supplies no classification of other degrees, actual $\Xi$ simplicity or independent arithmetic RH proof. The critical five-remote-root case below requires higher-order optimization.

**Five remote roots: cancellation forces a deformed optimizer.** Between the four-root positive quadratic clock coefficient and the six-root negative one lies a critical case. Retain every numerical preparation budget above, but now take a simple origin and five distinct nonzero real remote roots, hence an exact sextic. Fix $1/\sqrt5<\kappa<3/\sqrt5$. Define $U_6,M_6,S_6$ by the preceding formulas with five coordinates and $P_v(z)=z\prod_{i=1}^5(1-\epsilon v_i z)$. There is an unevaluated $0<c_{6,\kappa}\le1/4$ such that, for $0<c<c_{6,\kappa}$, simultaneously for $9/10\le b\le11/10$ and $0\le h\le H_*$, every compact maximizer is a permutation of the following vector or its common negative:

$$
\begin{aligned}
v(t)&=\frac{(1+2t,1+2t,1+2t,-1+3t,-1+3t)}{\sqrt{5(1+6t^2)}},\\
t_*(c,h)&=L(h)c+O(c^2),\\
L(h)&=\frac{3(1+4h-20h^2)}{50(1-10h)}>0.
\end{aligned}
$$

The branch $t_*$ is unique and analytic near zero, with uniform remainders including one clock derivative. Its norm is exactly one, its drift cap is inactive, and each source has a unique interior maximizing centre. The positive group grows while the negative group's magnitudes shrink; equal magnitudes are not exact maximizers. The complete envelope obeys

$$
\begin{aligned}
S_6(c,h)&=1+c-\frac{c^2}{5}+A(h)c^3+O(c^4),\\
A(h)&=\frac{6+64h-320h^2}{125},\\
\partial_hS_6&=\frac{64(1-10h)}{125}c^3+O(c^4)\ge\frac{c^3}{4}>0,\\
S_6(c,H(c))-S_6(c,0)&=\frac{64H(c)-320H(c)^2}{125}c^3+O(H(c)c^4).
\end{aligned}
$$

Thus the original clock interval selects its final endpoint, with a positive cubic gain after the quadratic clock term cancels. The physical supremum equals this compact maximum and is unattained. These statements require the strict fixed-cap interval above; neither cap endpoint, a universal numerical cutoff nor a new quintic acquisition radius is asserted. Here is the complete manual argument.

**Global optimization before coefficient evaluation.** The degree-seven denominator and analytic-centre estimates above also apply to degree six. More sharply, $|T_hP/P-1|\le30h+180h^2+120h^3<1/1000$. The same fourth-order Newton-identity calculation gives

$$
\begin{aligned}
M_6&=1+cr+c^2E_h(v)+c^3R(c,v,h),\\
E_h&=(10h-1)p_4-2hr^2=-r^2/5-(1-10h)q,\\
q&=p_4-r^2/5\ge0,&5p_4-r^2&=\sum_{i<j}(v_i^2-v_j^2)^2,\\
x_*&=2hs\epsilon+(1+4h^2)p_3\epsilon^3+O(\epsilon^5).
\end{aligned}
$$

The fifth elementary symmetric coefficient stays in $R$; it is not discarded. Analyticity and reflection make the peak even in $\epsilon$ and analytic in $c$, with uniform $C^2_v$, $C^1_h$ and required mixed derivative bounds on $R$. Compare a maximizer with $v_6^0=(1,1,1,-1,-1)/\sqrt5$, which has strictly feasible drift. Taking $|R|\le B$ gives

$$
(c-2c^2/5)(1-r)+(1-10h)c^2q\le2Bc^3.
$$

Consequently $1-r=O(c^2)$ and $q=O(c)$. Every limiting maximizer has norm one and all magnitudes $1/\sqrt5$; its possible sums are $(-5,-3,-1,1,3,5)/\sqrt5$. The two strict cap inequalities admit exactly the three-positive/two-negative patterns and their reflections, with inactive drift. Compactness concentrates every maximizer into arbitrarily small neighbourhoods of these twenty points, uniformly in clocks and centre intervals. In such neighbourhoods radial projection stays feasible. The same homogeneity calculation gives $v\cdot\nabla_vM_6=2cr+4c^2E_h+O(c^3)>0$, so an unsaturated maximizer could improve by moving outwards. Thus its norm is exactly one.

On the sphere the Hessian of $p_4$ at $v_6^0$ is $(8/5)I$: subtract radial multiplier $4/5$ from ordinary Hessian $(12/5)I$. Use the fixed chart $v=(v_6^0+w)/\sqrt{1+\|w\|^2}$ with $w\cdot v_6^0=0$. The normalized peak

$$
\Phi(c,w,h)=\frac{M_6(c,v(w),h)-1-c}{c^2}
=E_h(v(w))+cR(c,v(w),h)
$$

extends analytically across $c=0$ and has uniformly negative Hessian $(8/5)(10h-1)I$ there. On a fixed small convex chart ball it remains strictly concave. The analytic implicit-function theorem gives exactly one stationary branch $w_*(c,h)=O(c)$, with $\partial_hw_*=O(c)$ uniformly. Every global maximizer is already in one of these charts; permutation and common-reflection symmetry identify their values, completing the global classification. Permutations within the positive triple and negative pair fix the chart origin, so uniqueness forces the branch to have two coordinate values. The fixed tangent space is spanned by $(2,2,2,3,3)/\sqrt5$, giving exactly $v(t)$ above. Unlike equal-size groups, the triple and pair cannot be exchanged by a symmetry fixing this point. Symmetry therefore does not force $t=0$.

**The first surviving clock term and the displacement.** Put $u=\epsilon/\sqrt5$. At the equal-magnitude vector the original polynomial and its exact finite heat are

$$
\begin{aligned}
P_0&=z(1-uz)^3(1+uz)^2\\
&=z-uz^2-2u^2z^3+2u^3z^4+u^4z^5-u^5z^6,\\
Q=T_hP_0&=z-u(z^2+2h)-2u^2(z^3+6hz)\\
&\quad+2u^3(z^4+12hz^2+12h^2)\\
&\quad+u^4(z^5+20hz^3+60h^2z)\\
&\quad-u^5(z^6+30hz^4+180h^2z^2+120h^3).
\end{aligned}
$$

Its centre is $x_*=2hu+(1+4h^2)u^3+O(u^5)$. Replacing the exact centre by the displayed truncation changes the optimized height only by $O(u^{10})$: the centre error and remaining first derivative are both $O(u^5)$, while second derivatives stay bounded. For an explicit coefficient calculation substitute $z=i+2hu+(1+4h^2)u^3$, write $-Q'=\sum B_ju^j$, $Q=\sum D_ju^j$ and divide recursively:

$$
\begin{aligned}
D_0&=i,&q_0&=B_0/D_0,\\
q_j&=\left(B_j-\sum_{k=1}^jD_kq_{j-k}\right)/D_0,\\
(\operatorname{Im}q_j)_{j=0}^6&=(1,0,5,0,-5,0,6+64h-320h^2).
\end{aligned}
$$

Since $u^2=c/5$, this proves the claimed cubic jet at $v_6^0$. At the exact optimizer $w_*=O(c)$, stationarity of $E_h$ changes that coefficient by only $O(c^4)$ in the height: the $E_h$ change is $O(c^2)$ and the $R$ change is $O(c)$. The same estimate holds after one $h$ derivative, using $\partial_hw_*=O(c)$ and the mixed remainder bounds. It therefore proves the complete optimized envelope jet, rather than a trial-source lower bound.

The deformation is also explicit. Along $v(t)$, direct expansion gives

$$
\begin{aligned}
p_4(t)&=\frac{5+180t^2-120t^3+210t^4}{25(1+6t^2)^2},\\
E_t(0)&=0,&E_{tt}(0)&=\frac{48}{5}(10h-1),\\
R_t(0,0,h)&=\frac{72(1+4h-20h^2)}{125},\\
t_*&=-\frac{R_t(0,0,h)}{E_{tt}(0)}c+O(c^2)=L(h)c+O(c^2).
\end{aligned}
$$

For the third line, differentiate the same quotient recurrence in $t$: before normalization the factors are $1-u(1+2t)z$ and $1+u(1-3t)z$, with multiplicities three and two. The normalization has zero derivative at zero. The centre through linear order is $x=2hu(1+12t)+(1+4h^2)u^3(1+36t)+O(t^2)+O(u^5)$. The imaginary quotient coefficients have zero $t$ derivative through degree five and derivative $72(1+4h-20h^2)$ at degree six. This gives $R_t$ and the stationary-branch equation above. Its coefficient stays positive on the whole clock interval. Taylor expansion at $t=0$ now yields the strict advantage over the already recentered equal-magnitude source:

$$
S_6(c,h)-M_6(c,v_6^0,h)
=\frac{54(1+4h-20h^2)^2}{3125(1-10h)}c^4+O(c^5)>0.
$$

The leading improvement is $-R_t^2c^4/(2E_{tt})$; analytic bounds control the remaining terms. Finally $A'(h)=64(1-10h)/125>1/2$. Its uniform differentiated remainder makes $\partial_hS_6\ge c^3/4$ after shrinking $c_{6,\kappa}$. Integrating along the actual analytic optimizer branch proves the final-clock assertion and preserves the factor $H(c)$ in the gain remainder. No arbitrary argmax is differentiated.

**The critical drift-cap layer: source pinning preserves clock gain.** The fixed-cap result is not uniform at its lower endpoint: the free optimizer's drift exceeds $1/\sqrt5$ by $O(c)$. Now fix finite $B>1$ and let only the cap vary with the budget, retaining exact sextic degree, strict drift and every original numerical budget:

$$
\begin{aligned}
\kappa_0&=1/\sqrt5,&\kappa(c)&=\kappa_0+\beta c,&|\beta|&\le B,\\
\epsilon&=\sqrt c,&C_0&=c/y^2,&\alpha(c)&=\kappa(c)\epsilon/y,\\
K&=2+c,&H(c)&=\frac1{8192(2+c)^2},&T&=y^2H(c).
\end{aligned}
$$

Write $S_{6,\kappa}$ for the compact envelope over five coordinates with $r\le1,|s|\le\kappa(c)$; put $f(c,t,h)=M_6(c,v(t),h)$ and use the preceding free branch to define $S_{\rm free}=f(c,t_*,h)$. Any fixed cap $1/\sqrt5<\kappa<3/\sqrt5$ defines the same free branch at sufficiently small budgets. Let $\tau(\kappa)$ be the unique small solution of

$$
\begin{aligned}
s(t)&=\sum_i v_i(t)=\frac{1+12t}{\sqrt{5(1+6t^2)}},\\
s(\tau(\kappa))&=\kappa,&s'(t)&=\frac{12-6t}{\sqrt5(1+6t^2)^{3/2}},\\
t_\kappa(c,h)&=\min\{t_*(c,h),\tau(\kappa(c))\}.
\end{aligned}
$$

There is an unevaluated $0<c_B\le1/4$ such that, for $0<c<c_B$, simultaneously for all $|\beta|\le B$, $9/10\le b\le11/10$ and $0\le h\le H_*$, the complete compact maximizing set is the permutation/common-reflection orbit of $v(t_\kappa)$, with unit norm and one interior maximizing centre for each source. If $\tau<t_*$ the cap is active with positive constraint multiplier; if $\tau>t_*$ it is inactive. Equality gives the same single maximizing orbit with zero multiplier. At the exact endpoint $\kappa=\kappa_0$, we have $\tau=0<t_*$, so the optimizer has exactly equal magnitudes at every clock.

**From a feasible trial to fixed-drift slices.** The analytic centre and complete remainder bounds above still apply, but $v_6^0$ is infeasible when $\beta<0$ and cannot serve as the comparison. Use instead the unit vector $v(\min\{0,\tau\})$. Inverting the sum gives

$$
\begin{aligned}
\tau(\kappa_0+\beta c)&=\frac{\sqrt5\beta}{12}c+\frac{5\beta^2}{576}c^2+O_B(c^3),\\
(c-2c^2/5)(1-r)&+(1-10h)c^2q\le C_Bc^3.
\end{aligned}
$$

The trial has $t=O_B(c)$, $p_4=1/5+O_B(c^2)$ and value at least $1+c-c^2/5-C_Bc^3$, proving the second comparison bound. Thus again $1-r=O_B(c^2)$ and $q=O_B(c)$. The cap tends to $\kappa_0$, leaving only the twenty equal-magnitude limits with three positive and two negative coordinates or their reflections. Every maximizer concentrates uniformly into small neighbourhoods of those points.

In a positive-sum chart put $q_v=v-(s/5)\mathbf1$. Along $v+\lambda q_v$ the sum is exactly unchanged, whereas

$$
v\cdot q_v=r-s^2/5\longrightarrow24/25,\qquad
\nabla_vM_6\cdot q_v=2c(r-s^2/5)+O(c^2)>0.
$$

If $r<1$, a sufficiently small positive $\lambda$ stays feasible and improves the value, a contradiction. The norm therefore saturates exactly; this lift respects an active drift cap.

It remains to prove that the full maximizer on every fixed-sum slice has two groups of equal coordinates. Write $s_0=\kappa_0$, $v_0=v_6^0$ and $R_s=\sqrt{1-s^2/5}$. On the unit sphere at prescribed sum $s$ use the three-dimensional chart

$$
\begin{aligned}
u_0&=\frac{v_0-(s_0/5)\mathbf1}{\sqrt{24/25}},\\
v(s,w)&=(s/5)\mathbf1+R_s\frac{u_0+w}{\sqrt{1+\|w\|^2}},\\
w\cdot\mathbf1&=w\cdot u_0=0,\\
a(s)&=\frac{s+\sqrt{2/3}\sqrt{5-s^2}}5,\\
b(s)&=\frac{s-\sqrt{3/2}\sqrt{5-s^2}}5.
\end{aligned}
$$

At $w=0$ the coordinates are $(a,a,a,b,b)=v(\tau(s))$. The $w$ Hessian of the normalized peak $(M_6-1-c)/c^2$ at $c=0,s=s_0,w=0$ is $-(192/125)(1-10h)I$: the preceding sphere Hessian times $R_{s_0}^2=24/25$. Continuity keeps it uniformly negative definite on a fixed small convex ball, for nearby $s$ and sufficiently small $c$. Permutations $S_3\times S_2$ within the groups also force the tangent gradient at $w=0$ to have constant group entries $(A,A,A,B,B)$. Tangency requires $3A+2B=0$ and $3aA+2bB=0$; the determinant $6(b-a)\ne0$ forces the tangent gradient to vanish exactly. Strict concavity gives the unique slice maximizer $w=0$. Averaging coordinates without preserving norm would not prove this step.

Concentration and norm saturation place every global maximizer in these slices. Along the remaining scalar direction,

$$
f_{tt}=c^2\left[\frac{48}{5}(10h-1)+O(t)+O(c)\right]<0.
$$

There is therefore just one free stationary point $t_*$. Since $s(t)$ is strictly increasing, the cap is exactly $t\le\tau$, and its unique constrained maximizer is $t_\kappa$. Permutations and common reflection complete the classification.

**Exact activation, loss and smooth pasting.** The complete analytic branch determines activation; its leading coefficient alone cannot decide the boundary:

$$
\begin{aligned}
\kappa_{\rm crit}(c,h)&=s(t_*(c,h)),\\
\beta_{\rm crit}(c,h)&=\frac{\kappa_{\rm crit}(c,h)-\kappa_0}{c}=D(h)+O(c),\\
D(h)&=\frac{18(1+4h-20h^2)}{25\sqrt5(1-10h)},\\
\partial_h\beta_{\rm crit}&=\frac{18(14-40h+200h^2)}{25\sqrt5(1-10h)^2}+O(c)>0.
\end{aligned}
$$

Remainders are uniform with one clock derivative. If $\beta$ lies strictly between the exact values $\beta_{\rm crit}(c,0)$ and $\beta_{\rm crit}(c,H(c))$, there is one interior activation clock: the source is free before it and cap-pinned afterwards. Below the initial boundary it is pinned throughout; above the final boundary it is free throughout. Endpoint equality gives a zero multiplier. This preparation-constraint transition does not reverse the best clock.

Shrink $c_B$ so that $8c^2\le-f_{tt}\le12c^2$ between $\tau$ and $t_*$. Integrating twice from $f_t(t_*)=0$, and putting $d=[t_*-\tau]_+$, gives exact bounds including the entire inactive region, and the uniform expansion

$$
\begin{aligned}
4c^2d^2&\le S_{\rm free}-S_{6,\kappa}\le6c^2d^2,\\
S_{6,\kappa}&=S_{\rm free}-\frac{24}{5}(1-10h)
\left[L(h)-\frac{\sqrt5\beta}{12}\right]_+^2c^4+O_B(c^5).
\end{aligned}
$$

Here $[x]_+=\max\{x,0\}$. Its Lipschitz property on bounded intervals makes the expansion uniform near activation. The cap branches are $f(c,\tau(\kappa),h)$ and $f(c,t_*,h)$. At activation $f_t=0$, so both first cap derivatives vanish, but the second derivatives are

$$
\begin{aligned}
(\partial_\kappa^2 S_{6,\kappa})_{\rm active}
&=f_{tt}(c,t_*,h)\tau'(\kappa_{\rm crit})^2
=-\frac{1-10h}{3}c^2+O(c^3)<0,\\
(\partial_\kappa^2 S_{6,\kappa})_{\rm free}&=0.
\end{aligned}
$$

The envelope is consequently $C^1$ but not $C^2$ in the cap. The second-chain-rule term $f_t\tau''$ vanishes only at activation. For fixed $c,\beta$, the pinned branch has $\tau$ independent of $h$, while the free branch has $f_t=0$. Both clock derivatives equal $f_h$ at their meeting point, so the envelope is also $C^1$ in $h$. Since $t_\kappa=O_B(c)$ and $r=1$, we have $\partial_hE_h(v(t_\kappa))=10p_4(t_\kappa)-2=O_B(c^2)$. The preceding quotient recurrence gives $\partial_hR(0,v_0,h)=A'(h)$. Hence

$$
\begin{aligned}
S_{6,\kappa}&=1+c-c^2/5+A(h)c^3+O_B(c^4),\\
\partial_hS_{6,\kappa}&=\frac{64(1-10h)}{125}c^3+O_B(c^4)\ge c^3/4,\\
S_{6,\kappa}(c,H(c))-S_{6,\kappa}(c,0)
&=\frac{64H(c)-320H(c)^2}{125}c^3+O_B(H(c)c^4).
\end{aligned}
$$

This proves that the original interval still has its unique optimum at the final clock, including an activation time. Pinning loses only the fourth-order deformation benefit and preserves the cubic clock gain. At $\beta=0$ the optimizer is exactly $v_0$, and the fourth-order loss is precisely the free-versus-recentered-equal-magnitude difference computed above. The physical approximation below covers both cap families. This critical-layer result does not classify fixed caps below $\kappa_0$, the upper endpoint $3/\sqrt5$ or other degrees.


**Physical approximation and the scope of the comparison.** For every five-coordinate compact source, Cauchy–Schwarz gives raw modulus at most $1+\sqrt{5c}\le2+c$, stripped modulus at most $1+c\le2+c$ and simple tail at most $c<1/4$. The first inequality follows from $1-3c+c^2>0$ for $c\le1/4$. These are the original preparation bounds, since

$$
q(i,0)=i+\sum_i\frac{\epsilon v_i}{1-i\epsilon v_i},\qquad
q_{\rm stripped}=q-\epsilon s.
$$

Each stripped summand is $icv_i^2/(1-i\epsilon v_i)$. The canonical drift is still $-\epsilon s/y$, and the fixed-cap maximizing branch has strict cap slack. At any maximizing representative take $w=(-1,0,1,-1,1)$ and $v_d=(v(t_*)+dw)/(1+d)$. The sums of $w$ within each group vanish, so $v(t_*)\cdot w=0$, $\sum_iw_i=0$ and $\|w\|^2=4$. Hence

$$
\|v_d\|^2=\frac{1+4d^2}{(1+d)^2}<1,\qquad
\left|\sum_i(v_d)_i\right|=\frac{|\sum_i v_i(t_*)|}{1+d}<\kappa
$$

for all sufficiently small $d>0$. For the moving-cap family replace $t_*$ by $t_\kappa$ throughout the approximation; the same contraction makes even an active cap a strict drift inequality. Its five coordinates are distinct and nonzero. These actual exact sextics, with simple origin, zero canonical Gaussian coefficient and no exponential before heat, obey every original budget. They converge to the compact maximizer, giving the same physical supremum at each clock and after clock optimization. Every compact maximizer has a repeated triple and pair, so no permitted physical source attains that supremum.

Four remote roots therefore select final clock at quadratic order; five select final clock at cubic order with deformation governed by the drift cap; six select zero clock at quadratic order, each under its stated cap hypotheses. These finite-polynomial results distinguish global source optimization from individual heat response. They establish neither actual $\Xi$ simplicity nor a new independent arithmetic RH proof, and make no extension to Hecke, Dedekind or Artin GRH. The [quintic acquisition comparison](appendix-m-positive-clock-acquisition.md#sec-appm-positive-clock-acquisition) retains its own two-class budgets and radii.
