# Sensitivity of the Optimal Roll Near Blind Axes

Reflected cubic routes can become hard to distinguish near a blind observation axis. The [registered-transport calculation](appendix-g-reflected-route-transport.md) gives the exact four-zero minimax radius there. We use that radius to characterize the optimal roll and determine the readout precision needed to resolve it.

## Size of the optimal relative roll

Set $\lambda=J/w^2$, $r=z/g$, and $k=L/g>1$. Let $\lambda\to0$ with $0<r=O(\lambda^2)$. Let $E_{\rm align}$ be the minimum among aligned rolls and let $E_*$ be the exact minimum. The minimizing norm $D_*$ of the transverse difference and the magnitude of the relative roll angle $\delta_*$ obey
$$
\begin{aligned}
D_*/g-1&\sim (1-k^{-2})\lambda^4r^2,\\
|\delta_*|&\sim (2\sqrt2/k)\lambda^2r,\\
(E_{\rm align}-E_*)/g&\sim\sqrt2(1-k^{-2})\lambda^4r^2 .
\end{aligned}
$$
These relative asymptotics are uniform over $1<k<\infty$. In the original geometry they read $|\delta_*|\sim\sqrt2 Jg/w^4$ and $(E_{\rm align}-E_*)/g\sim\sqrt2 J^2R_1R_2/w^8$, since $r=L/(2J)$ and $L^2-g^2=4R_1R_2$. At fixed nonblind cubic pole coordinates let $d_\pm=\sqrt{(u\mp1)^2+v^2}$ and $G=|d_+-d_-|$. If both $d_\pm$ are positive, then the angle is asymptotic to $\sqrt2 B a G$ and the gain in radius is asymptotic to $\sqrt2 B^2a^3 Gd_+d_-$. These have orders $x^8$ and $x^{22}$, respectively.

To expand the exact minimization, write $D/g=\sqrt{1+u^2}$, $y=(X-Y)/g$ for $X\ge Y$, and $h=H/g=\sqrt{2(1+u^2)-y^2}$. Put $q(u)=\sqrt{k^2-1-u^2}/k$. The two normalized terms are
$$
h+y,\qquad
P=(h-r)\left[1+\lambda+\frac{\lambda r}{1+u^2}\bigl(h-u y q(u)\bigr)\right].
$$
For each $u$, the inner minimum is their crossing. The doubled term implies the lower bound $\sqrt{2(1+u^2)}$, while choosing $u=0$ gives $\sqrt2+O(\lambda)$. Thus all global minimizers have $u=O(\sqrt{\lambda})$. For $k\ge3/2$, they lie in a fixed neighborhood where the crossing equation $h+y-P=0$ defines an analytic function $y(u)$ by the implicit function theorem. At $\lambda=r=0$ the equation is $y=0$, with derivative one in $y$. The normalized crossing value $V(u)=h+y(u)$ then has $V''(0)=\sqrt2$, and its second derivative stays positive on a fixed small interval for small parameters. Uniformity for all $k\ge3/2$ follows by using the compact parameter $1/k\in[0,2/3]$ in $q(u)=\sqrt{1-(1+u^2)/k^2}$.

At $u=0$ the crossing gives $y_0\sim\sqrt2\,\lambda$ since $r=O(\lambda^2)$. The partial $h_u$ vanishes there, and
$$
V'(0)=
\left.\frac{(1+h_y)P_u}{1+h_y-P_y}\right|_{(0,y_0)}
\sim -2\lambda^2 r\sqrt{1-k^{-2}},
$$
using $P_u(0,y_0)=-(h_0-r)\lambda r y_0q(0)$. Strict convexity and the global localization give a unique minimizing $u_*>0$. Taylor expansion at zero yields $u_*\sim \sqrt2\lambda^2 r\sqrt{1-k^{-2}}$ and $V(0)-V(u_*)\sim\sqrt2\lambda^4r^2(1-k^{-2})$. Finally $D/g-1\sim u^2/2$ and $u=\sqrt{k^2-1}\sin(|\delta|/2)$ give the other two asymptotics.

