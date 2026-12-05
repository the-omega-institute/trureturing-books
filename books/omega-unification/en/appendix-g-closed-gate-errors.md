# Rotation Cost of Closed Gate Errors

[Calibration and clocks for native gate paths](appendix-a-native-gate-calibration-and-clocks.md)

## The residual after first-order gate errors cancel {#clock-ou-native-second-order-area}

`ARGUED` See the [transported error model](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-word-error-transport). Use the transported error vectors $z_j=H_jZ_j$ from the gate-word model. Suppose $\sum_jz_j=0$ and let $E=\sum_j|z_j|^2$. The relative error is the ordered product $\exp(\epsilon[z_m]_\times)\cdots\exp(\epsilon[z_1]_\times)$. Expanding that product and its logarithm gives

$$
\log(\widehat P P^{-1})=\epsilon^2[B]_\times+O((|\epsilon|\sqrt{mE})^3), \qquad B=\frac12\sum_{j>i}z_j\times z_i.
$$

The remainder is uniform when $|\epsilon|\sqrt{mE}$ is sufficiently small, since $\sum_j|z_j|\le\sqrt{mE}$. With $p_0=0$ and $p_j=\sum_{i\le j}z_i$, the cancellation closes the error polygon. Its vector area is $-B$.

For $m\ge3$ the sharp bound is $|B|\le (E/4)\cot(\pi/m)$. Project the polygon perpendicular to $B$ and write its planar vertices as a periodic complex sequence $p_j$ with Fourier coefficients $\widehat p_k$. The oriented area is $(m/2)\sum_k|\widehat p_k|^2\sin(2\pi k/m)$, and the projected edge energy is $4m\sum_k|\widehat p_k|^2\sin^2(\pi k/m)$. Each nonconstant mode has area-to-energy ratio $\cot(\pi k/m)/4$. A regular planar $m$-gon attains the maximum absolute ratio. Reversing its traversal reverses the second-order rotation axis. For two cancelling error vectors the two error rotations are mutual inverses.

For the regular polygon, let $C$ rotate about its normal through $\theta=2\pi/m$ and let $A_0$ be the first edge's error rotation of angle $a=|\epsilon|\sqrt{E/m}$. Successive edge rotations are conjugates of $A_0$ by powers of $C$. Their ordered product is $(C^{-1}A_0)^m$ since $C^m=1$. The two axes are perpendicular, so its principal angle for sufficiently small $a$ is $m(\beta-\theta)$ with $\cos(\beta/2)=\cos(\pi/m)\cos(a/2)$. Expanding gives $ma^2\cot(\pi/m)/4+O_m(a^4)$. The common scalar clock retains the duration in this comparison. A frame reading retains the area direction supplied by the gate order.

### Fixed total angular error

A bound on the sum of angular errors gives a sharp coefficient for the same closed polygon. Let $M=\sum_j|z_j|$ and retain $\sum_jz_j=0$. For $m\ge3$,
$$
 |B|\le \frac{M^2}{4m\tan(\pi/m)} .
$$
A regular planar $m$-gon attains equality. This uses the polygon's perimeter as the error budget.

To prove it, project onto the plane normal to $B$ and orient this plane so the signed area is $|B|$. The projected perimeter is at most $M$. To maximize signed area at a fixed positive perimeter, fix one vertex at the origin. The set of vertex lists with this perimeter is compact. A zero edge reduces to a polygon with fewer sides, and $\cot(\pi/m)/m$ increases with $m$. The two-side case has area zero, so induction reduces the positive maximum to nonzero edges.

Write the edges as $e_i=\ell_i u_i$ with $|u_i|=1$ and use indices modulo $m$. At the maximum the area and perimeter gradients with respect to vertex $i$ satisfy
$$
 -\tfrac12 J(e_i+e_{i-1})=\lambda(u_{i-1}-u_i),