For $1<k\le3/2$, put $\alpha=k^2-1$ and $u=\sqrt\alpha\,s$ with $0\le s\le1$. The crossing value has the form $W(A,C)$ with $A=\alpha s^2$ and $C=\alpha s\sqrt{1-s^2}/k$. Here $W$ uses the same two terms with $h=\sqrt{2(1+A)-y^2}$, $1+u^2$ replaced by $1+A$, and $u q(u)$ replaced by $C$. On the bounded rectangle containing these $(A,C)$, implicit differentiation gives $W_A\ge c_0>0$ and $|W_C|\le C_0\lambda^2r$ uniformly for small parameters. At zero parameters $W_A=1/\sqrt{2(1+A)}$, and the second estimate follows from the factor $\lambda r y$ in the partial derivative of $P$ and $y=O(\lambda)$. Therefore $W(A,C)-W(0,0)\ge\alpha(c_0s^2-C_0\lambda^2r s)$, and every minimizer satisfies $s=O(\lambda^2r)$. In this small interval the second derivative in $s$, divided by $\alpha$, tends uniformly to $\sqrt2$. The quotient extends analytically to $\alpha=0$ because the crossing is then constant in $s$. The first derivative at zero divided by $\alpha$ is asymptotic to $-2\lambda^2r/k$. Taylor expansion now gives $s_*\sim\sqrt2\lambda^2r/k$ and $V(0)-V(u_*)\sim\sqrt2\alpha\lambda^4r^2/k^2$, with the same norm and angle formulas. At $k=1$ exactly, the vanishing transverse projection makes relative roll immaterial, and the scalar crossing already gives the full radius.

## Finite-scale uniqueness of the optimal roll magnitudes

Use the exact four-zero pole formula with $\rho/w\le1/16$ and $0<r\le\lambda/4$, where $\lambda=J/w^2$ and $k=L/g>1$. The minimizing magnitudes of the two transverse coordinates, in decreasing order and in units of $g$, are unique. Both transverse radii are positive because $k>1$. The relative roll magnitude is determined by these two coordinates.

Write $x=X/g$, $y=Y/g$, $T=x^2+y^2$, $h=x+y$, and $q=x-y$. The normalized corner term from the exact formula is
$$
C(x,y)=(1+\lambda)(h-r)+\lambda r(A-PB),\quad
A=\frac{(h-r)h}{T},\quad P=\frac{(h-r)q}{T},\quad
B=\frac{\sqrt{(T-1)(k^2-T)}}{k}.
$$
The normalized doubled term is $2x$. Let $x_A=E_{\rm align}/(2g)$, given by the aligned crossing. For $1/\sqrt2<x\le x_A$, minimize $C(x,y)$ on
$$
\sqrt{1-x^2}\le y\le\min(x,\sqrt{k^2-x^2}).
$$
Write $M(x)$ for the resulting minimum. This whole interval is allowed by the cap on $D$ because $T\le2x_A^2<2$. The upper bound $x_A<4/5$ follows by evaluating aligned rolls on the diagonal, where the corner term is $(\sqrt2-r)[1+\lambda(1+\sqrt2 r)]<8/5$. Thus $1/2<y\le x<4/5$ and $1\le T\le32/25$.

For each such $x$, there is a unique interior minimizer of $C$ in $y$. To show this, use primes for $y$ derivatives. One has $P'<0$ because
$$
P'=\frac rT-\frac{2y(2x^2-rq)}{T^2}.
$$
Direct differentiation of the rational terms gives $0\le P\le1/2$, $|A'|\le8$, $|A''|\le32$, and $|P''|\le12$ on the stated rectangle. For example their numerators have bounds $|N_A|\le64/25$, $|N_A'|\le16/5$, $|N_A''|=2$, and $|N_P|\le12/25$, $|N_P'|\le8/5$, $|N_P''|=2$. Use $T\ge1$, $|T'|\le8/5$ and $T''=2$ in the quotient derivatives. Also $0\le B\le\sqrt{T-1}<3/5$.

At a stationary point $C_y=0$, one has $\lambda r P B'\ge1-8\lambda r\ge127/128$, hence $B'\ge2032$. With $M_0=(k^2+1-2T)/k^2\le1$, differentiation gives
$$
B'=\frac{yM_0}{B},\qquad B''=\frac{M_0-4y^2/k^2-(B')^2}{B}.
$$
Since $-2P'B'\ge0$, the second derivative at every stationary point obeys
$$
C_{yy}\ge-\lambda r(32+12B)
+\frac{127}{128B}\left(B'-\frac1{B'}\right)>0 .
$$
At the left endpoint, $B'\to+\infty$ while $P>0$, so $C_y$ is negative near it. At the right endpoint $y=x$ with $T<k^2$, the factor $P$ tends to zero and $C_y$ is positive. If $T=k^2$ occurs first, $B'<0$ near that endpoint and again $C_y>0$. When both endpoints of these upper constraints coincide, the same sign conclusion follows from $B'<0$. Therefore $C_y$ crosses zero exactly once, since every zero is a strict upward crossing.

The function $M(x)$ is strictly decreasing. Its minimizer is interior and has $C_{yy}>0$, so it depends analytically on $x$ locally. At the minimizer the derivative of $M$ equals the partial derivative of $C$ with $T$ held fixed, since the additional term is proportional to $C_y=0$. With $T$ fixed and $x>y$, one has $h_x=1-x/y<0$ and $q_x=1+x/y>0$. Consequently the derivative of both $h-r$ and the positive multiplier $1+\lambda+\lambda r(h-qB)/T$ is negative.

At $x=1/\sqrt2$ the only feasible $y$ is $x$, and the corner exceeds $2x$. At $x_A$ the aligned endpoint gives $C=2x_A$, and the interior minimum is strictly smaller. Thus $M(x)=2x$ has precisely one solution, with a unique $y$. The exact two-variable formula has both doubled and corner terms active at its minimum. Its minimizing $x$ is between $1/\sqrt2$ and $x_A$, and must solve this equation. This gives a scalar root in $x$, with a unique inner stationary root in $y$. The relative roll magnitude then follows from $T-1=(k^2-1)\sin^2(|\delta|/2)$.

At the positive pole the four selected rows have four minimizing roll pairs modulo full turns. Each horizontal sign relation has one orientation with $c_\perp\cdot d_\perp=H$ and two assignments of the larger coordinate. The other orientation increases the matching corner strictly. For each admissible orientation, the perpendicular sign in the reconstruction of $S_\perp$ is unique because $1<T<k^2$ and $x>y$. These same four pairs attain the full prefix through any $82\le N\le87$. For equal horizontal signs the matching neutral rows are bounded by $H+z$, and 56 and 70 have the same paired magnitude as 48 and the smaller signed forward magnitude. At index 88 the same-sign minimizers cease to attain the radius. Its corner is $c=(1,1,-1)$ and its forward multiplier is $1-c\cdot S/w^2$. This gives $(H+z)(1+(J-\alpha)/w^2)$ with $\alpha=c_\perp\cdot S_\perp$, strictly larger than the optimum $(H-z)(1+(J+\alpha)/w^2)$. The two opposite-sign minimizers still attain every prefix from 88 through 142. The paired counts at the negative pole follow by simultaneous negation of $d$ and $S$.

## Resolution of the optimal relative roll

Let $E(\delta)$ be the common-report radius with relative roll magnitude $\delta\in[0,\pi]$ held fixed and the common azimuth and relative sign optimized. Use the four-zero pole regime, with $\lambda=J/w^2\to0$, $0<r=z/g=O(\lambda^2)$ and both transverse projections positive. Put $k=(R_1+R_2)/g>1$ and $\alpha=k^2-1$. Write $E_*=E(\delta_*)$ for the exact minimum and $\Delta=E(0)-E_*$ for the gain from using independent rolls.

Suppose each raw trace on each route has absolute error at most $\eta$, uniformly over the rolls. The half-differences have error at most $\eta$, as does their maximum of absolute values. Minimizing over the common azimuth and relative sign preserves this bound. Thus any minimizer $\widehat\delta$ of the resulting perturbed radius obeys $E(\widehat\delta)-E_*\le2\eta$. In the model of arbitrary errors of size at most $\eta$ on the optimized radius, every $\delta_0$ in that sublevel is possible. The continuous perturbation $\widehat E(\delta)=\max\{E(\delta)-\eta,E(\delta_0)-\eta\}$ is within $\eta$ of $E$ and has $\delta_0$ as a minimizer. In particular the aligned roll is excluded by all such perturbations exactly when $2\eta<\Delta$.

If $\eta=o(g\min(1,\alpha))$, uniformly over $k>1$ every perturbed minimizer satisfies
$$
|\widehat\delta-\delta_*|
\le (1+o(1))\,2^{7/4}\sqrt{\frac{\eta}{g\alpha}} .
$$
The constant is sharp for the radius-error model, by choosing a larger relative angle at the boundary of the sublevel. The formula concerns perturbations of measured radii with the true $g,\alpha$ held fixed.