$$
where $J$ is the planar right-angle rotation. The equation also holds at the fixed vertex by translation invariance. Scaling the polygon shows $\lambda=2A/M'>0$ for area $A$ and perimeter $M'$. Parallel adjacent directions are impossible by this equation. Taking its dot product with $u_i+u_{i-1}$ then gives $\ell_i=\ell_{i-1}$. The same equation forces all oriented turns to equal the same $\theta\in(0,\pi)$, with $\lambda=(\ell_i/2)\cot(\theta/2)$. Thus $\theta=2\pi k/m$ for some integer $k\ge1$, and $A=(M'^2/(4m))\cot(\pi k/m)$. This is largest at $k=1$. The proof applies to signed area even when the candidate polygon crosses itself.

For the finite gate word, the $k$th derivative of the relative product with respect to $\epsilon$ has operator norm at most $M^k$ by the multinomial rule and orthogonality of every factor. Under first-order cancellation Taylor's formula therefore gives
$$
 \|\widehat P P^{-1}-I-\epsilon^2[B]_\times\|\le\frac{|\epsilon|^3M^3}{6}.
$$
Consequently at fixed $m$ the largest residual over this perimeter budget has leading term $\epsilon^2 M^2/(4m\tan(\pi/m))$, with absolute error at most $|\epsilon|^3 M^3/6$. The exact edge transports preserve norm throughout this comparison.

At each fixed $m\ge3$, the regular polygon also maximizes the exact principal angle for all sufficiently small positive total budgets $\rho=|\epsilon|M$. The maximum is
$$
 2m\arccos\!\left(\cos(\pi/m)\cos(\rho/(2m))\right)-2\pi .
$$
Use the closed normalized edges $w_j=z_j/M$, with $\sum_j|w_j|=1$ and $\sum_jw_j=0$. Replacing $\epsilon$ by its absolute value amounts to changing every $w_j$ by its negative. For the relative rotation product $E_\rho$, maximize the squared norm of its principal rotation vector divided by $\rho^4$. The product Taylor estimate shows that this function converges uniformly on the compact normalized edge set to the squared vector area. It extends real analytically in the budget and the edges near the regular orbit. Indeed $\log E_\rho$ is analytic near the identity and has zero constant and first-order terms on the closed edge set. The area maximizers form a single spatial rotation orbit. The equality case above first forces the edges into the projection plane, then forces a full regular traversal.

The limiting maximum has a negative definite Hessian transverse to that orbit. First work in the plane. At a regular polygon, the constrained area Hessian is negative semidefinite. A tangent vector in its kernel satisfies the linearized area and perimeter gradient equation above with some derivative $\lambda'$. This follows because a null vector annihilates the Hessian bilinear form on the perimeter tangent space, so its Hessian covector is a multiple of the perimeter gradient. Differentiate the scalar equation $(\ell_i-\ell_{i-1})\sin\theta_i=0$. All first length variations are equal, and their sum vanishes, so each is zero. Differentiating the remaining relation $\tan(\theta_i/2)=\ell_i/(2\lambda)$ in the linearized gradient equation now gives equal first variations of all turns. Their sum vanishes because the total turn remains $2\pi$ locally. Thus the only tangent vectors in the planar kernel are infinitesimal common rotations, after fixing translation.

For a spatial variation, rotate the polygon smoothly so the area normal is fixed, then project into that plane. If $a_i$ is the first vertical variation of edge $i$, the projected perimeter along the variation is
$$
 1-\frac{t^2}{2}\sum_i a_i^2/\ell_i+o(t^2).
$$
Normalize the projected polygon to perimeter one. The spatial area equals the planar normalized area times the square of the projected perimeter. Every nonzero vertical first variation therefore adds a strictly negative term to its second derivative. With zero vertical variation, the planar Hessian argument applies. This proves the transverse Hessian bound for the area, and hence for its square since area is positive at the maximum.

The regular polygon is stationary for the exact objective at every sufficiently small budget. Cyclic index shift of the factors changes the product by conjugation, and a common spatial rotation also preserves the angle. Combining the shift with the inverse regular spatial turn fixes the regular edge list. A fixed tangent vector for this symmetry must have each of its entries obtained from its preceding entry by the regular turn. Closure removes its vertical component, and the perimeter tangent condition removes its component along the regular edges. The fixed tangent space thus consists of the common planar rotation direction. The gradient is fixed by the symmetry and orthogonal to spatial rotations, so it vanishes.

In a smooth local slice to the spatial rotation orbit the limiting Hessian is invertible. The implicit function theorem gives a unique nearby critical point for each sufficiently small $\rho$, and stationarity identifies it as the regular polygon. Compactness and uniform convergence force every exact global maximizer to approach the regular orbit as $\rho\downarrow0$. Thus every maximizer at sufficiently small budget is a spatial rotation of the regular word. The formula follows by multiplying its equal edge rotations, as in the regular polygon calculation above.

For four steps the exact optimum changes at finite angular budget. Put $\rho_0=8\arcsin(2^{-1/4})$. For $\rho_0\le\rho\le8\pi-\rho_0$, the greatest principal spatial angle among all closed four-step error words is $\pi$. Within the interior of this interval a rhombus reaches it while the regular square has a smaller principal angle, even with identical individual edge lengths.

Use the normalized chronological edge list $(u,v,-u,-v)/4$ with unit $u,v$. Write $A=c+su$, $B=c+sv$, where $c=\cos(\rho/8)$, $s=\sin(\rho/8)$, and the axes are viewed as pure unit quaternions. The signed product is $B^{-1}A^{-1}BA$. Conjugation by $A^{-1}$ rotates $v$ through angle $-\rho/4$ about $u$. Taking the scalar part of $(c-sv)(c+sA^{-1}vA)$ gives
$$
\operatorname{Re}(B^{-1}A^{-1}BA) =1-2\sin^4(\rho/8)\bigl(1-(u\cdot v)^2\bigr).
$$
On the stated interval $\sin^4(\rho/8)\ge1/2$, so one can choose the rhombus angle $\gamma$ to satisfy $\sin^2\gamma=1/(2\sin^4(\rho/8))$. The scalar part vanishes and the principal angle is $\pi$. In the interior the square has a strictly negative scalar part and principal angle $2\arccos|\operatorname{Re}Q|<\pi$. At $\rho=4\pi$ the square gives the signed central value $-1$, while $\gamma=\pi/4$ gives a spatial half-turn. These closed errors preserve the norms, intended gates and assigned clock durations.

#### Opposite edges with matching lengths

The first half-turn budget is $\rho_0$ for every closed four-edge family with matching opposite lengths, even when the edge vectors are not coplanar or their adjacent lengths differ. In the entire matched-length class the signed scalar satisfies
$$
 \operatorname{Re}Q\ge 1-2\sin^4(\rho/8),\qquad 0<\rho\le8 .
$$
Equality holds only for the square, up to a common spatial rotation. Thus it is the unique maximizer of the principal angle for $0<\rho\le\rho_0$. The already constructed rhombi attain $\pi$ on the interval from $\rho_0$ to $8\pi-\rho_0$.

Write the two half-lengths as $a\ge b\ge0$, let $s=a+b=\rho/4\le2$, and put $d=a-b$. Let $u,v$ be the first two unit axes, let $c=u\cdot v$ and let $D=|a u+b v|$. The other two axes have the same pair dot product because their weighted sum is its negative. The quaternion of the first pair has transverse vector squared norm
$$
 R^2=(1-c^2)\left(\sin^2 a\sin^2 b+
       \frac{(b\sin a\cos b-a\cos a\sin b)^2}{D^2}\right).
$$
Indeed its vector part is $\sin a\cos b\,u+\cos a\sin b\,v+\sin a\sin b\,(v\times u)$. Project perpendicular to the pair sum. The linear part and the cross product are orthogonal there. The opposite pair has the same scalar component and transverse norm, with opposite axial component. Hence the full scalar is at least $1-2R^2$. The cases $b=0$ or $D=0$ reduce to inverse pairs.

Since $D^2-a^2(1-c^2)=(b+ac)^2$, one gets
$$
 R^2\le(\sin a\sin b)^2+G^2,\qquad
 G=\frac{s\sin d-d\sin s}{s+d}.
$$
For $d>0$, put $r=d/s$. The function $\operatorname{sinc}$ decreases on $[0,2]$. Using $\sin d=2\sin(d/2)\cos(d/2)$ and $d\ge2\sin(d/2)$ gives
$$
 0\le \frac{G}{\sin(d/2)}
  \le\frac{2(1-\operatorname{sinc}s)}{1+r}
  <\frac{\sqrt2\sin(s/2)}{1+r}.
$$
For the strict inequality let $x=s/2\le1$. The alternating Taylor bound gives $(1-\operatorname{sinc}(2x))/x\le 2x/3-2x^3/15+4x^5/315\le172/315$. The last polynomial increases on $[0,1]$, and $\sqrt2(172/315)<5/6\le\sin x/x$. Also $\sin(d/2)/\sin(s/2)\le6r/5$ and $(6r/5)^2\le2(1-(1+r)^{-2})$ for $0\le r\le1$. These bounds show
$$
 G^2<\sin^2(d/2)\bigl(2\sin^2(s/2)-\sin^2(d/2)\bigr).
$$
Since $\sin a\sin b=\sin^2(s/2)-\sin^2(d/2)$, this proves $R^2<\sin^4(s/2)$ when $d>0$. If $d=0$, the transverse formula gives equality only when the first two axes are perpendicular. Equality for the complete scalar additionally requires the two transverse cross products to align. With opposite pair sums this forces the opposite axes to be the negatives of the first two, giving the square. Finally $\sin 1>2^{-1/4}$ follows from the alternating Taylor lower bound of degree seven, so $\rho_0<8$ and the signed lower bound covers the full range before the first half-turn.

#### Local square optimality at the four-edge half-turn threshold

For every budget \(0<\rho\le8\), the square is a strict local minimum, modulo common spatial rotations, of the signed quaternion scalar among all closed spatial four-edge error words at that budget. In particular, the threshold square at \(\rho_0=8\arcsin(2^{-1/4})\) has a neighborhood of normalized shapes containing no half-turn at nearby smaller budgets.

Write \(x=\rho/8\) and \(S=\sin^2 x\). Split the word into two consecutive pairs with half-edge lengths
$$
 (a,b)=(x+h+t_1,x+h-t_1),\qquad
 (c,d)=(x-h+t_2,x-h-t_2).
$$
The Euclidean diagonal in the half-edge vectors has length \(D\), and \(D=\sqrt2 x\) at the square. The pair products have scalar coefficients \(\alpha_1,\alpha_2\), axial coefficients \(\beta_1,\beta_2\) along their own sums, and transverse lengths \(R_1,R_2\). With \(\phi\) the angle from alignment of the transverse vectors, the signed scalar is
$$
 F=\alpha_1\alpha_2+\beta_1\beta_2-R_1R_2\cos\phi .
$$
These five variables \(h,t_1,t_2,D,\phi\) are smooth shape coordinates near the square. Align the first pair sum to a fixed axis and its nonzero transverse quaternion coefficient to a fixed direction around that axis. Both triangles are nondegenerate, and their sides determine each pair up to a rotation about its sum. The remaining relative rotation is \(\phi\).

The first four coordinate derivatives vanish at the square by symmetry in each length difference, exchange of the two pairs, and the stationary diagonal calculation below. The twist derivative vanishes at \(\phi=0\). The Hessian is diagonal in these coordinates. The pair invariants are even in each \(t_i\), exchange sends \(h\) to \(-h\) with \(t_1=t_2=0\), and the twist enters through its cosine.

With \(h=t_1=t_2=\phi=0\), put \(C_D=D^2/(2x^2)-1\). Then \(F=1-2S^2(1-C_D^2)\), so the quadratic coefficient in \(D-\sqrt2 x\) is \(4S^2/x^2\). The twist coefficient is \(S^2/2\).

For either length-difference coefficient, first vary \(t_1=t_2=t\) and keep \(h=0,D=\sqrt2 x,\phi=0\). The matched-pair identity gives \(F=1-2R_1^2\). Write \(f(y)=\log(\operatorname{sinc} y)\) and \(j(y)=-\frac{d}{dy}(y\cot y)\). The transverse formula gives
$$
 R_1^2=S^2\left(1+\left[2f''(x)+\frac{4(j(x)^2-1)}{D^2}\right]t^2+O(t^4)\right).
$$
Indeed, the squared sinc-product contributes \(2f''(x)\), and the two remaining factors are \(1-4t^2/D^2\) and \(1+4j(x)^2t^2/D^2+O(t^4)\). Here \(f''(x)=1/x^2-\csc^2x<0\). Also \(j>0\) and \(j'=2\csc^2x(1-x\cot x)>0\) on \(0<x\le1\), with \(j(1)<1\) by \(\tan 1>1\). Therefore both identical length-difference coefficients of \(F\) are positive.

For the pair-sum imbalance \(h\), fix \(D=\sqrt2x\) and \(t_1=t_2=\phi=0\). At either equal pair length \(y=x\pm h\), the three coefficients are
$$
 \alpha(y)=1-\frac{D^2\sin^2 y}{2y^2},\qquad
 \beta(y)=\frac{D\sin(2y)}{2y},\qquad
 R(y)=\frac{D\sqrt{4y^2-D^2}\sin^2 y}{2y^2}.
$$
The identity \(\alpha^2+\beta^2+R^2=1\) gives the quadratic coefficient of \(F\) in \(h\) as \(-2(\alpha'^2+\beta'^2+RR'')\) at \(y=x\). Differentiation at fixed \(D\) gives \(R''(x)=2\cos(2x)-4S/x^2\) and
$$
 \alpha'^2+\beta'^2+RR''
 =2\cos x\left(\cos x(1+(\sin x/x)^2)-2\sin x/x\right)<0 .
$$
For \(0<x\le1\) one has \(0<\cos x<\sin x/x\le1\), which gives the strict sign. This proves positivity in the remaining mode.

The Hessian is therefore positive definite on the five shape coordinates. Its coefficients vary continuously near \(\rho_0\), so one can choose a common neighborhood of the normalized square shapes for all nearby budgets. Below \(\rho_0\) the square scalar \(1-2\sin^4(\rho/8)\) is positive, hence every shape in that neighborhood has positive scalar as well. A global lower bound in the unmatched-length class still requires control away from the square.

#### The three-edge threshold and a short-edge exclusion

A closed three-edge error word first attains a half-turn at total budget $3\pi$. At budget at most $8$, its signed scalar is strictly larger than $1/18$. This supplies a uniform exclusion for four-edge words with a full edge angle at most $1/18$.

For a nondegenerate triangle, cyclically put a shortest half-edge of length $c>0$ last. Write $s=a+b$ and $e=|a-b|$ for the first pair, so $e\le c\le s$, $s\ge2c$. Its diagonal has length $c$. With $\lambda=(c^2-e^2)/(s^2-e^2)$, the first pair's scalar and axial coefficients satisfy
$$
 \alpha=\lambda\cos s+(1-\lambda)\cos e,\qquad
 \beta=\frac{\lambda s\sin s+(1-\lambda)e\sin e}{c}.
$$
This is obtained by using the product-to-sum identities in the two-factor scalar and axial formulas with diagonal $D=c$. The last half-edge lies opposite the pair sum, and its product with the pair has scalar $\alpha\cos c+\beta\sin c$. Write
$$
 P(y)=\cos y\cos c+\frac{y}{c}\sin y\sin c.
$$
The scalar is $\lambda P(s)+(1-\lambda)P(e)$. If the total half-length is at most $3\pi/2$ and $c<\pi/2$, then $P$ is increasing on $[0,c]$. Indeed
$$
 P'(y)=\sin y\left(\frac{\sin c}{c}-\cos c\right)
             +y\cos y\,\frac{\sin c}{c}\ge0 .
$$
Thus $P(e)\ge\cos c$. If $P(s)\ge\cos c$ this already bounds the scalar below by $\cos c$. Otherwise $0\le\lambda\le(c/s)^2$, and with $q=c/s$ the scalar is at least
$$
 \cos c\,[1-q^2(1-\cos s)]+q\sin s\sin c .
$$
For $s\le\pi$ this is at least $\cos c/2$. If $s=\pi+t>\pi$, the budget gives $c\le\pi/2-t$. Then $\tan c\sin t\le\cos t\le1$ and $q<1/2$. The lower bound is at least $\cos c(1-2q^2-q)>0$. At $c=\pi/2$ all three lengths equal $\pi/2$, so the half-edge axes lie in a plane and the product of the three pure quaternions has zero scalar. This realizes the threshold. Collinear or zero-edge triangles give the identity.

With total half-length at most $4$, in the first case $s\le\pi$ the lower bound is at least $\cos(4/3)/2>1/18$. In the second case $c<4-\pi<1$, $q<1/3$, and $\cos c>1/2$. The first term is greater than $7/18$ and the magnitude of the negative term is less than $1/3$, again giving the claimed margin.

In a four-edge word, merge a shortest half-edge $X$ into its following half-edge $Y$. Closure survives and the budget weakly decreases. The change in the pair product is bounded by
$$
 \|e^Y e^X-e^{Y+X}\|\le \|e^X-1\|+\|e^Y-e^{Y+X}\|\le 2|X|.
$$
The last inequality is the integral derivative formula for exponentials of pure quaternions, whose intervening exponentials are unitary. Other factors preserve this norm bound. Hence if the full edge angle $2|X|\le1/18$ and the budget is at most $8$, the original scalar remains strictly positive.

#### Equal adjacent-pair budgets with arbitrary individual lengths {#ou-closed-error-four-equal-pair-budgets}

Split a closed four-edge list into consecutive pairs. Suppose the two pairs have the same half-length sum $s$, with $0<s\le2$. Their individual lengths may differ independently. The signed scalar satisfies $F\ge1-2\sin^4(s/2)$. Equality requires a square. Thus the first half-turn budget on this class is $8\arcsin(2^{-1/4})$.

Use the common diagonal $D$ and the pair coordinates $(\alpha,\beta,R)$, with $\beta$ measured along each pair's own sum. If $0<D<s$, put $e=|a-b|$. By the product-to-sum formulas, $\alpha$ and $D\beta$ are the values at $D^2$ of the linear interpolants on $[e^2,s^2]$ of
$$
 f(z)=\cos\sqrt z,\qquad g(z)=\sqrt z\sin\sqrt z.
$$
For the other pair $(\alpha_2,\beta_2,R_2)$, we have $\alpha_2\le1$ and $\beta_2/D\ge \sin s/s$. The second inequality follows by writing the interpolant of $g$ as a convex combination and using $g(z)/z=\operatorname{sinc}\sqrt z\ge\operatorname{sinc}s$.

For $0<z\le4$ and $u=\sqrt z$, $f''(z)>0$ and
$$
 -\frac{g''(z)}{f''(z)}
 =1+\frac{u^2\sin u}{\sin u-u\cos u}
 \ge1+3\operatorname{sinc}2.
$$
Indeed $\sin u-u\cos u=\int_0^u v\sin v\,dv\le u^3/3$. The alternating sine series gives $\operatorname{sinc}2>4/9$. Consequently $\alpha_2 f+(\beta_2/D)g$ is strictly concave, since $(4/9)(1+3\cdot4/9)>1$. Moving the left interpolation endpoint from $0$ to $e^2$ therefore increases $\alpha_2\alpha+\beta_2\beta$, strictly if $e>0$.

The transverse norm is largest at $e=0$. In fact, with $k=(b\cot b-a\cot a)/(a-b)$ for $a>b$, its square divided by the equal-split square is
$$
 \left[\frac{\operatorname{sinc}a\operatorname{sinc}b}{\operatorname{sinc}^2(s/2)}\right]^2
 (1-e^2/D^2)(1+k^2e^2/D^2).
$$
This follows by projecting the vector part perpendicular to the pair sum. Its linear part there is perpendicular to the cross product. The squared cross product of the half-edge vectors is $(s^2-D^2)(D^2-e^2)/4$. The sinc product is bounded by concavity of $\log\operatorname{sinc}$. For $k$, the derivative $-(u\cot u)'$ is increasing and convex on $[0,2]$ by the sine product expansion $4u\sum_{n\ge1}(n\pi)^2/((n\pi)^2-u^2)^2$. Its average on $[b,a]$ is at most its average on the larger centered interval $[0,s]$, and then at most its average on $[0,2]$, namely $(1-2\cot2)/2<1$. The last inequality follows from $\sin2+2\cos2>0$ by alternating Taylor bounds. Zero lengths are included by continuity.

The least scalar over the relative twist is $\alpha_1\alpha_2+\beta_1\beta_2-R_1R_2$. The two comparisons show that equalizing each pair lowers this minimum, with strict decrease if its lengths differed. With equal splitting in both pairs the scalar is at least $1-2R_0^2$, where
$$
 R_0^2=\tfrac14D^2(s^2-D^2)\operatorname{sinc}^4(s/2)\le\sin^4(s/2).
$$
Equality needs $D=s/\sqrt2$ and aligned transverse coefficients. At the right angle the transverse coefficient is parallel to the pair's cross product. With opposite pair sums and equal lengths, transverse alignment forces the second pair's edges to be the first two negated in the same order. This gives a square. At $D=0$ or $D=s$ the pair products are inverse and the scalar is one.

#### Adjacent pairs of large total length

At a total full-angle budget at most $8$, a four-edge word also has positive signed scalar whenever any two adjacent half-edge lengths sum to at least $31/10$.

For pure quaternions $X,Y$, the difference between $e^Y e^X$ and $e^{X+Y}$ has norm at most $\tfrac12\|[Y,X]\|=|X\times Y|$. Indeed differentiate $e^{(1-v)(X+Y)}e^{vY}e^{vX}$ for $0\le v\le1$. Its derivative has norm at most $\|e^{vY}X-Xe^{vY}\|\le v\|[Y,X]\|$ by one more integration. All exponential factors are unitary. Apply this separately to the two pairs. Their summed exponents are opposite, so the distance of the whole quaternion to $1$ is at most
$$
 \frac{D}{2}\left(\sqrt{s^2-D^2}+\sqrt{t^2-D^2}\right),
$$
where $s\ge31/10$, $t\le4-s\le9/10$ and $0\le D\le t$. Here each cross product uses the bound obtained by dropping the squared length difference from $D^2$. Use $A(D)=sD/2-D^3/(4s)$ as the upper bound for the first term. Since $A'\ge m=s/2-3t^2/(4s)>0$, the expression is at most
$$
 A(t)-m(t-D)+\tfrac{t}{2}\sqrt{2t(t-D)}
 \le \frac{st}{2}+\frac{3t^5}{4s(2s^2-3t^2)}.
$$
The last bound comes from maximizing the quadratic in $\sqrt{t-D}$. The first term is bounded by $s(4-s)/2$, decreasing on this range, while the second increases with $t$ and decreases with $s$. At $s=31/10,t=9/10$ the bound is $29220489/20819600<141/100<\sqrt2$. A unit quaternion within distance $\sqrt2$ of $1$ has positive scalar.

#### A global lower bound on the four-edge half-turn budget

The least budget $\rho$ of any closed four-edge half-turn satisfies
$$
 \rho\ge16\arcsin(\sqrt\pi/4).
$$
Here the angle distance on the unit-quaternion sphere is $d(P,Q)=\arccos\operatorname{Re}(P^{-1}Q)$. It is invariant under left and right multiplication, and a half-turn has distance $\pi/2$ from $1$.

The path used in the commutator estimate yields the stronger spherical estimate
$$
 d(e^Ye^X,e^{X+Y})\le \operatorname{sinc}^2(|Y|/2)|X\times Y|.
$$
Indeed the exact speed is $2|\sin(v|Y|)|,|X\times Y|/|Y|$. In the budget range $\rho\le8$ one has $|Y|\le2$ by closure. Thus integrating this speed gives the stated formula. Inversion allows $X$ to replace $Y$ in the sinc factor. For a pair with half-length sum $s$, use the larger length, which is at least $s/2$. The pair cross-product bound then gives a spherical distance at most $\frac12 D\sqrt{s^2-D^2}\,\operatorname{sinc}^2(s/4)$.

For fixed $D$, the function $s\mapsto\sqrt{s^2-D^2}\,\operatorname{sinc}^2(s/4)$ is concave on $D\le s\le4$. The square-root factor is nonnegative, increasing and concave. The sinc factor is nonnegative and decreasing. It is concave on this range as well, since
$$
 \operatorname{sinc}^2(s/4)=2\int_0^1(1-v)\cos(sv/2)\,dv
$$
and $\cos(sv/2)\ge1-s^2v^2/8$. The sign of its second derivative follows from $1/12-s^2/240>0$. The second derivative of the product is nonpositive because the first derivatives of the factors have opposite signs. By concavity, the sum of the two pair bounds with $s+t=\rho/2$ is at most
$$
 D\sqrt{(\rho/4)^2-D^2}\,\operatorname{sinc}^2(\rho/16)
 \le 8\sin^2(\rho/16).
$$
The summed exponents are inverse, so the triangle inequality on the quaternion sphere bounds the distance of the fourfold product to $1$ by this sum. The half-turn condition gives the claim for $\rho\le8$, and the bound also holds for larger budgets.

Equality in this lower bound is excluded. The product in the concavity argument is strictly concave when $D>0$, so equality requires equal adjacent-pair sums. The lower bound is below $15/2$, since $\sin(15/32)>\sqrt\pi/4$, and the equal-sum bound is positive at $\rho=15/2$, since $2\sin^4(15/16)<1$. Both comparisons follow from the alternating sine bounds and $\pi<22/7$. The compact set with budget at most $8$ contains a square half-turn, so the minimum is attained and is strictly greater than the displayed lower bound.

#### The exact half-turn threshold for all four-edge words {#ou-closed-error-four-edge-exact-threshold}

`CERT` Among all closed spatial four-edge error words, the first half-turn budget is $\rho_*=8\arcsin(2^{-1/4})$. At that budget only the square attains a half-turn, up to a common spatial rotation. The proof combines pair equalization with a finite Arb enclosure of the remaining shapes.

Choose the cyclic cut that minimizes the absolute difference of adjacent-pair sums. Put $s=m+h$, $t=m-h$ with $h\ge0$, where $m=\rho/4$. Write $e,f$ for the two absolute differences within each pair and $D$ for the common diagonal. The difference at the other cut is at most $e+f$, so $2h\le e+f\le2D\le2t$ and $s\le3t$. A candidate through $\rho_*$ satisfies $m\ge7/4$ by the spherical lower bound above, and then $s\le3$. The scalar of either pair is at least $\cos D$ by convexity of $z\mapsto\cos\sqrt z$ on $[0,9]$. Thus the two pairs together have angle distance at most $2D$ from $1$, so a half-turn needs $D\ge\pi/4>25/32$.

Two regions permit exact pair equalization. If $s,t\le49/24$, use $\operatorname{sinc}(49/24)>87/200$ in the curvature ratio for the two secants. This gives $(87/200)(1+3\cdot87/200)>1$, which dominates the scalar coefficient of the other pair. The transverse estimate uses $k\le(1-(49/24)\cot(49/24))/(49/24)<1$. These inequalities follow from the alternating sine and cosine bounds through degrees eleven and ten.

The second region is $s,t\le9/4$, $e,f\le5/4$. For either pair of sum $u$ the equal-split sinc product bound gives $\alpha\le1-(D^2/2)\operatorname{sinc}^2(u/2)\le103/128$. Here $D\ge25/32$ and $\operatorname{sinc}(9/8)>4/5$. In the weighted curvature comparison, at least one sum is at most $2$. Use $\operatorname{sinc}(2)>9/20$ and $\operatorname{sinc}(9/4)>69/200$. The smaller of the two resulting products $\operatorname{sinc}(u)(1+3\operatorname{sinc}(v))$ exceeds $103/128$. The interval mean defining $k$ increases with both the sum and the difference, by monotonicity and convexity of $-(x\cot x)'$. At the extreme it is
$$
 k(9/4,5/4)=\frac{(1/2)\cot(1/2)-(7/4)\cot(7/4)}{5/4}<1
$$
from the rational bounds $23/25$ and $-8/25$ for the two numerator terms. The same concavity and transverse comparison therefore allow both pairs to be equalized independently in this region.

After equalization, the other cyclic cut has equal sums $m,m$. The earlier square inequality gives $F\ge1-2\sin^4(m/2)$. Equality at $m=\rho_*/4$ requires a square after equalization. Its diagonal in either cut is nondegenerate. Strictness of the pair comparison there implies that the original splits were equal as well. At a degenerate diagonal the equalized shape does not meet the square equality conditions.

For the complement, put $P=\alpha_1\alpha_2+\beta_1\beta_2$ and $W=\alpha_1\beta_2-\alpha_2\beta_1$. Both sign tests use $P>0$. Either $P^2>R_1^2R_2^2$ or $1>R_1^2+R_2^2+W^2$ proves strict positivity at the worst twist. Their equivalence follows from $P^2+W^2=(1-R_1^2)(1-R_2^2)$.

The replay bisects closed boxes in $(m,h,D,e,f)$ with integer endpoint units $2^{-24}$. The initial intervals are $[7/4,33518779/2^{24}]$, $[0,5/4]$, $[25/32,2]$, $[0,2]$, and $[0,2]$. The first upper endpoint is the outward ceiling of $\rho_*/4$. Clips use $2h\le e+f$, $e,f\le D$, $D\le m-h$ and $s\le3$. When a box lies within either equalization region the analytic argument applies to its points with $m\le\rho_*/4$. Else the computed intervals must prove the strict sign test. A failed test is subdivided in its widest dimension.

The scalar endpoints use the convex secant of $\cos\sqrt z$ at $z=D^2$. The endpoints for $\beta/D$ use the concave secant of $\sqrt z\sin\sqrt z$ divided by $z$. This quotient decreases with $z$ because the affine intercept is nonnegative. The radius upper bounds use $1-\alpha^2-\beta^2$ and the cross-product formula. In the latter, bound the sinc product at the least sum and difference. Bound $k$ at the largest sum and difference. Maximize $z(s^2-z)$ on the diagonal interval and $(1-x)(1+k^2x)$ on the interval of $x=e^2/D^2$. Both are quadratic maximizations with endpoint and vertex checks. Thus all endpoint bounds are outward.

With Arb precision 64, the replay visits $32{,}857$ boxes. Its leaves are $49$ empty boxes, $2{,}694$ boxes covered by equalization, and $13{,}686$ with strict interval signs. This excludes half-turns below $\rho_*$, and at $\rho_*$ the analytic square case supplies the sole equality shape.

The square uniquely minimizes the signed scalar at every budget $0<\rho\le8$. If $m\le49/36$, the minimizing cyclic cut has $s\le3m/2\le49/24$, so the first equalization argument covers every shape. For higher $m$, reuse the interval search with $m\in[87/64,2]$ and $D\ge11/16$. The second equalization region still requires $D\ge25/32$.

In a box let $C$ be the outward upper bound on $1-2\sin^4(m/2)$ at its smallest $m$. Replace the sign tests by $P-C>0$ together with either $(P-C)^2>R_1^2R_2^2$ or $1-2PC+C^2>R_1^2+R_2^2+W^2$. A passing box lies strictly above the square bound. For $D\le11/16$ and $m\in[87/64,2]$, the spherical angle bound is $D\sqrt{m^2-D^2}\operatorname{sinc}^2(m/4)$. The product $D\sqrt{m^2-D^2}$ increases with $D$ in this range. Divide the interval in $m$ into $164$ subintervals of width $1/256$. Bound the angle using $D=11/16$, the upper endpoint of $m$ in the square root, and the lower endpoint in the sinc factor. On each subinterval, Arb verifies that the cosine of this bound exceeds the square scalar at the lower $m$ endpoint.

The final comparison replay visits $231{,}035$ boxes, with $645$ empty leaves, $13{,}065$ equalized leaves, and $101{,}808$ strict comparisons. Thus for every budget in the stated range the unique minimizing shape is the square and its signed scalar is $1-2\sin^4(\rho/8)$.

#### Analytic joint comparison for every cyclic cut of minimum disparity

The square minimum through $\rho=8$ also follows by an analytic comparison without the multidimensional interval subdivision. Choose a cyclic cut of minimum disparity, as above. With pair sums $s\ge t$ we have $s\le3t$, $s+t\le4$ and hence $s\le3$. The case $s,t\le2$ uses the earlier weighted curvature and transverse comparisons. In the remaining case $2<s\le3$ and $t<2$.

For a pair of sum $u$ and internal difference $v$, write its unit triple of invariants as $p_v=(\alpha_v,\beta_v,R_v)$, with equal-split triple $p_0$. At $0<D<u$,
$$
 A_u=(1-\cos u)/u^2,\quad
 \alpha_0=1-D^2A_u,\quad \beta_0=D\operatorname{sinc}u,\quad
 R_0=D\sqrt{u^2-D^2}A_u.
$$
For a second pair with invariants $(\alpha',\beta',R')$, let $\Phi(p_v,p')=\alpha_v\alpha'+\beta_v\beta'-R_vR'$ be the minimum over relative twist. Since $p_v,p_0$ are unit vectors, their support inequality gives
$$
 \Phi(p_v,p')-\Phi(p_0,p')\ge
 (\alpha'+R'\alpha_0/R_0)\Delta\alpha+
 (\beta'+R'\beta_0/R_0)\Delta\beta ,
$$
where $\Delta\alpha=\alpha_v-\alpha_0$ and $\Delta\beta=\beta_v-\beta_0$. From the secant formulas and convexity of $\cos\sqrt z$, $\Delta\alpha<0$ when $0<v\le D<u$, and
$$
 \Delta\beta=(-\Delta\alpha)\frac{r(u,v)}{D},\qquad
 r(u,v)=\frac{u^2\operatorname{sinc}v-u\sin u}
 {u^2(1-\cos v)/v^2-(1-\cos u)}.
$$
The denominator is positive because $(1-\cos u)/u^2$ decreases on $(0,\pi)$. We shall use $r(u,v)\ge3$ for $v<u\le2$ or $2\le u\le31/10$ with $v\le2$.

For this bound define $K(u)=\operatorname{sinc}u-3(1-\cos u)/u^2$. The desired ratio inequality is $K(v)\ge K(u)$. Let $N=u^3K'(u)=u^2\cos u-4u\sin u+6(1-\cos u)$. We have $N'=2\sin u-2u\cos u-u^2\sin u$ and $N''=-u^2\cos u$. On $[0,\pi/2]$ the derivative $N'$ decreases from zero. On $[\pi/2,2]$ it increases with $N'(2)<0$, so $K$ is strictly decreasing on $(0,2]$. On $[2,31/10]$ the function $N$ is convex and starts negative. Hence $K$ first decreases and can then increase, with maximum at an endpoint. The strict inequality $K(31/10)<K(2)$ proves the ratio bound.

For the remaining pair comparison let $H(u)=(1-\cos u)/u$. When $s>t>0$, set $m=(s+t)/2\le2$ and $h=(s-t)/2$. Then
$$
 H(s)-H(t)=2h\int_0^1 x\cos(mx)\operatorname{sinc}(hx)\,dx>0 .
$$
Both functions in the product after the weight $x$ decrease in $x$. The weighted Chebyshev inequality bounds the integral below by $2H'(m)\int_0^1 x\operatorname{sinc}(hx)dx$. The first factor is positive because $m^2 H'(m)=m\sin m+\cos m-1$ increases through $\pi/2$ and its value at $2$ is positive. Since $R_0(u,D)=D H(u)\sqrt{1-D^2/u^2}$, this proves $R_0(s,D)>R_0(t,D)$ for $0<D<t$.

Write $C_u=3\operatorname{sinc}u-1$. Then $C_t>0$ and $C_s+C_t>3/100$. For the latter divide $s$ at $5/2$. On $2\le s\le5/2$ use the lower bound $\operatorname{sinc}2+\operatorname{sinc}(5/2)$. On $5/2\le s\le31/10$ use $\operatorname{sinc}(3/2)+\operatorname{sinc}(31/10)$. Both sums exceed $(2+3/100)/3$. Also $C_t>3/100$. The inequalities $N'(2)<0$, $K(31/10)<K(2)$, $2\sin2+\cos2-1>0$, and these two endpoint sums follow by alternating rational Taylor bounds, with sine lower sum through degree 31, cosine lower sum through degree 30 and one further term for each upper sum.

For the long pair set $\lambda=R(t,f,D)/R_0(s,D)\le1$ by the short-pair transverse lemma and the ordering just proved. Apply the unit support inequality using $r\ge3$, $\alpha'\le1$ and $\beta'/D\ge\operatorname{sinc}t$. Its lower bound is at least
$$
 (-\Delta\alpha)[C_t+\lambda(C_s+D^2A_s)]\ge
 (-\Delta\alpha)[C_t+\min(0,C_s)].
$$
After equalizing the long pair, apply the same inequality to the short pair with $\mu=R_0(s,D)/R_0(t,D)\ge1$. Now its bracket is at least $C_s+D^2 A_s+\mu(C_t+D^2 A_t)\ge C_s+C_t$. The coefficients multiplying $\Delta\beta$ are positive since both sums are less than $\pi$. Both equalizations are strict when the corresponding internal split differs and $0<D<t$. In fact their combined scalar improvement is at least $3/100$ times the sum of the two scalar decreases $\alpha_0-\alpha_v$. For $D=t$ the short pair is collinear and independent of its internal split, and the long comparison holds with $\lambda=0$. For $D=0$ the two pairs are inverse pairs.

After equalization the consecutive lengths are $(s/2,s/2,t/2,t/2)$. Recut one edge later. Both new pair sums are $(s+t)/2\le2$, and their common internal difference is $(s-t)/2$. The already established equal-sum inequality gives the square bound, strictly if $s>t$. A cyclic recut preserves the quaternion scalar. The only equality cases have equal sums and equal individual halves, and then the previous equality argument gives exactly the square. This proves the full signed minimum for every $0<\rho\le8$. The interval replay in the preceding subsection is an independent check of that conclusion.

#### Exact four-error budget for indistinguishable signed returns {#ou-actual-closed-spin-four-error-budget}

Take the signed lifts $g_2,g_3$ of the actual matched one-join and two-join routes closed by the same minor arc, in a registered Spin(3) frame. For the transported error model, allow four pure vector perturbations on each route, with zero sum after transport by their respective ideal suffixes, and total angular length at most $\rho_i\le\rho_*=8\arcsin(2^{-1/4})$. Directions and magnitudes may vary continuously in this model. Use the signed angle metric $d_s(q,p)=2\arccos\operatorname{Re}(q\bar p)$ on unit quaternions.

By the four-edge square theorem the reachable return from $g_i$ is exactly the closed metric ball of radius
$$
 \Theta(\rho_i)=4\arcsin(\sin^2(\rho_i/8)).
$$
The upper bound follows from the signed scalar minimum. Conversely, for every angle from zero through this radius use a square of a suitable smaller budget and conjugate its quaternion product to the prescribed axis. The local error vectors are obtained by pulling each transported vector back through its ideal suffix.

Put $\Psi=d_s(g_3,g_2)$. Bi-invariance and the triangle inequality give a lower bound on the perturbed angular gap. It is attained by moving the two returns along a minimizing great circle joining them, which also proves attainability at antipodal endpoints. The minimum Euclidean quaternion gap is therefore exactly
$$
 \Delta_{\rm err}=2\sin\left(\frac{[\Psi-\Theta(\rho_2)-\Theta(\rho_3)]_+}{4}\right).
$$
Here $[x]_+=\max(x,0)$. Equal per-route error budgets first allow identical signed returns at $\rho=8\arcsin\sqrt{\sin(\Psi/8)}$. If the two based frames may rotate independently, minimize $\Psi$ over conjugates of the returns. Writing their signed angles as $\omega_i=2\arccos\operatorname{Re}g_i$, this minimum is $|\omega_2-\omega_3|$, attained by aligning imaginary axes. The same metric-ball result then holds after taking this minimum.

For the actual small equal-clock family with normal leg scales $t(A,B,C)$, put $e=AB+AC+BC$ and $q=A^2B^2+A^2C^2+B^2C^2$. The lifts continued from zero have positive real parts. Their principal angles satisfy $\Omega_2=et^2/2+O(t^4)$, $\Omega_3=\sqrt q\,t^2/2+O(t^4)$. Hence even with independently rotated based frames the exact equal-budget threshold in this error model is
$$
 2\sqrt{e-\sqrt q}\,t+O(t^3).
$$
The stipulated four canceling transported errors are an additional model of route perturbation. The sharp attainment uses independent unconstrained real error directions.

If independent frame rotations must also preserve the oriented common closing chord $V_0$, the pair axis is perpendicular to $V_0$ and the triple axis has normalized chord component $\kappa$ from the actual closed transport formula. Aligning the perpendicular projections by a rotation about $V_0$ minimizes the remaining angle. The exact minimum signed angle is
$$
2\arccos\left( \cos(\Omega_2/2)\cos(\Omega_3/2) +\sqrt{1-\kappa^2}\sin(\Omega_2/2)\sin(\Omega_3/2) \right).
$$
This also bounds the original registered angle from below. At short scales $\kappa=\kappa_0+O(t^2)$ with $\kappa_0=ABC/(\sqrt q\sqrt{A^2+B^2+C^2})$. The leading coefficient of this minimum angle is $t^2/2$ times
$$
 \sqrt{e^2+q-2e\sqrt q\sqrt{1-\kappa_0^2}}.
$$
It is strictly larger than the coefficient obtained with freely chosen frames. Substituting the actual chord-preserving minimum into the error radius formula gives the corresponding exact budget for the permitted frame rotations. For the original fixed common frame use its actual $\Psi$.

A common positive clock response with smallest eigenvalue $a$ gives a coherent one-input raw gap at least $a\Delta_{\rm err}$ for any unit quaternion input. Two full matrix readings with operator errors at most $\eta_i$ can be independently polar-calibrated when their responses have smallest eigenvalues $a_i>\eta_i$. Apply each recovered orthogonal factor to the unit quaternion $1$. Its chord error per route is at most $2\eta_i/(2a_i-\eta_i)$ from the polar estimate in the actual theta-clock protocol. If the sum of these two bounds is less than $\Delta_{\rm err}$, the two signed estimates remain distinct even in separate graph samples.

[The actual equal-clock signed returns and closing chord](appendix-a-arc-body-transport.md#ou-short-orthogonal-signed-spin-clock) · [Polar recovery for the positive two-mesh clock](appendix-h-actual-theta-clock-errors.md#ou-actual-theta-clock-polar-return)

The geometry also supplies a gain bound for the existing signed prime-power calibration under random route errors. Let $R=g_3\bar g_2$, $\beta=\Theta(\rho_2)+\Theta(\rho_3)<\Psi$, and $v=(R-1)/|R-1|$. For any perturbed relative return $Q$, bi-invariance gives $d_s(Q,R)\le\beta$. In the quaternion sphere, $\langle v,R\rangle=\sin(\Psi/4)$ and $\langle v,1\rangle=-\sin(\Psi/4)$. The spherical triangle inequality between $v,R,Q$ therefore gives
$$
 \langle v,Q-1\rangle\ge
 \sin(\Psi/4)+\sin(\Psi/4-\beta/2)>0 .
$$
The inequality holds pointwise even when the errors are random, and is attained by moving $Q$ away from $v$ on a shortest great circle through $R$. Thus if the original signed binary calibration retains its common right mark, a common coherent reference for the route-2 baseline, and an error law giving the same mean $\overline Q$ independently of the ordinate in the pure and mixed exposures, the signed gain $\langle v,\overline Q-1\rangle$ has this lower bound. Under those assumptions the two complementary mixed exposures have conditional difference $(\overline Q-1)\cos(\gamma\log n)$. Their normalized fixed-$n$ Landau recovery continues with the perturbed mean gain, which can be estimated in the pure trials. If $\beta\le (1-\xi)\Psi$ for fixed $\xi>0$, the bound is of order $t^2$ in the actual small-route family. Thus the calibrated shot-count scale $t^{-4}$ at fixed cutoff and fixed accuracy is preserved.

The two route means also separate directly. Put $\theta=\Psi/2$ and $r_i=\Theta(\rho_i)/2$, with $r_2+r_3<\theta$ and $\theta+|r_2-r_3|\le\pi$. The latter holds in the small actual family. On a minimizing spherical geodesic from $g_2$ to $g_3$, let $p_2,p_3$ be the nearest endpoints of the two caps. Put $D=|p_3-p_2|=\Delta_{\rm err}$ and $w=(p_3-p_2)/D$. The angle from $w$ to $g_2$ is $\pi/2+(\theta-r_2-r_3)/2+r_2\le\pi$. The analogous angle from $-w$ to $g_3$ uses $r_3$. Every possible perturbed return $U_i$ in the corresponding cap consequently obeys $\langle w,U_2\rangle\le-D/2$ and $\langle w,U_3\rangle\ge D/2$. It follows that $\langle w,\mathbb E U_3-\mathbb E U_2\rangle\ge D$, sharply, for arbitrary coupling of the errors. For complementary prime preparations one can use the two pure-route means as the reference contrast while retaining the common coherent right mark. When each route has the same conditional mean $\mu_i$ after removal of the right mark, independent of the ordinate and exposure, the conditional difference is $(\mu_3-\mu_2)\cos(\gamma\log n)$. The same gain and signed Landau normalization therefore apply with these separately calibrated means.

For the remaining signed angle range $\theta+|r_2-r_3|>\pi$, put $r_b=\max(r_2,r_3)$ and $r_s=\min(r_2,r_3)$. The exact minimum of the distance between the two means is $\cos r_b-\cos(\theta-r_s)$. Indeed the projection along the center of the bigger cap separates the two means by at least this value. Take the point of the smaller cap nearest that center. Its transverse norm is $\sin(\theta-r_s)\le\sin r_b$, so its transverse projection can be matched by a mean of two points on the boundary of the bigger cap. The longitudinal gap attains the bound. If $\theta\le r_2+r_3$, the two caps intersect and the minimum distance of means is zero.

#### Literal native unit perturbations

There is a discrete bound when every transported perturbation factor lies in the 24-element Hurwitz quaternion unit group. This holds for native unit errors whose ideal suffixes also belong to that group in the common spin frame. Take each local logarithm with signed angle in $[0,2\pi]$ and impose exact transported zero sum. A four-factor error word first attains any nonidentity signed return at budget $8\pi/3$, and at this same budget it can reach a half-turn.

Indeed the positive angles available for a unit are $2\pi/3,\pi,4\pi/3,2\pi$. Below $8\pi/3$ at most three of the four factors are nonidentity. Two canceling vectors give inverse exponentials. For three nonidentity factors the only possible angle lists are three $2\pi/3$, or $2\pi/3,2\pi/3,\pi$. For the first list the axes are among the eight vectors $(\pm1,\pm1,\pm1)/\sqrt3$, and each sum of three coordinates is an odd multiple of $1/\sqrt3$. For the second list, the two $2\pi/3$ vectors have coordinate sums in $(2\pi/(3\sqrt3))\mathbb Z$ and cannot cancel a vector of angle $\pi$ on a coordinate axis. Zero sum is impossible for either list.

At $8\pi/3$, choose $u=(i+j+k)/\sqrt3$ and $v=(i+j-k)/\sqrt3$, and the consecutive full angle vectors $(2\pi/3)(u,v,-u,-v)$. Their exponentials are Hurwitz units, their sum is zero, and the product is a quaternion commutator. Its scalar is
$$
 1-2\sin^4(\pi/3)(1-(u\cdot v)^2)=0.
$$
It is therefore a signed half-turn. In particular the continuous optimal four-error ball has nontrivial radii unavailable to a literal four-unit error word. This result uses the given discrete suffix hypothesis. The separately proved dense extension with one rational gate supplies an approximation family: powers of $(3+4i)^2/25$ are dense on the $i$ circle, and conjugation by the cyclic native unit maps the same factor to the $j$ circle. Use these factors and their inverses as four prescribed blocks. Their resultant logarithms at any common half-angle in $(0,\pi/2)$ have exactly canceling square directions. The four-block holonomies approach the continuous square family, with the block angular budget converging to the specified value. Equality of their physical traversal clocks would require an additional constraint on the internal words.

[Native unit algebra and one rational extension](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

#### Equal-clock square controls on the actual normal connection {#ou-actual-equal-clock-square-controls}

The continuous square extremizers admit an actual path realization at the waist, with exactly the same ordered normal-edge clock and elapsed time as an identity control. Use the state-dependent bilateral normal-arc rotors in the actual body's inverse Gauss chart.

At base normal $i$, choose a positive parameter $x\le1/4$ and put $c=(1-x^2)/(1+x^2)$, $d=2x/(1+x^2)$. Use the two based triangles with normal vertices
$$
 (i,ci+d,ci+dj),\qquad (i,ci+d,ci+dk).
$$
All sides are minor normal arcs. The three adjacent dots are $c,c^2,c$, so every vertex is in the regular belt and every normalized positive chord has absolute scalar coordinate at most
$$
 \frac{d}{\sqrt{(1+c^2)/2}}\le\frac8{\sqrt{257}}<\frac1{\sqrt2}.
$$
Their inverse Gauss paths consequently exist along the whole triangle.

The signed loop products follow directly from the normal connection. For a leg from $N$ to $P$, the tangent spin factor in the gauge $X=NY$ is $(1+\bar P N)/\sqrt{2+2N\cdot P}$. Multiplying the three numerators in chronological order gives $8(1-x^2j)/(1+x^2)^2$ and $8(1-x^2k)/(1+x^2)^2$, respectively. Thus their unit lifts are
$$
 q_j=(1-x^2j)/\sqrt{1+x^4},\qquad
 q_k=(1-x^2k)/\sqrt{1+x^4}.
$$
The loop rotation angles both equal $2\arctan(x^2)$ and their axes are perpendicular. A rotation of the two angular coordinates about the waist base sends either triangle to the other, and to the variant with its angular vertex negated about the $i$ axis. These are isometries of the actual body. The signed lifts of the latter triangles are the corresponding inverses, as also follows from the three-factor formula.

For a block of two loops, choose either a triangle and its inverse variant, or the same oriented triangle twice. The neutral block has return one, while an active block has signed return $q_a^{\pm2}$ with $a=j,k$. Repeat each block $n$ times. Four active blocks in the order $j,k,-j,-k$ have strictly zero sum of their transported angle vectors relative to the four neutral blocks, and the total budget equals
$$
 \rho=16n\arctan(x^2).
$$
Their signed scalar is exactly $1-2\sin^4(\rho/8)$. All the blocks traverse the same three ordered overlap values $c,c^2,c$ twice per repetition. More strongly, each triangle variant is obtained by an isometry fixing the base and the meridian coordinate. With a common speed as a function of arclength, each corresponding leg has identical length, elapsed time, and partial overlap clock measured from its leg start. The active and neutral paths retain equality of these clocks at every block boundary and throughout the corresponding legs. The full log clock of the added eight-$n$-triangle sequence is
$$
 \mathcal C=-32n\log c=64n\operatorname{artanh}(\tan(\rho/(16n)))
           =4\rho+O_n(\rho^3).
$$
The total added elapsed time is also common at a fixed physical speed, and the proper times agree with a common speed conversion.

For $n=9$ the maximum allowed $x$ gives $144\arctan(1/16)>8$. Every budget through eight is therefore realized by some real $x$ and can be approached by rational $x$. At rational $x$ all normal coordinates and ambient plane-rotation matrices are rational. The doubled signed factor is exactly rational, since $q_a^2=(1-x^4-2x^2a)/(1+x^4)$. A rational square of this form approaches the first half-turn but cannot reach it exactly. Indeed its scalar would be zero only if the rational imaginary magnitude of its block factor had fourth power $1/2$.

At small budgets use $n=1$. Write $\lambda=1/\sqrt2$ and $\mu=(\sqrt2-1)/2$ for the inverse Gauss scales at the waist. In the common normal angle parameter $\alpha=2\arctan x$, each triangle has physical length
$$
 \alpha(\lambda+\mu+\sqrt{\lambda^2+\mu^2})+O(\alpha^2).
$$
This follows by linearizing the inverse Gauss map at the common base for its two orthogonal legs and the straight diagonal in the tangent chart. The eight loops therefore cost
$$
 4(\lambda+\mu+\sqrt{\lambda^2+\mu^2})\sqrt\rho+O(\rho)
$$
in added physical length. The optimal holonomy in this four-block realization has order $\rho^2$, while the elapsed path cost has order $\sqrt\rho$ at fixed speed.

For a closed-loop base off the waist, take the common meridian connector to its waist projection and its inverse after the control. Rotate the angular coordinates so that the projection is $i$. The connector transports every square factor by the same conjugation, preserving zero sum and the scalar extremum. In this choice the original anchor normal has the form $N_*=a+b i$, with $|a|<1/\sqrt2$ and $b=\sqrt{1-a^2}>1/\sqrt2$. Every angular isometry used for the triangles fixes this original anchor itself. Hence the overlap $N_*\cdot N(s)$ also agrees at every corresponding control-path instant, without a reference reset. These overlaps are positive along the connector and triangles. At the vertices their lower bound is $\min(b,bc-|a|d)>(c-d)/\sqrt2>0$, and the positive chord combinations preserve positivity. The common connector and the appended controls thus preserve the exact matched elapsed time and the anchored overlap profile between the two alternatives for the added control. They are added after closing the original routes. The signed rational construction uses state-dependent normal rotors and the corresponding block angular budget.

[Actual bilateral normal transport and equal-clock rational controls](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

For the same four-block double-loop architecture, one can minimize the leading added arclength by using the anisotropic waist curvature. Let $K_t=12+8\sqrt2$ be the curvature of the angular plane and $K_m=4+2\sqrt2$ that of a meridian-angular plane. We allow each active block to traverse its small based loop twice, with the neutral control using the opposite orientation on its second traversal. The four prescribed block angle vectors have equal magnitudes $\rho/4$ and follow the square order, so their two unsigned axes are orthonormal.

In physical normal coordinates, the signed tangent holonomy angle vector of a based loop of length $l$ is $\mathcal R A+O(l^3)$, where $A=\tfrac12\int x\times dx$ and $\mathcal R$ is the curvature map. At the waist the principal frame gives its positive eigenvalues $K_t,K_m,K_m$, with $K_t$ on the meridian axis. To see the uniform remainder, take a radial parallel frame. The connection one-form has its linear part given by one half of the curvature contraction with $x$ and has remainder bounded by $O(|x|^2)|dx|$. Along a based loop of length $l$, $|x|=O(l)$, so the integral remainder is $O(l^3)$ and higher ordered products cost $O(l^4)$. Choose the orientation identifying the leading curvature map with the stated positive diagonal values. A Euclidean loop in the chart has vector area bounded by its squared length divided by $4\pi$. This follows by projecting onto the plane normal to $A$ and applying the signed planar isoperimetric inequality, or by applying Wirtinger and Cauchy–Schwarz to the translated periodic projected coordinates. The chart length differs from physical length by $O(l^3)$.

A constituent loop of the block must have angle $\rho/8$ on the block axis $u$ for small $\rho$. If $l=O(\sqrt\rho)$, the expansion gives the lower bound
$$
 l\ge\sqrt{\pi\rho/2}\,|\mathcal R^{-1}u|^{1/2}+o(\sqrt\rho).
$$
Larger lengths cannot attain a lower leading cost. With the other square axis $v\perp u$, the eight-loop leading length is at least $4\sqrt{\pi\rho/2}(|\mathcal R^{-1}u|^{1/2}+|\mathcal R^{-1}v|^{1/2})$. Put $z=(u\cdot e)^2$ for the meridian unit axis $e$. Each summand is $[K_m^{-2}(1-z)+K_t^{-2}z]^{1/4}$, a decreasing concave function. The values of $z$ for $u,v$ have sum at most one. Their sum of costs is minimized at the two extreme projections $1,0$ by concavity. This gives the asymptotically sharp minimal length in this architecture,
$$
 4\sqrt{\pi/2}\,(K_t^{-1/2}+K_m^{-1/2})\sqrt\rho+o(\sqrt\rho).
$$

For attainment use small based circles in physical charts of the waist angular surface and a meridian-angular surface. These are totally geodesic surfaces, as follows by reflection or from the warped metric. The inverse Gauss map sends each to a portion of a great two-sphere, so holonomy is a rotation about the corresponding fixed based axis with angle equal to the normal spherical area. In each chart the discs of circles through the base and with radius $R$ and center $R$ along a fixed tangent ray are nested as $R$ increases. Their holonomy angle is $K\pi R^2+O(R^3)$ for the appropriate curvature $K$, strictly increasing for small positive $R$ by positive curvature. Vary the two radii to obtain exactly equal angles $\rho/8$. Reflection in an angular direction fixing the original meridian connector gives inverse variants with identical clock profiles within each pair. Traversing the two circles and their corresponding variants in square order yields the lower coefficient. The block lengths for the two axes need not coincide with each other. Both alternatives use the same order and the same duration of each corresponding block. If polygonal normal arcs are required, inscribe increasingly fine polygons in the two chart circles, adjust their radii to obtain the angles, and approximate their vertices with rational normal coordinates in their respective two-spheres. Ordered equality of the clocks between active and neutral variants is exact under reflection, and their attainable budgets and physical length coefficients converge to the continuous values.

#### A uniform obstruction for arbitrary short one-join and two-join geodesics {#ou-actual-geodesic-one-two-area-obstruction}

In a compact regular region of the actual arc body, consider a pair of sufficiently short induced-metric geodesic routes with the same start, endpoint and total physical length $L$. The first has two legs with one right join, and the second has three legs with two right joins. Suppose each of the three legs of the latter uses at least a fixed fraction $m>0$ of $L$. Close both routes by the same short geodesic from their endpoint to their start and register the tangent frames at that start. For their continuous-from-identity signed spin lifts, the relative signed angle $\Psi$ satisfies
$$
 \liminf_{L\to0}\frac{\Psi}{L^2}\ge\frac{(4+2\sqrt2)m^3}{12}.
$$
The assertion concerns arbitrary right-join directions, with or without additional equal clocks. It is a local statement on the regular body.

First take a Euclidean pair normalized to total leg length one. Write its consecutive displacements as $x,y$ and $u,v,w$ with $x\perp y$, $u\perp v$ and $v\perp w$. The common endpoint displacement is $d=x+y=u+v+w$. Put $A=|u|$, $B=|v|$, $C=|w|$, so $A+B+C=1$, $A,B,C\ge m$. The Euclidean vector areas after closing by the chord are
$$
 A_2=\tfrac12 x\times y,\qquad
 A_3=\tfrac12(u\times v+u\times w+v\times w).
$$
Here $A_2\cdot d=0$ while $2A_3\cdot d=\det(u,v,w)$. Also, writing $\gamma$ for the angle between $u$ and $w$, equality of lengths and endpoints gives
$$
 2|A_2|=|x||y|=B(A+C)+AC(1-\cos\gamma).
$$

The following estimates prove a quantitative separation of the areas, including independently rotated frames aligned with the chord. If $|\sin\gamma|\ge m/2$, the projection along $d$ gives a gap at least
$$
 |A_3\cdot d|/|d|
 =\frac{ABC|\sin\gamma|}{2|d|}
 \ge m^3/12.
$$
Use $|d|\le1$ and $ABC\ge m^2/3$. Otherwise assume $A\le C$ by interchanging the first and last triple legs in the scalar estimates. Replace $u$ by $u_0=\operatorname{sgn}(\cos\gamma)Aw/C$. Then $|u-u_0|\le\sqrt2 A|\sin\gamma|$, so the change in $A_3$ has norm at most $\sqrt2 A (B+C)|\sin\gamma|/2$.

For the parallel replacement the planar comparator has $2|A_3^0|=B|A-C|$ and $2|A_2^0|=B(A+C)$. The actual pair's area magnitude is at least that of this comparator. Its gap from the actual triple area magnitude is at least $BA-\sqrt2 A m/4\ge BA/2$. For the antiparallel replacement the corresponding magnitudes satisfy $2|A_3^0|=B(A+C)$ and $2|A_2^0|=B(A+C)+2AC$. The actual pair magnitude can decrease from this comparator by at most $AC(1+\cos\gamma)/2\le AC\sin^2\gamma/2$. Hence its gap is at least $AC(1-m^2/8-\sqrt2/4)\ge AC/2$, using $m\le1/3$. Thus in every case the two scalar invariants $(|A_i|,|A_i\cdot d|/|d|)$ differ by at least $m^3/12$ in the maximum norm. In particular $|A_3-A_2|\ge m^3/12$.

To transfer the argument to the actual body, use geodesic normal coordinates at the common start. For total length $L$ the routes and closing chord lie inside an $O(L)$ neighborhood. In these coordinates the metric equals its central value up to $O(L^2)$. Each short geodesic leg, parametrized on a unit interval, differs from its straight coordinate chord by $O(L^3)$ in position and velocity, by the geodesic equation with Christoffel symbols $O(L)$ and coordinate velocity $O(L)$. The normalized leg lists therefore have subsequential limits satisfying all the Euclidean constraints above, including the right joins and exact total lengths. The lower bound on the three lengths persists. The Euclidean pair cannot have zero endpoint displacement, since its two perpendicular leg lengths sum to one and hence $|d|\ge1/\sqrt2$.

Use the radial parallel frame at the common start. For each closed route its full rotation vector $\omega_i$ has the expansion $\mathcal R_p A_i^{(L)}+O(L^3)$, where $A_i^{(L)}$ is the actual coordinate polygon's vector area and $\mathcal R_p$ is the curvature map on oriented tangent bivectors identified with vectors. This follows by integrating the linear curvature term of the radial-gauge connection around the loop, with the integrated quadratic coordinate remainder $O(L^3)$. Replacing the geodesic coordinate paths by their chords changes the area by $O(L^4)$. The ordered products and relative logarithm add errors of order $O(L^4)$ since each closed rotation is $O(L^2)$. All estimates are uniform on compact regular charts. In the actual principal frame the curvature eigenvalues in magnitude are $K_t=(2+1/f)^2/2$ and $K_m=2+1/f$ twice. Their smallest magnitude is at least $4+2\sqrt2$ throughout the regular body, since $f\le(\sqrt2-1)/2$. Invertibility and the Euclidean limit bound now give the stated signed relative angle inequality. The relative quaternion chord is $2\sin(\Psi/4)$, so it has at least half that leading coefficient.

One can also compare two scalar readings after correcting the full based rotation vector by the local curvature. Use
$$
 \left(|\mathcal R_p^{-1}\omega_i|,       |\langle \mathcal R_p^{-1}\omega_i,\widehat d\rangle|\right),
$$
where $\widehat d$ is the unit direction of their common closing chord at the start, oriented toward the endpoint. The signs of $\omega_i$ are fixed by the small continuous lifts. These readings have an asymptotic maximum-norm separation at least $(m^3/12)L^2$. They are unchanged by independent proper frame changes if the curvature tensor and chord are registered in each frame. Thus curvature and the common endpoint direction give a separation beyond a scalar trace-only test. The result does not require an observed angular momentum profile or any particular choice of the two-join orthogonal directions.

[Actual body's sectional curvature](appendix-a-arc-body-transport.md#ou-body-radial-clock-curvature) · [Induced geodesic equal-clock constructions](appendix-a-induced-geodesic-orthogonal-clocks.md)

The same estimate applies when the lower length fraction depends on $L$. On a fixed compact regular patch one has
$$
 \Psi\ge(4+2\sqrt2)L^2\left(\frac{m(L)^3}{12}-C L\right)
$$
for a patch-dependent finite $C$, where $m(L)$ is the shortest actual triple leg divided by $L$. To obtain a uniform error, normalize the coordinate displacements by $L$. Each chord has length equal to its physical leg fraction times $1+O(L^2)$, and each right-join dot product is bounded by $O(L^2)$ times the product of the two chord lengths. The latter follows directly from the geodesic equation on each segment: its velocity differs from its constant coordinate chord velocity by $O(L l_j^2)$ in unit-interval parametrization, where $l_j$ is the segment's physical length. This relative bound remains uniform for a short leg.

Normalize the middle chord to its physical length fraction and project the first and last chords perpendicular to its axis before normalizing each to its own physical length fraction. These changes cost $O(L^2)$ times the respective fractions. The resulting triple has exactly perpendicular adjacent edges, sum of lengths one, and endpoint displacement $d'$ within $O(L^2)$ of the original normalized endpoint. Its area and the chord projection of that area change by $O(L^2)$. For the actual pair, the area magnitude is $(1-|d|^2)/4+O(L^2)$ since its normalized lengths sum to $1+O(L^2)$ and its dot product is $O(L^2)$. Thus it differs from the comparator $[B(A+C)+AC(1-\cos\gamma)]/2$ for the corrected triple by $O(L^2)$. Moreover its area is always perpendicular to the common endpoint. All these errors are uniform even as a leg fraction tends to zero, and the lower bound on $|d|$ stays positive. Applying the Euclidean estimate to these two scalar quantities yields the same $m(L)^3/12$ gap up to $O(L^2)$ on the normalized areas. The uniform radial-gauge rotation remainder gives the displayed inequality. In particular if $m(L)^3/L\to\infty$, the normalized leading separation persists while the shortest triple leg fraction tends to zero.

The optimal uniform Euclidean exponent in the shortest triple-leg fraction is $5/2$. In the normalized Euclidean problem above, the two area invariants always differ in maximum norm by at least $m^{5/2}/10$. To prove this stronger bound set $P=A+C$, $r=AC$, $q=\cos\gamma$, $D=r(1-q)$, $M=2|A_2|=BP+D$ and $Z=2A_3$. Orthogonality at the triple joins gives
$$
 |Z|^2=B^2(A^2+C^2-2rq)+D(2r-D),\qquad
 M^2-|Z|^2=2[B^2r(1+q)+D(BP-rq)].
$$
The magnitude of the longitudinal area component is $B\sqrt{D(2r-D)}/(2|d|)$.

If $q\le0$, the squared difference is at least $2rBP$ and $M\le BP+2r$. Since $M\ge|Z|$, the area magnitude gap is at least $rBP/[2(BP+2r)]\ge m^2/6$. Here both $r$ and $BP$ are at least $m^2$. If $q\ge0$ and $BP\ge r$, the squared difference is at least $2B^2r$ and $M\le2BP$. The area gap is at least $Br/(4P)\ge m^2/8$.

It remains to take $q\ge0$ and $BP<r$. Since $r\le P^2/4$, we have $B<1/5$ and $r\ge2m/5$. When $D\le B^2/2$, the squared difference is at least $B^2r$ and $M\le B$. The area magnitude gap is at least $Br/4\ge m^2/10$. For $D>B^2/2$, use the longitudinal component, with $D\le r$ and $|d|\le1$. It is at least $B^2\sqrt{r/2}/2\ge m^{5/2}/(2\sqrt5)$. These cases prove the strengthened bound.

For sharpness of its exponent, take $B=m$, $C=2m$, $A=1-3m$ and $D=4m^2$ as $m\downarrow0$. Choose the outer leg angle by $q=1-D/r$. The common endpoint length squared is $1-2m-6m^2$, and $M=m+3m^2<1/4$, so the two-leg lengths are the positive roots of $x^2-x+M=0$. Their orthogonal displacement vectors can realize the given endpoint and any area direction perpendicular to it. Align $A_2$ with the projection of $A_3$ to that plane. Exact substitution gives
$$
 M^2-|Z|^2=40m^4,\qquad
 |Z\cdot\widehat d|^2=\frac{16m^5(1-4m)}{1-2m-6m^2}.
$$
The transverse magnitude difference is $O(m^3)$, since $M\sim m$, and the longitudinal magnitude of $A_3$ is asymptotic to $2m^{5/2}$. Thus the vector area gap of these matched polygons is asymptotic to $2m^{5/2}$. The exponent is sharp for the Euclidean problem at fixed normalized length.

Applying the corrected-chord argument to this improved Euclidean bound gives the uniform actual-body estimate
$$
 \Psi\ge(4+2\sqrt2)L^2\left(\frac{m(L)^{5/2}}{10}-CL\right).
$$
In particular, the strict separation now holds for a collapsing triple-leg fraction whenever $m(L)^{5/2}/L\to\infty$. The Euclidean construction establishes the sharp order of the area separation. The following lift matches the curved endpoint and arclength constraints exactly.

The Euclidean sharp family also lifts to exact induced-geodesic routes on every regular chart, with a stronger joint limit. Fix a regular base $p$ and an oriented orthonormal frame $(e_1,e_2,e_3)$ there. Write $m=t^2$ and choose the positive sine of the outer-leg angle for $t>0$. The Euclidean triple is
$$
 u=Ae_1,\quad v=Be_2,\quad w=C(qe_1+\sqrt{1-q^2}e_3),
 \qquad (A,B,C)=(1-3t^2,t^2,2t^2),\quad q=1-4t^4/(AC).
$$
For smooth extension across $t=0$, use the signed sine $t\sqrt{(1-q^2)/t^2}$. Construct the pair by choosing the larger root $a$ and smaller root $b$ of $s^2-s+M=0$. If $Z_\perp=Z-(Z\cdot\widehat d)\widehat d$, put
$$
 X=\frac{a^2d+d\times(MZ_\perp/|Z_\perp|)}{|d|^2},\qquad Y=d-X.
$$
Then $|X|=a$, $|Y|=b$, $X\perp Y$, and $X\times Y=MZ_\perp/|Z_\perp|$. The unit directions $E=X/a$, $F=Y/b$ extend smoothly to $t=0$. Indeed $Z_\perp/t^2\to e_3$, $b/t^2\to1$, and the formula gives the expansions
$$
 a=1-t^2+O(t^4),\quad E=e_1+O(t^4),\quad F=e_2+4te_3+O(t^2).
$$
For the second expansion one uses $d=(1-t^2+O(t^4),t^2,4t^3+O(t^5))$, $Z=(4t^5+O(t^7),-4t^3+O(t^5),t^2+O(t^4))$, and $M/|Z_\perp|=1+O(t^4)$. In particular the third component of $E$ is $O(t^5)$, so dividing $Y$ by $b$ gives the displayed coefficient $4t$.

Construct the actual triple by following geodesic legs of physical lengths $LA,LB,LC$ in the indicated directions of the successively parallel-transported frame starting at $p$. This gives both right joins exactly. For the actual pair use physical lengths $L\alpha,L(1-\alpha)$, starting in directions $RE,RF$ of a frame successively parallel-transported from $p$, where $R$ is a two-parameter proper rotation near the identity. Its parameters $\theta=(\theta_2,\theta_3)$ are chosen so the first-order changes of $Re_1$ are $\theta_2e_2+\theta_3e_3$.

Divide each endpoint's normal-coordinate vector at $p$ by $L$. These normalized endpoint maps extend smoothly through $L=0$, where they are exactly the Euclidean endpoint maps, since geodesic flow and parallel transport are smooth including zero and signed leg lengths. The first derivative in $L$ at zero vanishes: the Christoffel symbols in normal coordinates are $O(L)$ along the rescaled routes and parallel frame components change by $O(L^2)$. At $L=t=0$, $\alpha=1$, $\theta=0$, the pair endpoint derivative in $(\alpha,\theta_2,\theta_3)$ has columns $e_1-e_2,e_2,e_3$. Thus the implicit function theorem matches the triple endpoint exactly with smooth $\alpha(L,t),\theta(L,t)$, having $\alpha(0,t)=a(t)$ and $\theta(0,t)=0$.

For a finer uniform estimate, write $p_L=\exp_p(Le_1)$ and let $J_L=(d\log_p)_{p_L}\circ P_{p\to p_L}$, with radial parallel transport $P$. It is smooth at $L=0$, there equal to the identity, and $J_Le_1=e_1$. For any small fixed $L$, expand the normalized endpoints in $t$ at the unperturbed pair parameters $(a(t),0)$ and at the prescribed triple. The triple first radial leg ends at $(1-3t^2)e_1$ in normalized coordinates. Its remaining legs, to order $t^3$, add
$$
 t^2J_Le_2+2t^2e_1+4t^3J_Le_3.
$$
The pair first radial leg ends at $(1-t^2)e_1+O(t^4)$, and its last leg adds $t^2J_Le_2+4t^3J_Le_3+O(t^4)$. These expansions follow by linearizing the short tail geodesic flows at $p_L$. Quadratic tail terms are $O(t^4)$ after normalization. Consequently the unperturbed normalized endpoint mismatch is $O(t^4)$ for every small $L$, vanishes at $L=0$, and has zero first $L$ derivative there. Smoothness gives the joint bound $O(L^2t^4)$ by Taylor's formula in each variable. The uniformly invertible pair derivative transfers this to the corrections $(\alpha-a,\theta)=O(L^2t^4)$. Hence the actual two leg lengths are strictly positive for all sufficiently small $L,t>0$, and both routes have exactly length $L$, exactly the same endpoint, and their prescribed numbers of right joins.

Close by the common radial geodesic. In the radial parallel frame, the connection one-form annihilates radial velocities exactly. The two first legs and closing chord therefore contribute no connection integral. For either route the short tails have length $O(Lt^2)$, so the full based rotation logarithm has size $O(L^2t^2)$. The terms up to degree three in $t$ can be computed by evaluating the connection at $p_L$ and applying it to the tail coordinate displacements. The error is $O(t^4)$ for each fixed $L$ because the tail position changes by $O(t^2)$, the tail velocity is $O(t^2)$, and ordered-product commutators are quadratic in the tail integrals. The displacement difference to this order is $2Lt^2e_1$, annihilated by the connection at the radial point. Thus the two signed rotation logarithms agree through degree three in $t$ for all small $L$. This argument includes the matched pair, since its parameter corrections are $O(L^2t^4)$.

Let $G(L,t)$ be the relative signed full rotation vector divided by $L^2$ in the common based frame. Smoothness of the small signed lifts and the radial connection shows that $G$ extends smoothly through $L=0$, with $G(0,t)=\mathcal R_p(A_3-A_2)$ for the Euclidean areas. The agreement of the logarithms through degree three implies the same agreement for their relative logarithm, so $G(L,t)$ is smoothly divisible by $t^4$. Taylor expansion in $L$ gives
$$
 G(L,t)=\mathcal R_p(A_3-A_2)+O(Lt^4).
$$
With the chosen orientation $(A_3-A_2)/t^5\to 2e_1$ by the earlier axial and transverse area formulas. Thus for any joint sequence $L\downarrow0$, $m=t^2\downarrow0$ with $L/\sqrt m\to0$, these exactly matched actual routes satisfy
$$
 \frac{\Psi}{L^2m^{5/2}}\longrightarrow 2|\mathcal R_pe_1|.
$$
This supplies a sharp-exponent family on the actual curved regular body. In particular the degenerating area obstruction describes physical geodesic paths with exactly matched lengths and endpoints, in addition to their Euclidean limits.

#### Exact signed equivalence at the collapsing scale away from the waist {#ou-actual-geodesic-one-two-offwaist-equivalence}

At any fixed regular point off the waist, there are arbitrarily short positive-length induced-geodesic routes with one and two right joins, common endpoints, the same physical length, and exactly the same signed spin transport. Their short triple legs collapse at a specific quadratic fraction of the total physical length. The variation of the curvature operator supplies the additional term needed at this scale.

Let $e_1,e_2$ be angular unit vectors in an oriented frame with $e_3=U=\partial_u$ the meridian unit vector at the chosen point. Write $\lambda=f'(u)/f(u)\ne0$, $\Delta=K_t-K_m>0$, and define the local curvature map in oriented vector coordinates by $\mathcal R=K_mI+\Delta U\otimes U$, with the common overall sign fixed by the preceding holonomy convention. We construct paths with shortest triple-leg fraction $m$ satisfying
$$
 \frac{m}{L^2}\longrightarrow\left(\frac{\Delta\lambda}{3K_m}\right)^2.
$$

Use $m=t^2$ and vary the preceding Euclidean paths as follows. Take lengths $(A,B,C)=(1-3t^2,t^2,2t^2)$, use $\sin\gamma=gt$, $\cos\gamma=\sqrt{1-g^2t^2}$ for the outer-leg angle, with $g$ near either $2$ or $-2$. Let $Z=2A_3$, $M=BP+AC(1-\cos\gamma)$, $d=u+v+w$, and let $a,b$ be the larger and smaller roots of $s^2-s+M=0$. Rotate the pair's oriented area away from the aligned choice through angle $\tau t^2$ about $\widehat d$ by the right-hand convention. Its area vector is half of the rotated vector $MZ_\perp/|Z_\perp|$. Use this rotated vector in the preceding formula for $X$. Its second displacement is $Y=d-X$. Smoothness through $t=0$ follows from $Z_\perp/t^2\to e_3$ and $b/t^2\to1$.

For these nearby parameters one still has
$$
 a=1-t^2+O(t^4),\qquad X/a=e_1+O(t^4),\qquad Y/b=e_2+2gt e_3+O(t^2).
$$
The same endpoint jet and implicit-function arguments construct exactly matched actual curved pairs for the prescribed actual triples, smoothly in $(L,t,g,\tau)$. Their matching corrections have size $O(L^2t^4)$. As before both rotation logarithms coincide through degree three in $t$ for every small $L$, because their short tails have the same displacement transverse to the radial direction to this order. This gives a smooth relative rotation vector corrected by the base curvature,
$$
 D(L,t,g,\tau)=\mathcal R_p^{-1}\frac{\omega_{\mathrm{rel}}(L,t,g,\tau)}{L^2},
$$
which is smoothly divisible by $t^4$. Here $\omega_{\mathrm{rel}}$ denotes the full rotation logarithm of the relative signed spin lift. At $L=0$, $D=A_3-A_2$ for the normalized Euclidean polygons.

The leading Euclidean terms are explicit. With the untwisted direction, $M=t^2+(g^2-1)t^4+O(t^6)$ and $|Z_\perp|=t^2+(2g^2-5)t^4+O(t^6)$. Twisting through $\tau t^2$ sends $e_3$ to $e_3-\tau t^2e_2+O(t^4)$ at leading order. The determinant identity gives the component of $A_3$ along $\widehat d$ as $gt^5+O(t^7)$, while $A_2$ is perpendicular to $d$. Since $\widehat d-e_1=O(t^2)$ and $A_3-A_2=O(t^4)$, we obtain
$$
\begin{aligned} (D(0,t,g,\tau))_2&=\tfrac12\tau t^4+O(t^5),\\ (D(0,t,g,\tau))_3&=\tfrac12(g^2-4)t^4+O(t^5),\\ (D(0,t,g,\tau))_1&=gt^5+O(t^6). \end{aligned}
$$

We next compute the $L$ derivative of the axial component of $D/t^4$ at $L=t=0$, $g=\pm2$, $\tau=0$. In normal coordinates with a radial frame, the cubic-in-$L$ curvature contribution to the rotation of a geodesic polygon is the integral of the linear spatial variation of curvature over its Euclidean polygonal fan. In the radial frame the connection has expansion $A_j(x)=\tfrac12 x^iR_{ij}(p)+\tfrac13 x^ix^k(\nabla_kR_{ij})(p)+O(|x|^3)$. On a triangle with vertices $0,P,Q$, the radial sides contribute zero. On the oriented side from $P$ to $Q$, the vector $x\times dx$ equals $(P\times Q)\,ds$ for the linear position parameter $s$. The constant term in curvature gives the vector area and the spatial derivative is evaluated at the triangle centroid. Commutator contributions to the holonomy begin at order $L^4$. Normal-coordinate geodesic and frame corrections to the polygon also begin at order $L^4$ in the rotation, as do the smooth curved endpoint matching corrections. The first moment of an oriented Euclidean triangle with vertices $0,P,Q$ and vector area $T$ is $(P+Q)\otimes T/3$.

For the triple let $P=u$, $Q=u+v$, $T_1=u\times v/2$, $T_2=(u+v)\times w/2$. The triple fan and the pair triangle use the common endpoint $d$. Their first-moment difference is
$$
 J_3-J_2=\frac13\big[(P+Q-X-d)\otimes T_1+(Q-X)\otimes T_2+(X+d)\otimes(A_3-A_2)\big].
$$
At $g=\pm2,\tau=0$, the vector area difference is $O(t^5)$. Moreover $P+Q-X-d=-4t^2e_1+O(t^3)$, $T_1=t^2e_3/2+O(t^4)$, $Q-X=O(t^2)$ and $T_2=O(t^3)$. Consequently
$$
 J_3-J_2=-\frac23t^4e_1\otimes e_3+O(t^5).
$$
In particular the desired derivative coefficient is
$$
 c_p=-\frac23\left\langle e_1,\mathcal R_p^{-1}(\nabla_{e_1}\mathcal R)_pe_3\right\rangle
     =-\frac{2\Delta\lambda}{3K_m}.
$$
The second equality follows from $\nabla_{e_1}U=\lambda e_1$ for an angular direction of the warped-product metric, with $K_m,K_t$ constant to first order in that direction. Thus the derivative of the principal direction contributes $(\nabla_{e_1}\mathcal R)e_3=\Delta\lambda e_1$, with the same overall convention sign as $\mathcal R$.

Set $L=ht$ and consider three functions
$$
 \mathcal F_2=\frac{D_2(ht,t,g,\tau)}{t^4},\qquad
 \mathcal F_3=\frac{D_3(ht,t,g,\tau)}{t^4},\qquad
 \mathcal F_1=\frac{D_1(ht,t,g,\tau)}{t^5}.
$$
All extend smoothly through $t=0$. For the last one, first divide $D_1$ by $t^4$ using the tail cancellation. Its value at $L=t=0$ is zero for every nearby $(g,\tau)$ by the Euclidean expansion, hence after $L=ht$ it has the additional factor $t$. At $t=0$ the first two displayed functions are $\tau/2$ and $(g^2-4)/2$. At $g=\pm2,\tau=0$, the last is $g+hc_p$. Choose $g_0\in\{2,-2\}$ with $g_0/c_p<0$ and set $h_0=-g_0/c_p>0$. At $(g_0,0,h_0)$ all three vanish. Their Jacobian in $(\tau,g,h)$ is lower triangular with diagonal entries $1/2,g_0,c_p$, all nonzero.

The implicit function theorem now gives smooth $\tau(t),g(t),h(t)$ solving the three exact equations for all sufficiently small $t>0$. The physical length is $L=h(t)t>0$, and the actual triple's three lengths are positive. The corrected pair's smaller fraction is $t^2+O(t^4)$, also strictly positive. They have common endpoints and exact right joins by their construction. All three components of the relative signed rotation vector vanish. Since the lifts used here are continuous from the identity inside a common spin chart, their signed spin transports are equal exactly. Finally $m/L^2=1/h(t)^2\to1/h_0^2=(\Delta\lambda/(3K_m))^2$ as claimed. The construction uses physical arclength and physical right angles on the regular induced metric.

The additive logarithmic normal-overlap clock distinguishes the two paths in this exact signed equivalence family. Let $C_i$ denote the sum of $-\log(N(x)\cdot N(y))$ over consecutive vertices of the respective open route, using the actual body's outward unit normal $N$. Then
$$
 C_3-C_2=-2|dN_p(e_1)|^2L^2m+O(L^3m+L^2m^2).
$$
For a single leg starting at $p$, put $B(\ell,e)=-\log(N(p)\cdot N(\exp_p(\ell e)))$. The unit-normal identity $1-N(p)\cdot N(q)=|N(q)-N(p)|^2/2$ gives $\partial_\ell B=\ell |dN_p(e)|^2+O(\ell^2)$ and $\partial_e B=O(\ell^2)$ in a smooth angular chart. The triple's first leg has length $(1-3m)L$ and the pair's first leg has length $(1-m+O(m^2))L$ and initial direction $e_1+O(m^2)$. Comparing the two lengths along the same direction by integrating $\partial_\ell B$ preserves the factor $m$ in the cubic remainder. The angular change costs $O(L^2m^2)$. All remaining legs have length $O(Lm)$, so their combined clock cost is $O(L^2m^2)$. These bounds give the formula and strict separation for sufficiently short members of the family, since $|dN_p(e_1)|^2=K_t(p)>0$ here. Any common closing leg contributes the same amount to both readings.

#### Waist reflection prevents cancellation in the angular mounting {#ou-actual-geodesic-one-two-waist-reflection}

At a waist base point, keep the angular directions $e_1,e_2$ and the meridional direction $e_3$ used in the collapsing family. In neighborhoods of $(g,\tau)=(2,0)$ and $(-2,0)$, the family has a uniform bound $\Psi\ge cL^2m^{5/2}$ for some $c>0$ and all sufficiently small $L,m>0$. In this mounting there is no restriction on the ratio of $L$ and $\sqrt m$.

The waist reflection is an isometry fixing the base point, and its tangent map is $S=\operatorname{diag}(1,1,-1)$. It maps the triple at $t$ to the triple at $-t$. Its action on oriented area and rotation vectors is $-S=\operatorname{diag}(-1,-1,1)$. In the Euclidean pair the area twist about the endpoint accordingly changes from $\tau t^2$ to $-\tau t^2$. The pair formula using cross products then maps both leg vectors by $S$. Choose the physical pair's two tilt coordinates using the exponential of the sum of the infinitesimal rotations in the planes $(e_1,e_2)$ and $(e_1,e_3)$. Under reflection the first parameter stays fixed and the second changes sign. Uniqueness in the physical endpoint implicit-function theorem therefore makes the exactly matched pair at $(-t,g,-\tau)$ the reflected pair at $(t,g,\tau)$. The waist curvature operator commutes with $-S$. For the smooth corrected vector $H=D/t^4$ this gives
$$
 H(L,-t,g,-\tau)=(-S)H(L,t,g,\tau).
$$

Solve the two transverse component equations $H_2=H_3=0$ near either choice $g_0=2,-2$, using the parameters $(\tau,g)$ and keeping $L,t$ free. At $L=t=0$ their Jacobian is diagonal with entries $1/2,g_0$. The local solutions $\tau_*(L,t),g_*(L,t)$ exist smoothly. By reflection and uniqueness, $\tau_*$ is odd in $t$ and $g_*$ is even. The axial component on this solution is odd in $t$, so it is $t$ times a smooth coefficient. At $L=t=0$ that coefficient is $g_0$ by the Euclidean axial expansion. Its magnitude therefore stays bounded below for independent small $L,t$.

For a uniform estimate near each branch let $w=(\tau,g)$, $w_*=(\tau_*,g_*)$ and $H_\perp=(H_2,H_3)$. On a small convex parameter ball the transverse derivative is uniformly within half the smallest singular value of its limiting matrix $\operatorname{diag}(1/2,g_0)$. Integrating on the segment from $w_*$ to $w$ gives $|w-w_*|\le C|H_\perp(L,t,w)|$. The axial component is uniformly Lipschitz in $w$. Thus
$$
 c_0|t|\le |H_1(L,t,w_*)|
 le |H_1(L,t,w)|+C'|H_\perp(L,t,w)|
$$
with $c_0>0$. Multiplication by $L^2t^4$ and the smallest singular value of the waist curvature map gives the stated signed angle bound. The reflection acts on this mounted family because $e_1,e_2$ are angular. Other initial directions at the waist still require a separate analysis.

#### The same signed-ordinate phase detects the remaining clock difference {#ou-actual-geodesic-one-two-rh-phase}

Use the exact off-waist family and set
$$
 \beta_p=\left(\frac{(K_t-K_m)f'}{3K_m f}\right)^2_p>0.
$$
The construction gives $m/L^2\to\beta_p$ and $C_2-C_3\sim 2K_t(p)\beta_p L^4$ for the accumulated normal-overlap leg clocks.

For the observer, use the book's critical-line phase preparation with the following exposure rule. Each leg multiplies an auxiliary phase by $\exp(i\kappa\gamma B)$, where $B$ is its negative log endpoint-normal overlap, $\kappa>0$ is the calibrated gain, and the same signed ordinate $\gamma$ is retained throughout both routes in each comparison. The two auxiliary phases are then $\exp(i\kappa\gamma C_2)$ and $\exp(i\kappa\gamma C_3)$. This rule resets the reference normal at each join when measuring the next leg's overlap and preserves the accumulated phase. [Additive logarithmic clock](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-rational-tangent) · [Critical-line phase readout on an actual leg](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-physical-leg-interior-clock)

At Poisson width $1/2$, put $Z=(2+\gamma_{\rm E}-\log(4\pi))/2$. With $\delta=\kappa(C_2-C_3)>0$, the mean real comparison of the phases is
$$
 F(\delta)=\mathbb E\cos(\delta\gamma).
$$
For $0<\delta<\log2$ the RH-normalized integrated explicit formula has no active Mangoldt ramp. The constant term and the summation of the trivial-zero terms give
$$
F(\delta)= \frac{e^{-\delta/2}}{2Z} \left[e^\delta(1+\gamma_{\rm E}-\delta)-\log(2\pi)+1+ \frac{e^\delta-1}{2}\log(1-e^{-\delta})- \frac{e^\delta+1}{2}\log(1+e^{-\delta})\right].
$$
The exact expansion is
$$
 F(\delta)=1+
 \frac{\delta}{4Z}\bigl(\log\delta+\gamma_{\rm E}+\log(2\pi)-1\bigr)
 +O(\delta^2).
$$
In particular the logarithmic term comes from
$\sinh(\delta/2)\log(1-e^{-\delta})=(\delta/2)\log\delta+O(\delta^2)$ after the common exponential factor. The other terms are smooth from the right and yield the displayed constant and linear term. [Integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)

Substituting the actual clock difference gives the quantitative phase comparison
$$
 1-\mathbb E\cos\!\bigl(\kappa\gamma(C_2-C_3)\bigr)
 \sim \frac{2\kappa K_t(p)\beta_p}{Z}\,L^4\log(1/L).
$$
It is strictly positive for sufficiently small $L$. The loop's relative geometric signed spin is the identity by construction. Thus the accumulated overlap exposure gives a prime-spectrum observable that distinguishes these two members of a single signed transport class, at common endpoints and physical length.

Writing $a=2\kappa K_t(p)\beta_p$, the smooth implicit-function construction gives $\delta=a L^4+O(L^5)$ in fixed length units. The same formula gives the second term
$$
 1-F(\delta)=\frac{a}{Z}L^4\log(1/L)
 +\frac{a}{4Z}\bigl(1-\gamma_{\rm E}-\log(2\pi a)\bigr)L^4
 +O(L^5\log(1/L)).
$$
At a fixed finite height $H$ with positive retained mass, writing $\mathbb E_H$ for the conditioned expectation, the comparison instead has the expansion
$$
 1-\mathbb E_H\cos(\delta\gamma)
 =\frac{a^2}{2}\mathbb E_H[\gamma^2]L^8+O_H(L^9).
$$
For a growing cutoff, the retained mass $q_H$ gives an absolute difference at most $2(1-q_H)$ between the full and conditioned deficits, since both average a variable in $[0,2]$. The resolvent bound $1-q_H=O(\log H/H)$ shows that $H L^4\to\infty$ recovers the full leading coefficient. The positive-delay interval here lies below the first prime-power atom.

More precisely, writing $H L^4\to h\in(0,\infty)$, the transition coefficient is
$$
 \frac{1-\mathbb E_H\cos(\delta\gamma)}{L^4\log(1/L)}
 \longrightarrow \frac{2a}{\pi Z}\int_0^{ah}\frac{1-\cos y}{y^2}\,dy.
$$
The Riemann–von Mangoldt count for positive ordinates, with multiplicity, and the Poisson weight give $\Pr(|\gamma|>T)\sim (\log T)/(2\pi Z T)$ by summation by parts. Indeed the two signs combine to the positive-ordinate weight $1/[Z(1/4+\gamma^2)]$. Thus the law of $\delta|\gamma|$ divided by $\delta\log(1/\delta)$ converges on compact subsets of $(0,\infty)$ to $dy/(2\pi Z y^2)$, as follows by subtracting the scaled tails at each pair of positive endpoints. The contribution from $y<\varepsilon$ is $O(\varepsilon)$ in this normalization, by $1-\cos y\le y^2/2$ and the truncated ordinate second-moment bound $O(T\log T)$. These are the same cutoff estimates as for a single-leg overlap phase. The moving upper endpoint tends to $ah$, where the limit measure has no atom, and $q_H\to1$. Substituting $\delta\sim aL^4$ gives the displayed factor. If $H\to\infty$ and $HL^4\to0$, the deficit instead is asymptotic to $a^2 L^8 H\log H/(4\pi Z)$ by the uniform small-phase Taylor expansion and the truncated second-moment asymptotic.

The same construction allows general departure frames at an off-waist base. Put $G=K_m(p)$, let $U$ be the meridian unit direction, and define $a_1=\langle e_1,U\rangle$, $a_3=\langle e_3,U\rangle$ for an arbitrary oriented orthonormal frame. The endpoint jets and the area moments are Euclidean frame statements and are unchanged. The curvature coefficient in the scaled axial equation is
$$
 c_p(e_1,e_3)=-\frac{(G-2)\lambda}{3}\,
 a_3\left(1-\left(1+\frac4G\right)a_1^2\right).
$$
In particular the same exact signed equivalence exists for every such frame with $a_3\ne0$ and $a_1^2\ne G/(G+4)$, and its collapsing length fraction satisfies $m/L^2\to c_p(e_1,e_3)^2/4$.

To compute the coefficient, write $T=K_t$, $\Delta=T-G$ and let primes differentiate along $U$. Since $\nabla_{e_1}U=\lambda(e_1-a_1U)$, the curvature derivative of $\mathcal R=GI+\Delta U\otimes U$ satisfies
$$
 (\nabla_{e_1}\mathcal R)e_3
 =G'a_1e_3+\Delta\lambda a_3e_1
   +(\Delta'-2\Delta\lambda)a_1a_3U.
$$
Pairing after multiplication by $\mathcal R^{-1}$ against $e_1$ gives
$$
 a_3\left[\frac{\Delta\lambda}{G}
  +a_1^2\left(\frac{T'}{T}-\frac{G'}G
                 -\Delta\lambda\left(\frac1G+\frac1T\right)\right)\right].
$$
Now $T=G^2/2$, $G'=-(G-2)\lambda$ and $\Delta=G(G-2)/2$. Substitution followed by multiplication by $-2/3$ from the same fan moment gives the stated coefficient. The diagonal entries of the scaled implicit-function Jacobian are $1/2$, $g_0$ and this coefficient, with $g_0=\pm2$ chosen as before. The logarithmic overlap clock difference has the same leading term $-2|dN_p(e_1)|^2L^2m$ for triple minus pair. In this frame $|dN_p(e_1)|^2=2a_1^2+T(1-a_1^2)$ from the principal curvatures.

#### Curvature readings from matched paths

The off-waist phase coefficient depends on the departure direction. Six matched-path comparisons recover that dependence and determine the local angular curvature.

<a id="mirror-arc-qomega-octarcon-six-curvature-directions"></a>

**Can equal-endpoint, equal-length paths with equal signed transport reveal local curvature?** `MODEL` In the [equal-transport construction](#ou-actual-geodesic-one-two-offwaist-equivalence), choose a regular point off the waist and mount a [short pair with one and two right joins and equal transport](https://github.com/the-omega-institute/trureturing-books/pull/7607) whose two routes share limiting unit departure direction $v$ as $L\to0$. Write $L$ for the total physical length and $m$ for the shortest leg's fraction of the three-leg route, and take $\beta_v=\lim m/L^2>0$. Express $L$, the radius $f$ and the curvatures numerically in the book's common fixed length units. The totals $C_2,C_3$ sum $-\log(N_{\rm start}\cdot N_{\rm end})$ over the two- and three-leg routes, resetting the reference normal at each join. The [spectral comparison](#ou-actual-geodesic-one-two-rh-phase) shares one signed ordinate draw through both complete routes. Each $\gamma$ counted with multiplicity has zero-centered, width-$1/2$ Poisson weight $1/[2Z(1/4+\gamma^2)]$ and the gain $\kappa>0$ is common to all mountings. Write $D_v$ for the limit of $1-\mathbb E\cos(\kappa\gamma(C_2-C_3))$ divided by $L^4\log(1/L)$. The constructed routes have accumulated clock difference $C_2-C_3\sim 2\beta_v |dN_p(v)|^2L^4$. The book's [integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula) gives the normalized reading

$$
Y(v)=\frac{Z D_v}{2\beta_v}=\kappa\bigl[T-(T-2)(v\cdot U)^2\bigr],\qquad Z=(2+\gamma_{\rm E}-\log(4\pi))/2 .
$$

Here $U$ is the unit meridian and $T=K_t$ is the angular sectional curvature. The book's length calibration gives $|dN_p(U)|^2=2$ and $T=(2+1/f)^2/2$.

`ARGUED` Write $G=K_m=2+1/f\ge4+2\sqrt2$, $\lambda=f'/f\ne0$, $a_1=e_1\cdot U$ and $a_3=e_3\cdot U$ for an oriented orthonormal departure frame with $e_1=v$. The [general-frame calculation](https://github.com/the-omega-institute/trureturing-books/blob/838f1747f96b3892990b1d1c8b71613d9aae4b31/books/omega-unification/en/appendix-g-closed-gate-errors.md#L694-L713) gives $\beta_v=c^2/4$ with $c=-(G-2)\lambda a_3[1-(1+4/G)a_1^2]/3$. To exhibit one simultaneous mounting at the chosen point, use orthonormal axes $v_1,v_2,v_3$ in which $U=(1,-1,0)/\sqrt2$. For the three axes followed by the sum bisectors in the order $12,13,23$, the squared projections are $1/2,1/2,0,0,1/4,1/4$. For each $v$ take $e_3$ along the projection of $U$ onto $v^\perp$. Then $a_3\ge1/\sqrt2$ and $1-(1+4/G)a_1^2\ge(G-4)/(2G)>0$. All six satisfy $\beta_v\ge(G-2)^2\lambda^2(G-4)^2/(288G^2)>0$ in this mounting. When $U$ is unknown, apply a single Haar-uniform rotation to six preset frames at the point. For each frame the bad directions in the rotated coordinates obey $a_3=0$ or $a_1^2=G/(G+4)$, a finite union of circles on the unit sphere of zero area. Almost surely all six frames therefore have positive $\beta_v$. Calibrate each by measuring its own limit $m/L^2$.

Set $M_{ii}=Y(v_i)$ and $M_{ij}=Y((v_i+v_j)/\sqrt2)-(M_{ii}+M_{jj})/2$. The smallest eigenvalue gives $2\kappa$ and its eigenline gives the meridian line. The repeated largest eigenvalue gives $\kappa T$, hence the local spherical fiber radius is $f=1/(\sqrt{2T}-2)$. If each normalized reading has error at most $\epsilon$, all three eigenvalues have errors at most $5\epsilon$ by the matrix row sum bound. Put $\eta=5\epsilon$ and $g=\kappa(T-2)$. For $\eta<\min(2\kappa,g/2)$, estimate the gain by half the lowest eigenvalue and $T$ by twice the highest-to-lowest eigenvalue ratio. Their absolute errors are bounded by $\eta/2$ and $(T+2)\eta/(2\kappa-\eta)$, respectively. The sine of the angle between the recovered and true meridian lines is at most $\eta/(g-\eta)$. If the raw errors satisfy $|\widehat D-D|\le d$ and $|\widehat\beta-\beta|\le b<\beta$, the normalized reading error is at most $Z(d+|D|b/\beta)/[2(\beta-b)]$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426414338)

Use the off-waist matched mountings with calibrated $\beta_v>0$ for the fourth-order clock differences below.

<a id="mirror-arc-qomega-spectrum-independent-curvature"></a>

**MODEL · Does a change of zero spectrum change the inferred curvature?** In the [six-direction experiment](#mirror-arc-qomega-octarcon-six-curvature-directions), use one fixed spectral law and gain across directions and the same signed ordinate in both equal-length routes. Write the measured deficit as $d_v(L)=\mathbb E[1-\cos(\kappa\gamma(C_2-C_3))]$ and put $Q(v)=|dN_p(v)|^2$. Fix a reference direction $w$. The book's full Poisson law at width $1/2$ gives a leading deficit $s\log(1/s)/(4Z)$ at small positive delay $s$. Any fixed height law with a finite, positive second moment gives the leading term $s^2\mathbb E[\gamma^2]/2$ by dominated convergence using $1-\cos y\le y^2/2$. Since the path delay scales as $L^4$, doubling the route length makes $d_w(2L)/d_w(L)$ tend to $16$ in the full Poisson experiment and $256$ in the finite-moment experiment.

For these two designs set $\alpha=\log(\lim d_w(2L)/d_w(L))/\log16$. The directional ratios are

$$
\frac{Q(v)}{Q(w)}=\frac{\beta_w}{\beta_v}
\left(\lim_{L\to0}\frac{d_v(L)}{d_w(L)}\right)^{1/\alpha}.
$$

Polarize the six ratios. The lowest eigenline still identifies the meridian and the ratio of the largest to the smallest eigenvalue still equals $K_t/2$. A finite spectrum can even consist of one unknown nonzero absolute height. When the ordinate scale is unknown, multiplying all heights by $c>0$ and dividing the gain by $c$ preserves every reading, leaving only their combined scale observable. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426460758)

The reconstruction bound below applies when the six projectors span the symmetric matrices. A singular design leaves some matrices indistinguishable.

<a id="mirror-arc-qomega-octarcon-six-rational-probes"></a>

**MODEL · How much can six rational directions amplify readout errors?** In the [six-direction curvature experiment](#mirror-arc-qomega-octarcon-six-curvature-directions), view each normalized reading as $\operatorname{tr}(P_iM)$ for an unknown symmetric matrix $M$, with $P_i=v_iv_i^\top/\|v_i\|^2$. Measure the six readout errors in Euclidean norm and the linear reconstruction error in Frobenius norm. The worst-case amplification is $1/\sqrt{\lambda_{\min}(G)}$ for the Gram matrix $G_{ij}=\operatorname{tr}(P_iP_j)=\kappa(v_i,v_j)$. Its optimum over real directions is $\sqrt5/2$.

The frame operator of the six measurements has trace six and Rayleigh quotient two along the unit trace direction $I/\sqrt3$. The remaining five traceless directions have mean quotient $4/5$. If the smallest eigenvalue reaches $4/5$, all five have that quotient and positivity forces the coupling to the trace direction to vanish. Every pair of distinct lines then has squared fidelity $1/5$. The six opposite-vertex axes of a regular icosahedron attain this value. For rationally represented directions the normalized Bargmann triple product of any three would be rational, yet its required square is $1/125$. Rational probes can approach the optimum using $(0,1,\pm q),(1,\pm q,0),(\pm q,0,1)$ as $q$ tends to the golden ratio. Already at $q=13/8$ the error amplification is $233/208$, within $0.2\%$ of the real optimum. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426498020)

<a id="mirror-arc-qomega-route-clock-refresh"></a>

**MODEL · When does an accidental refresh mask the path difference?** In the [spectral curvature experiment](#mirror-arc-qomega-spectrum-independent-curvature), use independent signed zero heights on the two routes with probability $q_L$ and one shared draw otherwise. Let $\phi(t)=\mathbb E\cos(t\gamma)$ under a symmetric height law. Write $x=\kappa C_2,\ y=\kappa C_3$. A single long leg on each route gives $x,y\sim bL^2$ with $b=\kappa |dN_p(v)|^2/2$, whereas their accumulated clock difference gives $\delta=x-y\sim aL^4$, $a=2\kappa\beta_v|dN_p(v)|^2>0$. `ARGUED` Conditioning on whether the draw is shared and using symmetry of the height law gives the mixed cosine deficit

$$
D(x,y)=(1-q_L)[1-\phi(\delta)]+q_L[1-\phi(x)\phi(y)] .
$$

For the centered full Poisson law at width $1/2$, the independent term divided by the shared term is asymptotic to $(b/a)L^{-2}$. Preserving the shared leading coefficient requires and suffices that $q_L=o(L^2)$. For a height law of finite positive second moment the ratio is asymptotic to $(2b^2/a^2)L^{-4}$, so the condition becomes $q_L=o(L^4)$.

Compare each route against itself using the same refresh probability. Subtracting the mean of the two self deficits from the cross deficit leaves exactly $(1-q_L)[1-\phi(\delta)]+q_L[\phi(x)-\phi(y)]^2/2$. The last term is $O(L^8\log^2(1/L))$ for the full spectrum by differentiating the local explicit formula, and $O(L^{12})$ for the finite-moment law by $|\phi'(t)|\le |t|\mathbb E[\gamma^2]$. For fixed $q<1$, the common retention factor $1-q$ cancels in the limiting directional ratios of the corrected population deficits as $L\to0$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426651946)

<a id="mirror-arc-qomega-clock-reference-centering"></a>

**MODEL · Where should the observer place a time reference to remove the [refresh background](#mirror-arc-qomega-route-clock-refresh)?** This phase control uses the refresh experiment above. Here $Z$ sums over positive ordinates, so the total weight of all signed ordinates is $2Z$. Allow each route to subtract the same calibrated delay $g$ using its own sampled ordinate. The original exposures are $x,y$ with $\delta=x-y>0$. Setting $g=y$ makes the second phase exactly zero, so the cross deficit is $1-\phi(\delta)$ for any coupling of the two heights. The control requires access to each route's ordinate during phase accumulation.

Move the reference to $g=y+t\delta$, $0\le t\le1$. Refresh independently with probability $q$ and otherwise share a signed height. For the book's zero-centered full Poisson law at width $1/2$, the increase over $1-\phi(\delta)$ is

$$
\frac{q\delta}{4Z}\,[-t\log t-(1-t)\log(1-t)]+o(\delta)
$$

with natural logarithms and $0\log0=0$. Applying the explicit formula to the two residual delays adds their leading logarithmic and linear terms according to the two lengths, leaving the displayed splitting correction. For $q>0$ the order-$\delta$ coefficient is largest at the midpoint, and the correction vanishes exactly at either end. For $q=0$ the correction vanishes throughout. For a fixed signed height law symmetric about zero with a finite positive second moment, the deficit divided by $1-\phi(\delta)$ tends instead to $1-2qt(1-t)$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426704044)

<a id="mirror-arc-qomega-coherent-clock-budget"></a>

**MODEL · How many traversals can coherent phase retention save?** For the [equal-transport spectral experiment](#mirror-arc-qomega-spectrum-independent-curvature), take a calibrated delay difference $\delta\sim aL^4>0$. Use an ideal dark port with zero click probability under its zero-delay control. A block of $k$ traversals accumulates phase about the same axis with the same signed height, then clicks with probability $p(k\delta)=\mathbb E[1-\cos(k\delta\gamma)]/2$. Different blocks draw their heights independently. Cost counts traversals.

For the centered full Poisson law at width $1/2$, the least cost to see a click with fixed probability at least $1-\eta$ is asymptotic to $8Z\log(1/\eta)/[\delta\log(1/\delta)]$. Independent single traversals attain it. At this total cost all block arguments $k\delta$ tend uniformly to zero. The negative log miss probability per block is at most $(1+o(1))k\delta\log(1/\delta)/(8Z)$, and summing gives the lower bound. With a fixed height law of finite positive second moment, independent single traversals cost $\Theta(\delta^{-2})$, while the optimal coherent cost is $\Theta(\delta^{-1})$. Indeed the total click probability is at most $\mathbb E[\gamma^2]\delta^2(\sum k)^2/4$. For the upper bound choose a fixed $s>0$ with $p(s)>0$, take the integer nearest $s/\delta$ as the block length, and use enough independent blocks to attain the specified power. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426563911)

<a id="mirror-arc-qomega-waist-common-scale"></a>

**MODEL · Can one clock scale cover both the waist and points away from it?** In the [off-waist construction](#ou-actual-geodesic-one-two-offwaist-equivalence) the shortest leg fraction $m$ of the three-leg route scales as $L^2$. In the [oblique-waist construction](#ou-actual-geodesic-one-two-waist-oblique) it scales as $L^4$. Both give one- and two-join routes with matched endpoints, total length and signed spin transport. In the book's fixed length units measure $s=L^2m$ directly. Both constructed families satisfy $C_2-C_3=2Q(v)s+O(s(L+m))$ with $Q(v)=|dN_p(v)|^2$. Use one signed ordinate through both routes and write $D$ for their cosine deficit. The zero-centered full Poisson law at width $1/2$ gives

$$
\lim_{L\to0}\frac{2ZD}{s\log(1/s)}=\kappa Q(v),\qquad Z=(2+\gamma_{\rm E}-\log(4\pi))/2 .
$$

For a fixed symmetric law with finite positive second moment $M_2$, the ratio $\sqrt{2D/M_2}/(2s)$ has the same limit. This compares the local change in the normal across admissible frames without first fitting the short-leg power.

In the [accidental redraw experiment](#mirror-arc-qomega-route-clock-refresh), write $m\sim\beta L^k$ with $k=2$ off the waist and $k=4$ at the oblique waist. Each raw route delay is asymptotic to $\kappa Q(v)L^2/2$. The independent-to-shared deficit ratio is asymptotic to $1/[(k+2)m]$ for the full law and $1/(8m^2)$ under finite second moment. Preserving the shared leading coefficient therefore requires redraw probability $o(m)$ and $o(m^2)$, respectively. At the oblique waist these become $o(L^4)$ and $o(L^8)$ in terms of total length. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426928793)

<a id="mirror-arc-qomega-refresh-count-test"></a>

The [self comparisons on the two routes](#mirror-arc-qomega-route-clock-refresh) remove a common background from the mean. How many independently prepared binary port readings resolve the resulting difference? Fix a refresh probability $0<q<1$. Both exposures are asymptotic to $bL^2$ and their difference to $aL^4$, with $a,b>0$. Use half the independent trials for cross comparisons. For each remaining trial choose one of the two self comparisons with equal probability. Let $p$ be the average of the two self click rates and $D$ the cross rate minus $p$.

`ARGUED` Equal exposures give a common click rate $p$ in all three settings. Given $S$ total clicks, the cross count has the hypergeometric law for selecting $N/2$ out of $N$ positions with $S$ marked. Its upper tail controls the false-positive rate at every even sample size without knowing $p$. The variance of the cross-minus-pooled-self estimator under equal exposures is $4p(1-p)/N$. At fixed significance and target power above significance, the required sample size for randomized self pooling with discarded route labels has order $p/D^2$. If $ND^2/p\to0$, the relative entropy from a common-background null with click rate $p+D/2$ tends to zero. If this ratio tends to infinity the test is consistent.

The total is $\Theta(L^{-6}/\log(1/L))$ for the full Poisson spectrum and $\Theta(L^{-12})$ for a symmetric spectrum of finite positive second moment. Keeping the self-route labels in the finite-moment case gives self rates differing by $q\mathbb E[\gamma^2]abL^6(1+o(1))$. For testing equality of the two exposures, $\Theta(L^{-8})$ trials then suffice and this order is sharp. A genuinely dark direct control under the null or a simulation that reuses one random threshold across the three settings has a different joint law. The count bounds above use independent preparations. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426690628)

#### Exact signed equivalence at the waist with an oblique departure {#ou-actual-geodesic-one-two-waist-oblique}

At the waist, choose an oriented starting frame with meridional components $a_1=\langle e_1,U\rangle$ and $a_3=\langle e_3,U\rangle$ satisfying
$$
 a_1 a_3\left(1-(1+4/G)a_1^2\right)\ne0,\qquad G=K_m(p).
$$
There are arbitrarily short one-join and two-join induced-geodesic routes with positive legs, common endpoints, equal physical length and exactly the same signed spin transport. For this construction the shortest triple fraction satisfies $m/L^4\to h_0^2>0$.

Use the same family and notation $t=\sqrt m$, $g,\tau$ and curvature-corrected $H=D/t^4$ from the ordinary endpoint construction. We compute $H(L,0,g,\tau)$ for every small fixed $L>0$. Extend the first legs of the pair and triple separately to length $L$. Let $p_L=\exp_p(Le_1)$ be the triple extension endpoint and $p'_L$ the pair extension endpoint. Use the parallel frame of the triple radial geodesic $p_s=\exp_p(se_1)$ and write its curvature operator as $\mathcal R_s$ in that frame. Let $J(s)$ be the normal Jacobi matrix with $J(0)=0$, $J'(0)=I$. The pair's first unit direction has expansion $e_1+t^4v+O(t^5)$ after the exact endpoint matching, for a transverse vector $v$. Its first length fraction is $a(t)+\sigma t^4+O(t^5)$, where $a(t)$ is the Euclidean pair fraction before matching. The nearby $\mathcal R_s$, $v$ and $\sigma$ have their smooth parameter dependence understood.

The Euclidean pair direction expands as $e_1+t^4z+O(t^5)$ with $z=g^2e_2-\tau e_3$. This follows by expanding the pair formula for $X/a$ with the twisted transverse area. In normal coordinates based at $p_L$, the actual pair-minus-triple endpoint difference at order $t^4$ is
$$
 J(L)v-Lz+L\sigma(e_1-e_2).
$$
Indeed the tails have size $O(t^2)$ at fixed $L$. The geodesic flow differs from the Euclidean tail displacements by $O(t^6)$ in these coordinates, since the Christoffel symbols are $O(t^2)$ and the segment displacements are $O(t^2)$. The frame parallel along a first radial extension is the registered frame at its unshifted point. The difference arising from the tilt of that extension is $O(t^4)$, and parallel motion on the short tails changes frame components by $O(t^4)$. Both frame changes affect the tail displacements by $O(t^6)$. The first-leg length correction changes the radial and second-leg displacements by $\sigma L(e_1-e_2)t^4$. At order $t^4$ the radial Jacobi displacement of the first-leg direction is $J(L)v\,t^4$, in place of the Euclidean $Lz\,t^4$. This proves the endpoint formula. Matching the $e_1$ component gives $\sigma=0$, and then $J(L)v=Lz$.

For the relative signed holonomy, traverse the triple and the reversed pair. Split this loop into the narrow strip along the extended first legs and the polygon in the short tail neighborhood, using the connecting short chord from $p_L$ to $p'_L$. The strip is traversed as $p\to p_L\to p'_L\to p$. The curvature variation formula for parallel transport gives its $t^4$ rotation coefficient as
$$
 \int_0^L \mathcal R_s\left(e_1\times J(s)J(L)^{-1}Lz\right)\,ds.
$$
The variation field is $J(s)v$ in the radial parallel frame, and the strip orientation is the one for which its Euclidean signed area has positive coefficient of $e_1\times z$. The short tail polygon, closed using the same chord in the opposite direction, has leading vertices $0,-3e_1,-3e_1+e_2,-e_1+e_2,-e_1,0$ in units $Lt^2$ in the $p_L$ normal coordinates. Its vector area there is $-2e_3$. Its $t^4$ rotation contribution, brought back along the radial frame, is therefore $-2L^2\mathcal R_Le_3$. Both loops have holonomy logarithms of order $t^4$ at fixed $L$, so their product contributes the sum at this order. Consequently
$$
 H(L,0,g,\tau)=\mathcal R_p^{-1}\left[
  L^{-2}\int_0^L \mathcal R_s\left(e_1\times J(s)J(L)^{-1}Lz\right)\,ds
  -2\mathcal R_Le_3\right].
$$

At the waist the geodesic symmetry is an isometry. It is the product of the meridian reflection and the rotation of the angular sphere through $\pi$ about the angular base point. It acts on $T_pM$ by $-I$. In particular $\nabla\mathcal R=0$ there and $\mathcal R_s$ is even. Let $\mathcal R_2=(\nabla_{e_1}^2\mathcal R)_p$ and let $\mathcal B$ be the Jacobi operator at $p$ along $e_1$. Then $\mathcal R_s=\mathcal R_p+s^2\mathcal R_2/2+O(s^4)$ and $J(s)=s(I-s^2\mathcal B/6+O(s^4))$. At $g=\pm2,\tau=0$, use $z=4e_2$ and expand the strip, after division by $L^2$, as
$$
 2\mathcal R_pe_3+L^2\left(\tfrac12\mathcal R_2e_3+
                    \tfrac1{24}\mathcal R_p(e_1\times\mathcal B z)\right)+O(L^4).
$$
The local polygon term is $-2\mathcal R_pe_3-L^2\mathcal R_2e_3+O(L^4)$. After applying $\mathcal R_p^{-1}$ the Jacobi correction is transverse. The axial $L^2$ coefficient is thus
$$
 b_0=-\tfrac12\langle e_1,\mathcal R_p^{-1}\mathcal R_2e_3\rangle
 =-\frac{(G-2)(U\lambda)}4\,
         a_1a_3\left(1-(1+4/G)a_1^2\right).
$$
For the second identity differentiate the first curvature derivative in the tilted frame along the radial geodesic, taking $e_1,e_3$ parallel. At the waist $\lambda=f'/f=0$, and its derivative along the radial geodesic is $a_1 U\lambda$. The derivative of the inverse curvature map contributes zero because $\nabla\mathcal R=0$. At the waist $U\lambda=f''/f=-G$, so the displayed condition gives $b_0\ne0$.

Set $t=h L^2$ with $h$ to be determined. Keep the transverse equations $H_2=H_3=0$, and divide the axial equation by $L^2$. The divided equation extends smoothly: for all nearby $g,\tau$, the formula for $H(L,0,g,\tau)$ has axial component zero at $L=0$ and zero first $L$ derivative because $\nabla\mathcal R=0$. The difference $H_1(L,t,g,\tau)-H_1(L,0,g,\tau)$ is smoothly divisible by $t$. At $L=0$, the transverse equations are $\tau/2$ and $(g^2-4)/2$. At $g=\pm2,\tau=0$ the divided axial equation is $b_0+hg$. Choose $g_0$ with sign opposite to $b_0$, so $h_0=-b_0/g_0>0$. The Jacobian in $(\tau,g,h)$ is triangular with diagonal $1/2,g_0,g_0$. The smooth solution for positive small $L$ gives $m=t^2=h(L)^2 L^4$ and makes the full relative rotation vector zero. Each leg is positive and both endpoints and lengths match by the same initial construction.

For example $a_1=a_3=1/\sqrt2$ gives $b_0=(2+\sqrt2)/4$ and $h_0=(2+\sqrt2)/8$. The overlap clock estimate gives $C_2-C_3\sim 2|dN_p(e_1)|^2h_0^2L^6$. Under the same registered common-ordinate exposure, the full-law cosine deficit is asymptotic to
$$
 \frac{3\kappa |dN_p(e_1)|^2 h_0^2}{Z}\,L^6\log(1/L).
$$

<a id="mirror-arc-qomega-natural-clock-aperture"></a>

**How much common gain resolves pairings on the actual short routes?** `MODEL` Use the [common clock calibration](#mirror-arc-qomega-waist-common-scale) for the off-waist and oblique-waist route pairs. Let $L$ be their common physical length, take a fixed gain unit $\kappa>0$, and put $x=\kappa C_2$, $y=\kappa C_3$, $\delta=x-y>0$. At every setting $|t|\le H$, observe the complex population mean $\mathbb E e^{it(xX-yY)}$ under the same joint law on the first eight conjugate pairs of zeta ordinates.

`ARGUED` For $0<\delta/x\le0.00034$, the least spacing of all $256$ carriers is $d\delta$, where $d=2.4083542687675\ldots$ is the least gap of the $16$ signed ordinates. Within an equal-$X-Y$ class the frequency difference is $\delta(Y-Y')$, and the diagonal class realizes the bound. `CERT` Arb enclosures give the least gap $d_0>0.05945$ between distinct $X-Y$ levels, $g_{\max}<43.328$ and $d<2.409$. Across classes the gap exceeds $d\delta+0.029x$, since $d_0-(2g_{\max}+d)\,0.00034>0.029$.

`ARGUED` Averaging against each conjugated carrier on $[-H,H]$ gives a matrix with unit diagonal. Sorting the carriers bounds any off-diagonal absolute row sum by $2\sum_{j=1}^{255}1/(jHd\delta)<1/2$ for $H\ge10.2/\delta$. Uniform complex mean error at most $\eta$ gives fitted mass error at most $2\eta$ in every cell. Two distinct fixed laws with the same marginals and the same synchronous readings have detuned readings at most $O(H\delta)$ apart. Thus uniformly bounded error amplification requires $H=\Omega(1/\delta)$. Together these bounds give a required gain range of order $L^{-4}$ off the waist and $L^{-6}$ for the oblique-waist construction. [Synchronous pair of laws](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7427252343) · [Derivation and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7427387705)

#### Separation near a collapsed middle leg with the same leg order {#ou-actual-geodesic-one-two-middle-collapse}

Fix an oriented frame and an initial fraction $A\in(0,1)$ bounded away from $0,1,1/2$. In the normalized Euclidean triple put $u=Ae_1$, $v=Be_2$, and $w=C(qe_1+\sqrt{1-q^2}e_3)$ with $C=1-A-B$. Take $B,q$ near zero, allowing signed $B$ in the smooth extension. The ordered collapsed configuration at $B=q=0$ is $Ae_1,(1-A)e_3$. Consider actual path pairs near that same configuration, with the first and second legs of the pair in that order. For all sufficiently small $L$ and positive sufficiently small $B$, the two-join and one-join paths with equal endpoints and physical lengths in this neighborhood have relative signed rotation angle at least $cL^2 B$, with $c>0$.

To parametrize the candidate pairs, as above set $M=(1-|d|^2)/2$, $Z=2A_3$, $Z_\perp=Z-(Z\cdot\widehat d)\widehat d$. Use the root of $s(1-s)=M$ that equals $A$ at $B=q=0$, and rotate the aligned pair area about $\widehat d$ by angle $\tau$. The pair direction formula is smooth since $A\ne1/2$ and $Z_\perp\ne0$ at the limiting configuration. Transport the geodesic frame and solve the endpoint equations for the pair fraction and two frame tilts. The Euclidean derivative is invertible: the length-fraction derivative is $e_1-e_3$, whose projection on $Ae_1+(1-A)e_3$ is $2A-1$, and the tilt derivatives span the plane perpendicular to the endpoint direction. Together with the remaining twist parameter this chart includes all nearby ordered pairs. The actual signed rotation difference divided by $L^2$ and corrected by the base curvature is then smooth in $(L,B,q,\tau)$.

Use its two transverse components perpendicular to the *fixed* limiting chord $d_*=Ae_1+(1-A)e_3$. Their Jacobian in $(q,\tau)$ at $L=B=q=\tau=0$ is invertible. At $B=0$, the comparator gap is $\tfrac12 AC(\sqrt{1-q^2}-(1-q))$ in the aligned positive area direction, giving derivative $AC/2$. Twisting the nonzero pair area gives an independent transverse direction. Thus the transverse equations have a unique smooth solution $(q_*(L,B),\tau_*(L,B))$. At $B=0$ the original triple and pair with $q=\tau=0$ are the identical ordered actual path, with the zero middle motion removed, so $q_*(L,0)=\tau_*(L,0)=0$ and its rotation difference also vanishes.

The remaining axial component on this solution is divisible by $B$. Its coefficient at $L=B=0$ is $A(1-A)/(2|d_*|)$, from the exact Euclidean determinant formula. In fact $A_2\cdot d=0$ and $A_3\cdot d=ABC\sqrt{1-q^2}/2$. Replacing $\widehat d$ by $\widehat d_*$ costs $O(B^2)$ along the transverse solution at $L=0$, since both the rotation difference and the change of the direction are $O(B)$ there. The coefficient stays strictly positive by continuity. A uniform inverse bound for the two transverse components and a Lipschitz bound for the axial component in $(q,\tau)$ imply that the norm of the full corrected vector is at least a positive constant times $B$ throughout a smaller fixed neighborhood, as in the waist reflection argument. Invertibility of the curvature map gives the claimed signed angle. The opposite leg ordering and the balanced split $A=1/2$ require separate arguments.

#### Exact equivalence including the additive overlap clock {#ou-actual-geodesic-one-two-all-clock-equivalence}

At every fixed regular base $p$ off the waist there are arbitrarily short induced-geodesic route pairs with one and two right joins, each leg positive. The routes have common endpoints, equal physical total length, equal signed spin transport and equal accumulated negative-log endpoint-normal overlap. In this construction the minimum triple fraction is asymptotic to a positive constant times $L$.

Use normalized Euclidean data $u=Ae_1$, $v=Be_2$, $w=C(qe_1+\sqrt{1-q^2}e_3)$, $C=1-A-B$, with $A\in(0,1)$ fixed and $A\ne1/2$. The parameters $B,q$ are near zero. At $B=q=0$ write $C_*=1-A$, $d_*=Ae_1+C_*e_3$, $D=|d_*|$, $h=d_*/D$, $k=(C_*e_1-Ae_3)/D$ and $n=e_1\times e_3=-e_2$. At collapse the triple has first displacement $u_*=Ae_1$. Choose the Euclidean pair with the same oriented area and the *other* length root, so its first displacement is
$$
 X_*=\frac{C_*^2}{D}h+z,\qquad
 u_*=\frac{A^2}{D}h+z,\qquad z=\frac{AC_*}{D}k.
$$
Both polygons have oriented area $T_0=(AC_*/2)n$, and their joining points differ since $A\ne C_*$. For nearby $B,q$, rotate the aligned pair area through angle $\tau$ about its current Euclidean chord and choose its first length by the smooth root equaling $C_*$ at the center.

Develop both paths along successively parallel-transported frames in the induced metric. The actual pair uses its first length fraction and two additional frame tilts to match the actual triple endpoint, as before. Here the two tilt generators are chosen so their action on $d_*$ spans $h^\perp$. The fraction derivative has nonzero chord component since $C_*\ne A$, and the tilt derivatives span the perpendicular plane, giving an invertible endpoint derivative at $L=0$. The scaled endpoint maps extend smoothly through $L=0$, and their geometric corrections start at order $L^2$ in normal coordinates. Thus the pair fraction and tilts change from their Euclidean values by $O(L^2)$. Both paths have length $L$ and exact right joins. We initially extend smoothly through signed $B=0$ to solve the equations and establish positivity afterward.

Let $D_{\rm spin}$ denote the relative full rotation vector divided by $L^2$ and corrected by the inverse base curvature operator, with sign triple minus pair. Let $D_{\rm clock}=(C_3-C_2)/L^2$ use the actual additive normal-overlap clock. These functions are smooth through $L=0$. For the clock this follows from the unit-normal identity and the quadratic vanishing of each leg cost. Vary a mounting parameter $\theta$ that rotates $h,k$ in their plane and fixes $n$. Choose their initial physical mounting so the meridian unit vector $U$ satisfies
$$
 \langle U,h\rangle=0,\qquad \langle U,k\rangle\ne0,\qquad
 \langle U,n\rangle\ne0 .
$$
The derivative of $\langle U,h\rangle$ with respect to $\theta$ at zero is $\langle U,k\rangle$. Resolve $D_{\rm spin}$ into two components transverse to the mounted $h$ and one along it. The transverse derivative in $(q,\tau)$ is invertible at $L=B=q=\tau=\theta=0$. At $B=0$ the triple area magnitude minus the aligned pair magnitude is $AC_*(\sqrt{1-q^2}-1+q)/2$ and hence has nonzero $q$ derivative, while the twist rotates the nonzero area into the independent transverse direction. The axial component has $B$ derivative $AC_* /(2D)>0$ from the Euclidean determinant. Its derivatives in $q,\tau,\theta$ vanish there: at $B=0$ the determinant vanishes and both Euclidean areas are perpendicular to the common chord, with zero area difference at the centered parameters.

Let $S=(dN_p)^{\mathsf T} dN_p=K_t I+(2-K_t)U\otimes U$ be the normal metric on displacement vectors. At $L=B=q=\tau=0$ use $\tfrac12\langle Sx,x\rangle$ for the scaled log-overlap of each Euclidean leg $x$. In the chord decomposition the two paths interchange the chord components of their first and second legs and keep the perpendicular offsets $+z,-z$. Their resulting clock difference is
$$
 D_{\rm clock}=\frac{2(A^2-C_*^2)}{D}\langle S h,z\rangle
 =\frac{2(2-K_t)AC_*(A^2-C_*^2)}{D^2}
    \langle U,h\rangle\langle U,k\rangle.
$$
It vanishes at the chosen mounting and its $\theta$ derivative is nonzero. At the center the transverse spin derivatives in $\theta$ vanish because the Euclidean areas coincide identically for every mounting. In the variable order $(B,q,\tau,\theta)$, use the axial equation, the two transverse equations and the clock equation in that order. The Jacobian is block lower triangular with diagonal blocks $AC_* /(2D)$, the invertible two-dimensional transverse derivative, and the nonzero clock derivative. The implicit function theorem makes all four conditions hold exactly as smooth functions of $L$.

It remains to determine the sign of the actual middle-leg fraction. At the centered planar configuration the first-moment difference between the two Euclidean triangles is $(u_*-X_*)\otimes T_0/3$. The cubic connection term used earlier therefore gives
$$
\partial_L (h\cdot D_{\rm spin}) =\frac{(A-C_*)AC_*}{6D} \langle h,\mathcal R_p^{-1}(\nabla_h\mathcal R)_p n\rangle =\frac{(A-C_*)AC_*}{6D}\frac{\Delta\lambda}{G}\langle U,n\rangle,
$$
where $G=K_m$, $\Delta=K_t-K_m$ and $\lambda=f'/f$. The second equality uses $h\perp U$ and $\nabla_h U=\lambda h$. Since the other variable derivatives of this axial row vanish, the exact solution satisfies
$$
 \frac{B(L)}{L}\longrightarrow
 -\frac{(A-C_*)\Delta\lambda}{3G}\langle U,n\rangle .
$$
Choose the sign of $\langle U,n\rangle$ opposite that of $(A-C_*)\lambda$. This makes the limit positive. The outer triple and both pair fractions have positive limits. For every sufficiently small positive $L$, all lengths are therefore positive and the four equality conditions hold. The paths are distinct because their first joining vertices differ at leading order. Near-identity registration ensures equality of the signed lifts.

Under the common-ordinate phase rule, the matched clocks give pointwise equality of the total auxiliary phases for every signed ordinate $\gamma$ and every common gain. This identifies an exact equivalence for the combined endpoint, physical length, signed transport and accumulated overlap observables. Its proof is geometric. The RH-based ordinate law can be applied afterward to either member of this class and gives the same terminal phase law. The earlier off-waist family with $m$ of order $L^2$ has unequal clocks and is separated by that same phase observation.

For example take $A=2/3$, $\langle U,k\rangle=1/\sqrt2$ and $\langle U,n\rangle=-\operatorname{sgn}(\lambda)/\sqrt2$. Then $B(L)/L\to\Delta|\lambda|/(9\sqrt2G)$.

The terminal tuple does not determine the set of right continuations. In the common endpoint frame the incoming unit tangents of the triple and pair tend respectively to $(C_*h-Ak)/D$ and $(Ah-C_*k)/D$. Their mutual angle has limiting cosine $2AC_*/D^2$ and sine $|A^2-C_*^2|/D^2>0$. Project the actual pair tangent onto the plane orthogonal to the actual triple tangent and normalize. A short geodesic in that direction gives an exact right continuation for the triple, while the absolute continuation cosine for the pair tends to $|A^2-C_*^2|/D^2$, equal to $3/5$ for $A=2/3$. For any two positive incoming legs at the same point, all right-continuation predicates coincide precisely when their incoming tangent lines coincide, because those predicates are membership in the great circle perpendicular to the line.

The continuous reset clock determines the number of joins on sufficiently short positive-leg routes in a compact regular patch. At a physical arclength $s$ within a leg that started at $s_j$, its contribution to the accumulated clock is
$$
 -\log\langle N(x(s_j)),N(x(s))\rangle.
$$
Previous legs contribute constants. The derivative of the partial cost with respect to its own arclength $\ell$ is $\ell|dN(e)|^2+O(\ell^2)$, uniformly on the patch and for all initial directions $e$. The shape operator has a positive lower singular value there. Hence at each join the left derivative is strictly positive and the right derivative is zero, whereas the clock is smooth inside a leg. The number of interior derivative jumps is exactly the number of joins. The result also holds for elapsed time at a common constant positive speed. For the full RH phase readout against the zero-exposure reference, $F(\kappa C(s))$ determines $C(s)$ on these short paths. Indeed $F$ is strictly decreasing on a small positive interval, since differentiation of the exact small-delay formula gives $F'(x)=[\log x+\gamma_{\rm E}+\log(2\pi)]/(4Z)+O(x)$. It extends continuously at zero.

A single common elapsed fraction distinguishes the exact terminal-matched family constructed here. Fix $s\in(0,\min(A,C_*))$ so both first legs are active at physical arclength $sL$. The triple's initial direction and the pair's initial direction tend to $e_1$ and $X_*/C_*$. Their meridional components tend to $(C_*/D)\langle U,k\rangle$ and $(A/D)\langle U,k\rangle$. The initial partial-clock difference is therefore
$$
 C_3(sL)-C_2(sL)
 =b_s L^2+O(L^3),\qquad
 b_s=\frac{s^2(2-K_t)(C_*^2-A^2)\langle U,k\rangle^2}{2D^2}\ne0.
$$
Both paths use the prescribed common signed ordinate. The mean real comparison of the two prefix phases has deficit asymptotic to $\kappa|b_s|L^2\log(1/L)/(2Z)$ under the full Poisson law. At the full terminal length their auxiliary phases agree for each ordinate.

A finite uniform grid can recover all join counts under a quantitative noise bound. On each sufficiently short leg of a fixed compact regular patch, the reset clock has $0<C''\le M$ in the physical arclength parameter, and the downward derivative jump at its end is at least $c$ times the leg length. Both assertions follow by differentiating the smooth local leg cost at zero and using the uniform positive lower bound on $|dN(e)|^2$. Denote the minimum physical leg length by $\ell_{\min}$, and choose a grid of spacing $h=L/N\le\ell_{\min}/4$, including both endpoints. If each clock reading has error at most $\varepsilon$ and
$$
 \frac{c\ell_{\min}h}{2}>Mh^2+8\varepsilon,
$$
flag every interior grid point whose measured second difference is less than $-4\varepsilon$. The number of contiguous clusters of flagged points is exactly the number of right joins.

Indeed a second difference at $s_i$ integrates the distributional second derivative against the tent $(h-|s-s_i|)_+$. The regular part is nonnegative and at most $Mh^2$. A join at $s_j$ contributes minus its derivative jump times the tent value there. A center with no join within distance $h$ cannot be flagged, even with second-difference error at most $4\varepsilon$. The nearest grid point to each join is interior and is within $h/2$, so the displayed condition guarantees a flag there. A single join affects at most two consecutive grid points. The spacing between distinct joins leaves a gap between their affected sets, by $\ell_{\min}\ge4h$.

For the family with $B(L)\sim b L>0$, the minimum physical length is $\ell_{\min}\sim bL^2$. A grid with $h\sim \alpha L^2$ and clock error at most $\epsilon_0 L^4$ satisfies the criterion for sufficiently small positive constants $\alpha,\epsilon_0$. The same count can be recovered from separate common-zero-reference Poisson phase means on that grid. The cumulative clock obeys $0\le C\le K L^2$ for a patch constant $K$. At fixed gain $\kappa$ the exact derivative formula gives $|\frac{d}{dC}F(\kappa C)|\ge c_\kappa\log(1/L)$ on $0<C\le KL^2$. Clip measured phase means to the corresponding interval $[F(\kappa K L^2),1]$ before inverting. A uniform phase error bounded by a sufficiently small constant times $L^4\log(1/L)$ then gives the required uniform clock error.

Suppose the full-law means are estimated from independent trials, with a single signed ordinate shared by all grid locations in each trial. For $K_{\mathrm{grid}}=O(L^{-1})$ locations, the ordinate's deficit $Y_i=1-\cos(\kappa\gamma C_i)$ lies in $[0,2]$ and has $\operatorname{Var}(Y_i)\le 2\mathbb E[Y_i]\le V L^2\log(1/L)$ uniformly at small $L$. The last inequality follows from the exact small-delay formula and $C_i\le K L^2$. With target error $e=a_0L^4\log(1/L)$ at each location, Bernstein's inequality and a union bound give a sufficient common trial count
$$
 n\ge
 \frac{2(V+2a_0/3)}{a_0^2}\,
 L^{-6}\frac{\log(2K_{\mathrm{grid}}/\eta)}{\log(1/L)}
$$
for joint failure probability at most $\eta$. Thus at fixed confidence $O(L^{-6})$ shared ordinate draws suffice. Independence is used across trials. The count of individual grid evaluations is $K_{\mathrm{grid}}n$ if each location is read separately.

#### Join recovery within one shared ordinate trial {#ou-actual-geodesic-one-two-one-draw}

Sample one signed ordinate from the full width-$1/2$ Poisson law and keep it through all ordered analog cosine readings. Each reading is against the same zero-exposure reference. The values of the ordinate and the route label can both be erased. Write $q=\kappa|\gamma|$ for the unknown positive factor at fixed gain $\kappa$. The classical RH input and the bound for each actual zero give $q>10\kappa$. Since $0\le C(s)\le K L^2$, the event $qK L^2\le\pi/2$ has probability $1-O(L^2\log(1/L))$ by the full Poisson tail. On that event the principal inverse cosine returns $qC(s)$ at every grid point. Its unknown scale is the same throughout the trial, so the signs of its noiseless second differences recover the joins by the preceding grid criterion. [Actual zero frequency bound](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten)

For the terminal-matched middle-leg family, a single trial also recovers the join count with sufficiently small constant times $L^6$ bounded error in each cosine. Use the raw deficit $Y(s)=1-\cos(qC(s))$ on the same event. On each smooth leg $0\le Y''\le M_1 q^2 L^2$, since $C'=O(L)$, $C''$ is positive and bounded, and $0\le\sin(qC)\le qC$. The derivative drop at a join is $q\sin(qC)J$, where $J$ is the drop in $C'$. Each join has $C\ge c_0L^2$ from the first physical leg, whose fraction has a positive limit. Also $J\ge c_1 L^2$ from the physical minimum leg length. The inequality $\sin x\ge 2x/\pi$ on $[0,\pi/2]$ gives a drop at least $c_2 q^2 L^4$ in $Y'$. In the tent formula a center at distance at most $h/2$ from a join has a negative contribution of magnitude at least $c_2 q^2 L^4h/2$, and the positive contribution is at most $M_1 q^2 L^2h^2$. Choose $h\sim\alpha L^2$ with sufficiently small $\alpha>0$. The nearest-center difference is then at most $-c_3q^2L^6$ for a fixed $c_3>0$. The original flagging and clustering rule applies directly to the measured deficits, using $q>10\kappa$ for the uniform error tolerance.

#### Sharp trial order with bounded cosine errors for the two calibrated paths {#ou-actual-geodesic-one-two-cosine-trial-order}

Consider the binary experiment in which one of the two exact terminal-matched paths is chosen with equal prior probabilities. The candidate paths and the fixed gain are calibrated. Each independent draw is shared between the ordered prefix at physical length $sL$ and the terminal reading at length $L$, for one fixed $s<\min(A,C_*)$. The ordinate is hidden. Allow adversarial analog errors of magnitude at most $\varepsilon$ on each reading, possibly depending on the actual ordinate. Suppose $\varepsilon\to0$ and $\varepsilon/L^4\to\infty$, and put $H_\varepsilon=\sqrt{\varepsilon}/L^2$. Then the minimax number of draws for success probability at least $1-\eta$, for fixed $0<\eta<1/2$, is $\Theta_\eta\!\left(\frac{H_\varepsilon}{\log H_\varepsilon}\right)$.

To see necessity, couple the two hypotheses by the same signed ordinates. For $|\gamma|\le cH_\varepsilon$ with a sufficiently small fixed $c>0$, every true analog deficit lies in $[0,q^2K^2 L^4/2]\subset[0,2\varepsilon]$, by $1-\cos x\le x^2/2$. The adversary can report the midpoint of the two true deficits at every requested time. All queries in that draw then agree, even if their times are chosen adaptively. With $p=\Pr(|\gamma|>cH_\varepsilon)$, the total variation distance between the two corrupted records is at most $1-(1-p)^n$ after $n$ draws. The Poisson tail gives $p\asymp\log H_\varepsilon/H_\varepsilon$. Bayes success under these two corruption rules is at most $1-(1-p)^n/2$, giving the lower bound.

For sufficiency let $C_T$ be the common terminal clock and $r_i=C_i(sL)/C_T$ the respective calibrated prefix ratios. The leading quadratic clock form gives $C_T/L^2\to c_T>0$. The explicit prefix clock gap gives two distinct limits for $r_i\in[0,1]$. Write $\theta=qC_T$. In a draw without aliasing, $\theta\le\pi/2$, the true terminal and prefix deficits are $T=1-\cos\theta$ and $P=1-\cos(r_i\theta)$. Accept a draw when its measured terminal deficit lies in $[D_0\varepsilon,10D_0\varepsilon]$, with a sufficiently large fixed $D_0\ge1$. At any such unaliased draw $\theta^2=O_{D_0}(\varepsilon)$ and $0\le P\le T$. The measured ratio differs from $P/T$ by at most $2/D_0$ using the individual error bounds and the measured denominator lower bound. Taylor expansion gives $P/T=r_i^2+O_{D_0}(\varepsilon)$. Thus classification by the nearest of the two squared ratios is correct on every unaliased accepted draw for sufficiently small $L$.

Every ordinate with $\theta\in[3,4]\sqrt{D_0\varepsilon}$ guarantees acceptance for either path, since the true terminal deficit is between $(9/2)D_0\varepsilon+O_{D_0}(\varepsilon^2)$ and $8D_0\varepsilon+O_{D_0}(\varepsilon^2)$. Its probability is $\asymp\log H_\varepsilon/H_\varepsilon$ by subtracting Poisson tails at positive multiples of $H_\varepsilon$, whose normalized endpoints tend to distinct constants. A draw with $\theta>\pi/2$ has probability $O(L^2\log(1/L))$. Over $O_\eta(H_\varepsilon/\log H_\varepsilon)$ draws this latter probability is $o(1)$. Indeed for $H_\varepsilon\le L^{-1}$ the product is $O(L\log(1/L))$, and for $H_\varepsilon>L^{-1}$ it is $O(\sqrt\varepsilon)$. With a sufficiently large constant in the trial count, a guaranteed accepted draw occurs with probability at least $1-\eta/2$. Use the first accepted draw and charge aliased draws to the remaining failure allowance. The upper procedure needs two time-addressed readings per draw.

#### Native realizations of the collapsed leg

<a id="ou-actual-geodesic-one-two-native-round-obstruction"></a>
<a id="ou-actual-geodesic-one-two-native-composite-clock"></a>
<a id="ou-actual-geodesic-one-two-native-gauss-obstruction"></a>

[Short native words](appendix-a-two-coarsenings-clock-and-frame.md#ou-actual-geodesic-one-two-native-round-obstruction) · [Composite endpoint actions](appendix-a-two-coarsenings-clock-and-frame.md#ou-actual-geodesic-one-two-native-composite-clock) · [Native Gauss-normal endpoints](appendix-a-two-coarsenings-clock-and-frame.md#ou-actual-geodesic-one-two-native-gauss-obstruction)

<a id="ou-closed-error-exact-holonomy"></a>[The length needed for a closed error to rotate the frame](appendix-g-frame-and-spinor-rotation-costs.md#ou-closed-error-exact-holonomy) · <a id="ou-bilateral-closed-error-length"></a>[Closed errors on both sides of a spinor](appendix-g-frame-and-spinor-rotation-costs.md#ou-bilateral-closed-error-length)

#### Exact one-trial error at the critical cosine noise scale {#ou-actual-geodesic-one-two-critical-noise}

`MODEL / ARGUED` Keep the two calibrated prefix and terminal readings above, with one hidden signed ordinate per trial and equal prior probabilities for the two paths. Write $C_i(sL)/L^2\to d_i$ and $C_T(L)/L^2\to d_T>0$ for the established clock limits. Relabel the paths so that the constants $a_i=\kappa^2d_i^2/2$ and $b=\kappa^2d_T^2/2$ satisfy $0\le a_0<a_1\le b$. Let $x_j=\gamma_j^2$ for the distinct positive actual ordinates in increasing order. Aggregate the two signs and analytic multiplicities into the atom masses $p_j=m_j/[Z(x_j+1/4)]$, where $Z=(2+\gamma_{\rm E}-\log(4\pi))/2$. For a fixed ordinate the pair of deficits, divided by $L^4$, tends to $(a_i x_j,bx_j)$. The terminal coordinate supplies a common scale reference even when the ordinate tag has been erased. [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Let $c_L=\varepsilon/L^4\to c\in[0,\infty)$. Make a bipartite graph with one copy of the ordinate atoms per path, each vertex $j$ having weight $p_j$. Join $j$ on the left to $k$ on the right when $D_{jk}=\max\{|a_0x_j-a_1x_k|,b|x_j-x_k|\}\le 2c$. The inequality is exactly the intersection condition for the two limiting square error boxes. Only finitely many edges occur at bounded $c$. In fact, with $\Delta=a_1-a_0$ one has $\Delta x_k\le(1+a_0/b)D_{jk}$ and $x_j\le x_k+D_{jk}/b$. Give each edge arbitrarily large capacity and the source and sink edges the corresponding atom masses. Denote the maximum flow by $M_{\le}(c)$, and use $M_{<}(c)$ for the strict edge rule.

The one-trial minimax error $R_L$ lies between $M_{<}(c)/2$ and $M_{\le}(c)/2+O(L^2\log(1/L))$ for all sufficiently small $L$. In particular, away from edge thresholds it equals $M_{\le}(c)/2+O(L^2\log(1/L))$. More precisely, at a threshold the edges with $D_{jk}=2c$ are decided by the exact finite-$L$ cosine distances and $2\varepsilon$. Use this resulting graph in the same flow formula, with the same additive bound. The factor $1/2$ comes from the priors.

To see the finite-graph formula, a minimum-weight vertex cover has weight equal to the maximum flow by the cut theorem. The report boxes of uncovered opposite labels are disjoint. A deterministic decoder that honors all uncovered boxes therefore risks only the covered mass divided by two. For the reverse inequality let the decoder assign probability $f(z)$ to route 1 at report $z$. At any point shared by boxes $j,k$, its two conditional worst errors are at least $f(z)$ and $1-f(z)$, respectively. Multiply their sum bound by the flow on $jk$ and sum over all edges. Vertex capacities bound the result above by the total conditional error weighted by the atom masses. This bound uses only the freedom to choose a report separately at each ordinate and route. Deterministic corruption already gives the same minimax value, including against a decoder with private randomization.

To control the removed atoms at nonzero $L$, put $r_i=C_i(sL)/C_T(L)$ and $\theta=\kappa\gamma C_T(L)$. The probability of $\theta>\pi/2$ is $O(L^2\log(1/L))$ by the full Poisson tail. On the remaining atoms use the terminal deficit $T=1-\cos\theta$ as variable. The prefix deficit on route $i$ is $g_i(T)=1-\cos(r_i\theta)$, with Lipschitz constant at most one because $g_i'(T)=r_i\sin(r_i\theta)/\sin\theta$ for $\theta>0$. Also $g_1(T)-g_0(T)\ge (r_1^2-r_0^2)\theta^2/\pi \ge (2/\pi)(r_1^2-r_0^2)T$. The difference of the squared ratios stays bounded below by a positive constant. For overlapping boxes with terminal deficits $T$ on route 0 and $T'$ on route 1, we have $|T-T'|\le2\varepsilon$ and $|g_0(T)-g_1(T')|\le2\varepsilon$. The Lipschitz bound gives $g_1(T)-g_0(T)\le4\varepsilon$. Hence both $T,T'$ are $O(\varepsilon)$. The lower bound $1-\cos\theta\ge\theta^2/\pi$ puts both ordinates in a fixed bounded interval since $\varepsilon=O(L^4)$. Consequently the whole graph on unaliased atoms reduces to a fixed finite list of possible edges. Taylor convergence decides every strict inequality on that list. Ignoring the removed atoms costs at most their mass, and the flow lower bound still applies to the retained atoms. [One shared ordinate and its Poisson tail](#ou-actual-geodesic-one-two-one-draw)

The first threshold is $c_* = \Delta\gamma_1^2/2$, and only the edge $(1,1)$ attains it. The certified boxes give $x_2>2x_1$. If $k\ge2$, the bound on $x_k$ yields $D_{jk}\ge\Delta x_2/(1+a_0/b)>\Delta x_1$. If $k=1$ and $j\ge2$, the terminal gap gives $D_{j1}\ge b(x_2-x_1)>\Delta x_1$. Thus below $c_*$ the limiting error is zero. Immediately above $c_*$ it is $p_1/2$, up to at least the smaller of those two distance bounds divided by two. At $c=c_*$ the ratio limit by itself allows either answer. The exact half-gap of the two lowest-ordinate prefix deficits divided by $L^4$ tends to $c_*$. Error sequences approaching this half-gap from above and below respectively keep and omit the first edge. [Certified first two actual ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

For $n$ independent draws, two sequences can give a common report exactly when their labels form a conflict edge in every coordinate. Apply the finite cover argument to this product graph, with each sequence weighted by the product of its original atom masses. The graph ignores every record with at least one aliased ordinate. This incurs an additive error of at most $O(nL^2\log(1/L))$, even when the reporting errors depend on the whole sequence. Away from thresholds let $M_n$ be the flow on the product of the limiting graph. On the first plateau the only product edge pairs the two constant sequences with ordinate $\gamma_1$, giving $M_n=p_1^n$ and leading minimax error $p_1^n/2$.

For a nonempty limiting edge set $E$, the exponential rate of $M_n$ is
$$
 \lim_{n\to\infty}-\frac1n\log M_n
 =\min_{q\,\mathrm{supported\ on}\,E}\max\{D(q_0\|p),D(q_1\|p)\}.
$$
Here $q$ is a probability table on the edges, $q_i$ are its marginals, and $D(u\|p)=\sum_j u_j\log(u_j/p_j)$ uses the original Poisson weights. To prove the formula, group sequences by their empirical distributions. An edge between two such classes has a joint empirical table on $E$. Simultaneously and uniformly permuting the coordinates of that edge gives uniform marginals on both classes. Scaling this coupling achieves a flow equal to the smaller of the two class masses. Every flow between those classes is bounded by that smaller mass. There are only polynomially many classes, and the multinomial formula gives a class of empirical law $u$ mass $\exp[-nD(u\|p)+O(\log n)]$. Approximating a minimizing $q$ by joint empirical tables supported on $E$ proves the formula. This rate describes the limit obtained by taking $L\to0$ at fixed $n$ and then $n\to\infty$.

#### Leading one-trial advantage above the critical scale {#ou-actual-geodesic-one-two-supercritical-constant}

If $c_L=\varepsilon/L^4\to\infty$ while $\varepsilon\to0$, put $B_L=2c_L$ and $u_*=(1+a_0/b)/\Delta$. For the same two readings the one-trial advantage over guessing has the equivalent
$$
 \frac12-R_L\sim\frac{1}{8\pi Z\sqrt{u_*}}\,\frac{\log B_L}{\sqrt{B_L}}.
$$

First put $B=2c$ in the limiting graph. In units of $B$, write $y=x_k/B$ on the right and $x=x_j/B$ on the left. The diagonal can match every atom with $y\le u_0=1/\Delta$. No right atom with $y>u_*$ has an edge, by the bound on $x_k$. For $a_0=0$ these cutoffs coincide. For $a_0>0$, let $\alpha=a_1/a_0>1$, $\ell=1/b$ and $z_*=u_*-u_0=\ell/(\alpha-1)$. On the remaining right interval use $z=y-u_0>0$, and write $w=x-u_0$. The two inequalities for a conflict reduce to $\alpha z\le w\le z+\ell$. Indeed the prefix deficit inequality requires $w\ge\alpha z$, which already implies $x>y$. The other prefix inequality follows from $a_0(x-y)\le a_0/b\le1$.

The Riemann–von Mangoldt count and partial summation give $\Pr(|\gamma|>t)=(\log t)/(2\pi Zt)+O(1/t)$. Thus on intervals bounded away from zero, the law of $\gamma^2/B$ multiplied by $\sqrt B/\log B$ converges to the measure with density $\rho(y)=(8\pi Z)^{-1}y^{-3/2}$. For $0\le z\le z_*$ the inequality $z_*/u_0=a_0/b\le1/\alpha$ gives $\frac{u_0+\alpha z}{u_0+z}\le\frac{2\alpha}{1+\alpha}\le\sqrt\alpha, \qquad \alpha\rho(u_0+\alpha z)\ge\alpha^{1/4}\rho(u_0+z)$. Fix $0<\eta<z_*/2$. On $[\eta,z_* -\eta]$, the map $w=\alpha z+\delta$ with sufficiently small positive $\delta$ lies strictly between the two edge boundaries and retains the strict density inequality. Partition the interval into finitely many sufficiently short cells. Each right cell can be matched completely into its image on the left for all sufficiently large $B$. In fact every pair in the two cells is an edge by the strict margin, and the left cell has more mass by the limiting density inequality. The left cells are disjoint and above $u_0$, so this flow can be added to the diagonal flow. Letting $\eta\downarrow0$ now gives
$$
 1-M_{\le}(c)\sim \Pr(\gamma^2>B u_*)\sim\frac{1}{4\pi Z\sqrt{u_*}}\,\frac{\log B}{\sqrt B}.
$$

For the joint limit the same Lipschitz argument bounds both unaliased ordinate squares of any exact conflict by $O(c_L)$. The limiting graphs at radii of order $c_L$ have the same bound. On this bounded range of $\gamma^2/c_L$, the cosine deficits divided by $L^4c_L$ differ uniformly by $o(1)$ from the quadratic deficits divided by $c_L$. The cosine remainder contributes $O(\varepsilon)$ and the clock coefficients converge. Also every such ordinate is unaliased for small $L$, since $\kappa|\gamma|C_T=O(\sqrt\varepsilon)$. The unaliased finite-$L$ graph is therefore between the two limiting graphs at radii $c_L(1\pm o(1))$. Its risk differs from the full risk by at most the alias probability. This is $o(\log B_L/\sqrt{B_L})$. For $\sqrt{B_L}\le L^{-1}$ this follows from $L^2\sqrt{B_L}\le L$, and for $\sqrt{B_L}>L^{-1}$ it follows from $L^2\sqrt{B_L}=\sqrt{2\varepsilon}\to0$ and $\log B_L>2\log(1/L)$. The two flow bounds give the displayed advantage.

Put $q_L=\Pr(\gamma^2>B_Lu_*)$. If $nq_L\to t\in[0,\infty)$, the minimax error of $n$ draws tends to $e^{-t}/2$. A product flow of $n$ optimal unaliased single-draw flows has mass $(1-q_L+o(q_L))^n$. For an upper bound on all product flows, each right coordinate must be below the cutoff of the larger comparison graph. Its eligible mass is $(1-q_L+o(q_L))^n$ as well. The $n$-draw alias penalty is $o(1)$ because the single-draw alias probability is $o(q_L)$. In particular with these two fixed readings per draw the minimum trial count for target error $0<\eta<1/2$ is asymptotic to $\log(1/(2\eta))/q_L$.