For the curvature proof set $u=\sqrt\alpha\sin(\delta/2)$. The four-zero reduction applies pointwise throughout $u\le1$ because the sign changes and the choice of perpendicular projection used in that proof preserve $D=g\sqrt{1+u^2}$. For each such $u$, the doubled coordinate and selected corner meet at the unique inner crossing. Its normalized value is $V(u)=E(\delta)/g$. Outside this region the doubled coordinates alone give $E(\delta)\ge g\sqrt{2(1+u^2)}$.

The doubled bound and $E_*/g=\sqrt2+O(\lambda)$ place the sublevel in $u^2=O(\lambda+\eta/g)=o(1)$. For $k\ge3/2$, the analytic crossing gives $V''(u)=\sqrt2+o(1)$ uniformly there, with $1/k$ in a compact interval. For $1<k\le3/2$, use $s=u/\sqrt\alpha$ and the representation $V(u)=W(\alpha s^2,\alpha s\sqrt{1-s^2}/k)$. The estimates on $W_A,W_C$ imply $c_0s^2-C_0\lambda^2rs\le2\eta/(g\alpha)$ in the sublevel, so $s=o(1)$. The second derivative in $s$, divided by $\alpha$, is $\sqrt2+o(1)$ uniformly there. In either case both $\delta$ and $\delta_*$ tend to zero uniformly in the sublevel, and Taylor expansion at the stationary minimum gives
$$
E(\delta)-E_*=
\left(\frac1{4\sqrt2}+o(1)\right)g\alpha(\delta-\delta_*)^2.
$$
Solving the sublevel inequality gives the angle bound. For sharpness, a fixed small angular displacement on the larger-angle side lies outside the sublevel when $\eta=o(g\min(1,\alpha))$, by the same localization. Continuity then supplies a larger-angle point with gap $2\eta$, and the perturbation above attains the bound to leading order.

At fixed nonblind cubic pole coordinates with both leading transverse projections positive, $g\alpha$ has order $x^6$. The relative angle has order $x^8$ and $\Delta$ has order $x^{22}$. Thus errors $o(x^{22})$ preserve the optimal angle to relative order $o(1)$, and errors of order $x^{22}$ can already make the aligned roll compatible with the measurements. More generally the sharp radius-error threshold has leading value $J^2gR_1R_2/(\sqrt2 w^8)$.

At the actual-zero Cayley calibration $x\sim1/(4\gamma)$, with the same fixed skew and pole coordinates, this threshold is asymptotic to
$$
\frac{|u_0|^3\,G d_+d_-}{32\sqrt2\,4^{22}}\,\gamma^{-22}.
$$
Here $u_0$ is the leading mounting control, $d_\pm$ are the two scaled transverse distances and $G=|d_+-d_-|$. The coefficient follows from $B\sim x^2/2$, $a\sim |u_0|x^6/2$ and the pole projection limits.

[Archived gate and noise replay](https://github.com/the-omega-institute/trureturing-experiments/blob/7fe6122bdd95437f2f647c73a330a431021b0a82/experiments/ch39-omega-research/replay/cubic-clock-fibre-finite-roll-unique.py)

## Sharp threshold for errors in the individual traces

In the four-zero pole regime, let $\lambda\to0$, $0<r=O(\lambda^2)$, and let $k=(R_1+R_2)/g$ stay in a compact subinterval of $(1,\infty)$. Use the full paired prefix $82\le N\le142$, the forward prefix at positive axial mean, or the four selected zero rows in either corresponding convention. Write $F(\theta_1,\theta_2)$ for the maximum absolute raw half-difference at the two rolls, $E_A$ for its aligned minimum, and $E_*$ for its independent-roll minimum. Set $\Delta=E_A-E_*>0$. Suppose each individual raw trace can have its own continuous error function of that route's roll, with absolute value bounded by $\eta$. For sufficiently small $\lambda$, an aligned global minimizer is possible exactly when $\eta\ge\Delta/2$. In particular the threshold from the preceding section is attainable directly on the measured traces at fixed nonblind cubic pole coordinates with both leading transverse projections positive.

### Fixing either roll at the best aligned direction

Choose an aligned direction $\theta_A$ attaining the scalar crossing, with the horizontal signs chosen as for row 82 at positive axial mean. At the paired negative pole use the simultaneous negation of the two lifts' weighted observation vectors from the preceding formula. For sufficiently small $\lambda$, each slice through this aligned pair has minimum $E_A$:
$$
F(\theta_A,\theta)\ge E_A,\qquad F(\theta,\theta_A)\ge E_A.
$$
To prove this, any contrary pair has relative angle $\delta=O(\lambda^2r)$ by the previous sublevel estimate with tolerance $\Delta$, since $\delta_*=O(\lambda^2r)$ and $\Delta/g=O(\lambda^4r^2)$. Write $u=\sqrt{k^2-1}\sin(\delta/2)$ and $\mathcal H(u)$ for the normalized sum $H/g$ at the inner crossing for this $u$. The analytic crossing gives
$$
\mathcal H(u)-\mathcal H(0)=O(u^2+\lambda^2r\,|u|),\qquad
E(\delta)-E_A=O\bigl(g(u^2+\lambda^2r\,|u|)\bigr).
$$
Indeed the derivatives at zero of the crossing coordinate $y$ and crossing value $V$ are $O(\lambda^2r)$, by the factor $\lambda r y(0)$ in the differentiated corner term. The second derivatives are uniformly bounded on the compact parameter range for $k$.

With one roll fixed, the transverse difference has argument displaced from $\theta_A$ by $\pm(R_i/g)\delta+O(\delta^2)$, where $R_i$ is the radius of the moving vector. This follows by differentiating $R_1e^{i\theta_1}-R_2e^{i\theta_2}$ at alignment. Both ratios $R_i/g$ are bounded away from zero. The derivative of the sum of the two absolute coordinates of the unit transverse direction has magnitude $\asymp\lambda$ at $\theta_A$, since $\big||\cos\theta_A|-|\sin\theta_A|\big|=y(0)\sim\sqrt2\lambda$. The displacement is $o(\lambda)$, so this derivative keeps its sign and size. Also $D/g=1+O(\delta^2)$. These facts give $|H/g-\mathcal H(0)|\ge c\lambda\delta$ for some $c>0$, and therefore $|H/g-\mathcal H(u)|\ge c'\lambda\delta$ when $\delta>0$.

For each such pair the canonical two terms at its $D,H$ give a lower bound on $F$. Along the interval from $H$ to the crossing, the normalized corner term has slope at least one in $H/g$, and the normalized doubled term has slope at most minus one there for small $\lambda$. For the latter fact use $H/D\to\sqrt2$ in the derivative of $H+\sqrt{2D^2-H^2}$. Thus $F\ge E(\delta)+c'g\lambda\delta$. The bound on $E(\delta)-E_A$ makes this strictly larger than $E_A$ whenever $\delta>0$. At $\delta=0$ the slice consists of the aligned pair. This proves the slice inequalities.

### A construction using separate errors on the two routes

Let $f_{ij}(\theta)$ be the raw trace on route $i$ in channel $j$, which includes the traversal choice where appropriate. Define $h_j=(f_{1j}-f_{2j})/2$ as a function of the two rolls. Take $\eta=\Delta/2$. Choose a positive $M$ bounding the Lipschitz constant of each $h_j$ in each roll with circular distance. Define
$$
b(\theta)=\max\{0,1-M\,\operatorname{dist}(\theta,\theta_A)/\eta\},\qquad
s_j(\theta)=\operatorname{clip}_{[-1,1]}\bigl(2h_j(\theta,\theta)/g\bigr).
$$
Add $\eta s_j(\theta)(1-2b(\theta))$ to route 1 and its negative to route 2 in channel $j$. These errors depend on just the individual route's roll.

At the aligned target, channels with $|h_j|\ge g/2$ decrease in magnitude by $\eta$. Other channels stay below $g/2+\eta<E_A-\eta$. The perturbed radius at the target is $E_A-\eta$. Any pair with $F\ge E_A$ has perturbed radius at least this large by the uniform error bound. At every pair with $F<E_A$, an active channel has magnitude at least $E_* \sim\sqrt2g$ and has the same sign and magnitude at least $g/2$ in the two corresponding aligned evaluations $h_j(\theta_i,\theta_i)$. For this, the relative angle is $O(\lambda^2r)$, and the per-roll Lipschitz constants are $O(g)$ since the radii are $O(g)$ and the spinors are bounded. The clipping therefore gives the same saturated sign on both routes for this channel.

If both rolls are outside the bump, the active channel increases by $\eta$, giving at least $E_*+\eta=E_A-\eta$. If one roll is inside, its distance from $\theta_A$ is at most $\eta/M$. The slice inequalities and the Lipschitz bound give $F\ge E_A-\eta$, and the net correction along the active channel's sign is nonnegative. If both rolls are inside, put $d_i=\operatorname{dist}(\theta_i,\theta_A)$. The Lipschitz bound gives $F\ge E_A-M(d_1+d_2)$ and the correction in that sign is $-\eta+M(d_1+d_2)$. Thus the perturbed radius is at least $E_A-\eta$ in every case. The universal $2\eta$ regret bound excludes alignment below the threshold. The same witness works for any larger allowed error budget.

### Differentiable trace errors

For continuously differentiable trace errors the same threshold is an infimum. At the exact budget $\eta_0=\Delta/2$, if an aligned pair were a perturbed minimizer, its true value would have to be $E_A$ and its perturbed value would have to be $E_A-\eta_0$. Each channel attaining $E_A$ there must use the full error on both routes. The derivative of each of those error functions vanishes at the aligned roll, because it attains an extremum there.

The zero list shows which channels can attain $E_A$ at an aligned minimizer. There is the doubled larger coordinate and the reinforcing matching corner, with any repetitions under the chosen traversal convention. Indeed the canonical comparison forces the aligned crossing and the preferred sign of its matching corner. The other channels at this angle have slack of order at least $g\lambda$. The smaller doubled coordinate loses $2g y(0)\asymp g\lambda$. A real-factor corner or matching neutral row lies below the reinforcing corner by its order-$g\lambda$ multiplier increment. The suppressing traversal of a matching non-real corner loses the same order, and unmatched rows have order-$g$ slack. In a full prefix containing zero 88 the equal-sign orientation is excluded by that row. This slack is greater than $2\eta_0$ for small $\lambda$. Thus only genuinely attaining channels can be active after perturbation at the aligned target. Each such channel decreases along the exact crossing path with increasing $u$ and the favorable relative sign, since $V'(0)<0$. Their derivatives are unchanged by the saturated errors, giving a strictly descending direction. This excludes alignment at the exact budget for differentiable errors.

Smooth errors achieve alignment for every larger allowed budget. Choose $0<\epsilon\le\eta_0$ so $\eta_+=\eta_0+\epsilon$ fits the budget. Outside a roll interval of radius $d=\epsilon/(4M)$ about $\theta_A$, use the same outward errors with magnitude $\eta_+$ and a smooth sign function saturated for $|h_j(\theta,\theta)|\ge g/2$. Inside, use a smooth cutoff to interpolate these perturbed traces with the constant target traces $f_{1j}(\theta_A)-\eta_0 s_j(\theta_A)$ and $f_{2j}(\theta_A)+\eta_0 s_j(\theta_A)$. Choose the cutoff equal to one at $\theta_A$ for the constant traces. Since raw traces vary by at most $2Md$ over this interval, the interpolation stays within $\eta_+$. The target still has radius $E_A-\eta_0$.

Pairs with $F\ge E_A+\epsilon$ obey the desired perturbed lower bound directly. In the remaining sublevel, the two aligned evaluations of an active channel again share its saturated sign. Outside the interval both errors increase this channel by $\eta_+$. For a mixed pair the slice gives $F\ge E_A-Md$ and the signed correction is at least $(\epsilon-2Md)/2$. For two rolls in the interval use a channel active at the target. Its constant-trace contribution gives the target lower bound, and replacing either constant trace by the outward perturbed trace increases that signed difference, since $\eta_0+\eta_+>2Md$. Each case gives radius at least $E_A-\eta_0$.

### Every near-optimal angle can be attained by trace errors

Allow $k>1$ to vary, keep $0<r=O(\lambda^2)$, and retain the same panels as above. Write $\alpha=k^2-1$ and assume $\eta=o(g\lambda^2\min(1,\alpha))$. The set of relative angles that can minimize the measured radius under continuous separate trace errors of size at most $\eta$ is exactly
$$
\{\delta\in[0,\pi]\mid E(\delta)-E_*\le2\eta\}.
$$
In particular the angular error constant $2^{7/4}$ is sharp for the individual-trace model on this noise range. At $\delta_0=0$, the required budget $\Delta/2$ lies in this range uniformly, because $\Delta/g\asymp(1-k^{-2})\lambda^4r^2$ and $1-k^{-2}\le\min(1,\alpha)$. The exact continuous alignment threshold therefore also holds as either transverse projection tends to zero or the two transverse radii become nearly equal.

The uniform error bound proves one inclusion. For the other, choose a target $\delta_0$ in the sublevel and a pair $(\theta_1^0,\theta_2^0)$ attaining the canonical crossing at $\delta_0$. Write $U=E(\delta_0)$. The earlier sublevel estimate and the size of the true optimal angle imply $k\delta=o(\lambda)$ uniformly for every pair with $F\le U$. Indeed $k\delta_*=O(\lambda^2r)$ and $k\sqrt{\eta/(g\alpha)}=o(\lambda)$ by the new noise bound.

Both slices through the target pair have true radius at least $U$. Consider an alleged smaller pair on one slice and let $a$ be the circular displacement of the moving roll from its target. The other roll is fixed, so $k|a|=o(\lambda)$. Write $m_i=R_i/g$ for the moving radius in units of $g$. The derivative of the transverse difference's argument on this path is respectively
$$
\frac{R_1(R_1-R_2\cos\delta)}{D^2},\qquad
\frac{R_2(R_2-R_1\cos\delta)}{D^2}.
$$
They have magnitude $m_i(1+o(1))$ and fixed sign, even when $m_2\to0$. The derivative of $D/g$ is $O(\alpha\delta)=o(\lambda m_i)$ since $\alpha/m_i\le2(k+1)$. At the target the difference is at distance of order $\lambda$ from its diagonal, since the crossing has $y(u)=\sqrt2\lambda+o(\lambda)$ here. The argument change along the path is $O(m_i|a|)=o(\lambda)$. Consequently the normalized horizontal coordinate sum has derivative of fixed sign and magnitude at least $c\lambda m_i$.

Over the same path the normalized crossing sum and value vary by only $o(\lambda m_i)|a|$. For $k\ge3/2$, their derivatives in $u$ are $O(|u|+\lambda^2r)$ uniformly, and $u$ varies with Lipschitz constant $\sqrt\alpha/2=O(m_i)$. For $k\le3/2$, write them in the two analytic arguments $A=\alpha s^2$, $C=\alpha s\sqrt{1-s^2}/k$ with $s=\sin(\delta/2)$. Their derivatives in $A$ are bounded and those in $C$ are $O(\lambda^2r)$ by the factor $\lambda r y$. They therefore vary in the roll with derivative $O(\alpha(|s|+\lambda^2r))=o(\lambda m_i)$. Here the estimates apply also across zero relative angle by the corresponding Lipschitz bound. The alleged smaller pair misses its crossing sum by at least $c'\lambda m_i|a|$, whereas $E(\delta)$ can decrease by only $o(g\lambda m_i)|a|$. The two-term lower bound gives $F>U$ for $a\ne0$.

If $U=E_*$ the target already minimizes the true radius. Otherwise take $\eta_0=(U-E_*)/2\le\eta$. Apply the preceding continuous perturbation with magnitude $\eta_0$ and center its two bumps at $\theta_1^0$ and $\theta_2^0$, respectively. For pairs with $F<U$, the maximizing channel shares its saturated sign at each roll's aligned evaluation, because each roll's Lipschitz bound is $O(kg)$ and $k\delta=o(\lambda)$. At the target the same saturation holds for all channels with magnitude at least $3g/4$, since their aligned evaluations differ by $o(g)$. Smaller channels stay below $3g/4+\eta_0<U-\eta_0$. The target radius is therefore $U-\eta_0$. With both bumps absent the radius is at least $F+\eta_0\ge U-\eta_0$. One bump present uses the corresponding slice, and both present use the Lipschitz bound from the target pair. These are the same three lower bounds with $E_A$ replaced by $U$. This realizes the target as an exact minimizer using errors of size at most $\eta$.

[Archived individual-trace replay](https://github.com/the-omega-institute/trureturing-experiments/blob/31594b6e0c8500092c956632084ef7e41bfd421f/experiments/ch39-omega-research/replay/cubic-clock-fibre-raw-roll-noise.py)

[Archived angular-sublevel replay](https://github.com/the-omega-institute/trureturing-experiments/blob/8b9fcc40fbd653c004abfc39b84ae0629c74326c/experiments/ch39-omega-research/replay/cubic-clock-fibre-trace-error-sublevel.py)
