# Endpoint and frame readouts near a right corner

On the signed round $S^3$, four successive waypoints $q_0,q_1,q_2,q_3$ have leg lengths $a,b,a$ with $a=\pi/3$. Write $m=\cos a=1/2$, $\ell=\sin a=\sqrt3/2$, $t=\cos b$, $s=\sin b$, $\eta=\tan(b/2)/\sqrt3$, and $p=\eta^2$. The backward and outgoing tangent inner products at the two joins are $\alpha,\beta$, with zero denoting a right corner. The coarse paths replace $012$ and $123$, respectively, by their shortest arcs. Compare their terminal tangent transports at $q_3$. [The two coarsenings](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-two-coarsenings-clock-and-frame)

## Two preparations with the same endpoint and frame readings {#ou-corner-near-right-collision}

Fix $\alpha=0$ and the direct signed overlap $r=q_0\cdot q_3=t$. Let $\mu$ be the oriented dot of the axes for the two triangle holonomies. Resolve the outer tangents into the middle geodesic plane and its orthogonal complement. The endpoint equation is

$$
\sqrt{1-\beta^2}\,\mu=t-\lambda\beta,\qquad \lambda=ms/\ell=\eta(1+t).
$$

The triangle half-area $A_x$ for the corner with inner product $x$ satisfies $\tan A_x=\eta\sqrt{1-x^2}/(1+\eta x)$ by the spherical triangle determinant formula. The scalar part of the relative unit quaternion is $\cos A_0\cos A_\beta+\mu\sin A_0\sin A_\beta$. Therefore, with $A=1+pt$ and $B=\eta-\eta^2\lambda$, the projective scalar $H$ is

$$
H(\beta)=\frac{A+B\beta}{\sqrt{1+p}\sqrt{1+p+2\eta\beta}}.
$$

It is positive on the high-overlap band $0<p\le1/2000$, so the principal rotation angle is $2\arccos H$. Squaring $H(\beta)=H(0)$ and taking the nonzero root gives

$$
\beta_2=\frac{2A}{B^2}\left(\frac{A\eta}{1+p}-B\right)
       =4\eta\,\frac{(1-2p)(1+4p-3p^2)}{(1+p)^3},
\qquad t=\frac{1-3p}{1+3p}.
$$

The two roots $\beta=0,\beta_2$ are feasible on the signed sphere. For the second, the bounds $t>99/100$, $1-t^2>11p$, $1.99\eta<\lambda<2\eta$, and $3.9\eta<\beta_2<4.1\eta$ give

$$
Q(\beta_2)=1-\beta_2^2-(t-\lambda\beta_2)^2
=(1-t^2)+2t\lambda\beta_2-(1+\lambda^2)\beta_2^2>9p.
$$

For realization, take $q_2=tq_1+s w$, $q_0=mq_1+\ell e$, with $q_1,w,e,v$ orthonormal. Set $w'=(q_1-tq_2)/s$ and $q_3=mq_2+\ell[\beta w'+\sqrt{1-\beta^2}(\mu e+\sqrt{1-\mu^2}v)]$. The two preparations share the fine lengths, direct endpoint overlap and principal relative frame angle. Their grouped overlaps are $mt$ and $mt+\ell s\beta$. The coarse log-clock difference at $\beta_2$ is $K\log(1+\ell s\beta_2/(mt))\sim2Kb^2$. At common unit radius and speed the coarse S-arc time difference is $\arccos(mt)-\arccos(mt+\ell s\beta_2)\sim2b^2/\sqrt3$. Both differences vanish in the exactly right preparation.

Under the frozen RH input an actual positive zero height $\gamma$ calibrates $b=2\arctan(1/(2\gamma))$. The count $N(14)=0$ puts it in the indicated band. The nonzero corner modulus is asymptotic to $2/(\sqrt3\,\gamma)$ and its raw projected tangent residual to $\gamma^{-2}$. For these two fixed readings the scalar derivative at the right preparation is $-\eta(1-t)(1-2p)/[3(1+p)^2]$. The corresponding local inverse gains are asymptotic to $12\sqrt3\,\gamma^3$ for $H$ and $3\gamma$ for the principal angle. [@thm-ou-ch03-imported-rh]

## The registered-middle native obstruction {#ou-corner-near-right-native-exclusion}

Take states $PV,V,Y,GY$, with $V=LY$, middle inverse $L$ from one registered gate, and $P=mI+\ell J$, $G=mI+\ell K$ among the 16 constant-acute actions in the generated group. Write $V\bar Y=t+sn$. The exact first corner gives $V\cdot JY=0$, and the second has $\beta=V\cdot KY/s$. [Native two-corner action model](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-native-two-corner-transport-resolution)

For two left multiplications by signed body-diagonal axes $j,k$, the endpoint overlap is $(m^2+\ell^2j\cdot k)t+m\ell s\beta-\ell^2s\,n\cdot(j\times k)$. Quaternion conjugation gives the other same-side case. Distinct axes give $j\cdot k\le1/3$, leaving a deficit at least $t/2>49/100$ against $r=t$. The two correction terms have total modulus below $1/8$. Thus the same-side case forces the axes to agree and $\beta=0$.

For opposite sides take $J=\mathcal L_j$, $K=\mathcal R_k$, $\widetilde k=Yk\bar Y$. Write $u,v$ for the body diagonals of the two factors of $L$, and $d=Yv\bar Y$. The middle equations give $u\cdot n=\eta$, $d\cdot n=-\eta$ and rotation by $-b$ from the projection of $u$ to that of $d$ in $n^\perp$. For the last assertion, $u\cdot d=(4t-1)/3$ and $sn=m\ell(u-d)-\ell^2u\times d$ give normalized projected dot $t$ and negative oriented sine. The first corner forces $j\cdot n=0$. Put $\xi=j\cdot u=\pm1/3$ and $C=u\cdot(n\times j)$, so $|C|=\sqrt{8/9-p}$. If $\widetilde k$ has coordinates $(k_1,k_2,\beta)$ in the frame $j,n\times j,n$, the endpoint condition gives $X=tk_1-sk_2=t-\lambda\beta$. With $Y_0=sk_1+tk_2$ one gets $Y_0^2=Q(\beta)$ and

$$
\widetilde k\cdot d=\xi X+CY_0-\eta\beta.
$$

At $\beta_2$ the bounds give $9p<Q(\beta_2)<29p$ and $|\xi(X-1)-\eta\beta_2|<9p$. Hence the displacement of this dot from $\xi$ has modulus greater than $5\eta/2$ and less than $1/6$. The native dot $k\cdot v$ belongs to $\{-1,-1/3,1/3,1\}$, ruling out the nonzero root. With $\alpha=0$, $r=t$, and the frame target $H=H(0)$, the native routes therefore have a right second corner throughout the stated band.

## Transport of the direct terminal tangent {#ou-corner-near-right-direct-tangent}

Let $d_*=(q_0-rq_3)/\sqrt{1-r^2}$, and let $R_*$ be the relative terminal tangent rotation. To compute $J_*=d_*\cdot R_*d_*$, triangulate along the direct chord. The normals of triangles $013$ and $023$ lie in the plane perpendicular to $d_*$ in the terminal tangent space. Only the cross product of the two axis terms of the relative quaternion contributes a vector component along $d_*$. For $g_{ij}=q_i\cdot q_j$ and $W_i=\|q_0\wedge q_i\wedge q_3\|$, the half-area sine is $W_i/\sqrt{2(1+r)(1+g_{0i})(1+g_{i3})}$. The axis determinant has modulus $|\det(q_0,q_1,q_2,q_3)|\sqrt{1-r^2}/(W_1W_2)$. Thus the square $Z$ of the quaternion vector component along the direct tangent obeys

$$
Z(\beta)=\frac{(1-m)^2(1-t)^2Q(\beta)}
 {4(1+mt)(1+mt+\ell s\beta)},\qquad J_*=2H^2-1+2Z.
$$

At $\beta_2>4\eta(1-2p)>2t\lambda$, both the decrease in $Q$ and the increase in the denominator make $Z(\beta_2)<Z(0)$. Expanding gives $Z(0)\sim12p^3$ and $Z(0)-Z(\beta_2)\sim288p^4$. Therefore the $J_*$ gap is asymptotic to $1/(36\gamma^8)$, while the gap in the absolute direct tangent component of the unit rotation axis is asymptotic to $1/(2\sqrt3\,\gamma^3)$. Both distinguish the two preparations after aligning their signed endpoints.

For the fixed legs $(\pi/3,b,\pi/3)$ in the stated band with $\alpha=0$ and $r=t$, the feasible interval is $Q(\beta)\ge0$. At the identity rotation the readings are $H^2=1$ and $Z=0$. Put $D=1+p$, $w=D+2\eta\beta$, and $\sigma=2\eta A/B-D$. Then $H^2/k_H=w+2\sigma+\sigma^2/w$ for $k_H=B^2/(4pD)$. Also $Z/k_Z=Q(\beta)/w=a_Zw+b_Z+c_Z/w$ with $k_Z=(1-m)^2(1-t)^2D/[4(1+mt)^2]$. The coefficients $a_Z,b_Z,c_Z$ are the coefficients of the quadratic $Q((w-D)/(2\eta))$, from quadratic through constant. All distinct $w_1,w_2$ of equal $H$ have $w_1w_2=\sigma^2$. Their $Z$ difference is $k_Z(w_2-w_1)(a_Z-c_Z/\sigma^2)$, whose nonzero factor is certified by the pair $0,\beta_2$.

The two linear equations in $w,1/w$ therefore recover $\beta$. In their solution for $w$, the denominator is $c_Z-a_Z\sigma^2\sim36p$, from the explicit pair whose $w$ gap is $2\eta\beta_2\sim8p$. Using $k_H\sim1/4$, $k_Z\sim p^2$, and $c_Z\sim-1/(4p)$, the affine inverse for $\beta$ has absolute coefficients asymptotic to $1/(72p^{5/2})$ for $H^2$ and $1/(72p^{7/2})$ for $Z$. These quantify amplification of independent additive errors in these two inputs. [Transport, clock, and inverse replay](../replay/two-coarsenings-clock-and-frame.py)

## Native stability under joint endpoint and frame error {#ou-corner-near-right-native-stability}

Keep the registered middle inverse, the constant-acute native outer actions and the exactly right first corner. At fixed $t$ let $r$ be the true signed endpoint overlap and $H^2$ the true squared projective frame scalar. Put $\rho=r-t$, $D=1+p$ and $H_0=A/D$. In the band $0<p\le1/2000$, assume $|\rho|\le p/64$ and $|H^2-H_0^2|\le p^2/64$. The outer actions must then coincide and the second corner is exactly right. An intermediate estimate is

$$
|\beta|\le \frac{|H^2-H_0^2|+5p|\rho|}{p\eta}.
$$

For general $r$ the scalar numerator gains $4p\rho/3$, so $|H^2-H_t(\beta)^2|\le5p|\rho|$, with $H_t$ the continuous formula at $r=t$. Its denominator exceeds $9/10$ and both scalar magnitudes are below $11/10$. At $r=t$ the exact difference factors as

$$
H_t(\beta)^2-H_0^2=\frac{B^2\beta(\beta-\beta_2)}{D(D+2\eta\beta)}.
$$

The rational formulas give $B^2/[D(D+2\eta\beta)]>(9/10)p$ and $399/100<\beta_2/\eta\le4$. If $\beta/\eta\ge2$, the assumed bands give $|\beta/\eta-\beta_2/\eta|<[(1+5)/64]/[(9/10)2]$. Thus $31/8<\beta/\eta<33/8$ in this case.

The native body-diagonal argument excludes the entire latter interval. Same-side distinct axes still give an endpoint at least $t/2-1/8>1/3$ below $t$, and equal axes make the second corner right. On opposite sides, put $t'=t+4\rho/3$, $X=t'-\lambda\beta$, and $Y_0^2=1-\beta^2-X^2$. The bands give $10p<1-t'^2<13p$, $15p<2t'\lambda\beta<17p$ and $(1+\lambda^2)\beta^2<18p$, so $7p<Y_0^2<30p$. With the previously defined $\xi,C$, the term $|CY_0|$ is larger than $2.4\eta$, while $|\xi(X-1)-\eta\beta|<9p$. The native dot $\widetilde k\cdot d=\xi X+CY_0-\eta\beta$ would differ from $\xi$ by less than $1/6$ and by a nonzero amount. This is impossible for the allowed dot values.

Consequently $\beta/\eta<2$ and $|\beta-\beta_2|>(19/10)\eta$. The factorization gives the displayed estimate and hence $|\beta|\le3\eta/32$. In that smaller interval, the same opposite-side identity gives $9p<Y_0^2<14p$. Indeed the cross term is bounded by $4(3/32)p$ in modulus and the quadratic term by $(1+4p)(3/32)^2p$. Also $|\xi(X-1)-\eta\beta|<3p$ and $|CY_0|>2\eta$. The last dot again differs from $\xi$ by a positive distance below $1/6$. This leaves the equal same-side actions and proves $\beta=0$.

For observed endpoint and squared-frame values $\widehat r,\widehat F$ with respective error bounds $\varepsilon_r,\varepsilon_F$, the hypotheses follow from $|\widehat r-t|+\varepsilon_r\le p/64$ and $|\widehat F-H_0^2|+\varepsilon_F\le p^2/64$. Under the same RH calibration the squared-frame and endpoint coefficients in the intermediate estimate are of orders $\gamma^3$ and $\gamma$. Within an $O(p)$ neighborhood of the nominal angle, the identity $H^2=(1+\cos\Theta)/2$ bounds the squared-scalar change by a constant times $p$ times angular error, giving an order $\gamma$ coefficient for that angular input. [Rational bounds and stability replay](../replay/two-coarsenings-clock-and-frame.py)

## Allowing first-corner error {#ou-corner-near-right-first-corner-error}

In the same native model also allow the true first corner $|\alpha|\le\eta/1024$, and keep $|\rho|\le p/64$ and $|H^2-H_0^2|\le p^2/64$ for the true endpoint and squared frame. The outer actions must coincide, giving the exact relation $\beta=-\alpha$. The intermediate bound is

$$
|\beta|\le\frac{|H^2-H_0^2|+5p|\rho|+55\eta^3|\alpha|}{p\eta}.
$$

The continuous Gram relation gives $U=t+4\rho/3-\lambda(\alpha+\beta)+t\alpha\beta$ with $U^2\le(1-\alpha^2)(1-\beta^2)$. The admitted bounds imply $U>1-(13/2)p-(5/2)\eta|\beta|>0$. Hence $\beta^2<13p+5\eta|\beta|$ and $|\beta|<7\eta$.

Compared with the exactly right first corner, the scalar has numerator $A+4p\rho/3+B(\alpha+\beta)+p(1+t)\alpha\beta$ and denominator $\sqrt{D+2\eta\alpha}\sqrt{D+2\eta\beta}$. Its first-input derivative at $x$ between $0$ and $\alpha$ has numerator

$$
BD-\eta A-\tfrac43\eta p\rho+\eta B(x-\beta)+p(1+t)(D+\eta x)\beta
$$

over $(D+2\eta x)^{3/2}\sqrt{D+2\eta\beta}$. The denominator exceeds $0.99$. The terms have total modulus below $24\eta^3$, and the scalar modulus stays below $1.1$. The squared scalar therefore varies by at most $55\eta^3|\alpha|$ from $x=0$ to $x=\alpha$. Combine the endpoint bound and squared difference factorization above to get

$$
\frac{B^2|\beta|\,|\beta-\beta_2|}{D(D+2\eta\beta)}
\le |H^2-H_0^2|+5p|\rho|+55\eta^3|\alpha|.
$$

If $\beta/\eta\ge2$, the right-hand side forces $31/8<\beta/\eta<33/8$, using $[(6/64)+(55/1024)]/[(9/10)2]<9/100$. On the same side, different outer axes still give $r<t-1/3$. The bound follows from the same-side estimate with $|\alpha|+|\beta|$ in the term $m\ell s|\beta|$. Equal axes give $\beta=-\alpha$.

For opposite sides use $j\cdot n=-\alpha$ and $j_0=(j+\alpha n)/\sqrt{1-\alpha^2}$. The parallel body diagonals have $|j\cdot n|=\eta$, outside the first-corner band. Thus $\xi=j\cdot u=\pm1/3$. Replace $\xi$ in the projected dot formula by $\xi'=(\xi+\alpha\eta)/\sqrt{1-\alpha^2}$, and use $C'=u\cdot(n\times j_0)$. Now $X=U/\sqrt{1-\alpha^2}$ and $Y_0^2=1-\beta^2-X^2$. In the second-root interval, $|X-(t+4\rho/3-\lambda\beta)|<p/128$ and $|\xi'-\xi|<p/1000$. Thus $6p<Y_0^2<31p$, $|C'Y_0|>2.3\eta$, and $|\xi'X-\xi-\eta\beta|<10p$. The required dot $\xi'X+C'Y_0-\eta\beta$ would be at a nonzero distance less than $1/6$ from $\xi$, excluding every allowed native value. Therefore $|\beta-\beta_2|>(19/10)\eta$ and the displayed bound follows.

The bound gives $|\beta|\le151\eta/1024<3\eta/20$. In this smaller interval the same first-input correction leaves $|X-(t+4\rho/3-\lambda\beta)|<p/128$. With $|\beta|<3\eta/20$, the cross term in $1-\beta^2-(t+4\rho/3-\lambda\beta)^2$ is bounded by $3p/5$ and the quadratic term by $(1+4p)(3/20)^2p$. Thus $9p<Y_0^2<14p$, while $|\xi'X-\xi-\eta\beta|<3p$ and $|C'Y_0|>2\eta$. The last dot again lies at a strictly positive distance less than $1/6$ from $\xi$. This leaves equal same-side actions and hence $\beta=-\alpha$. The exact relation transmits first-corner measurement error with modulus gain one once the true bands are certified. [Three-error native replay](../replay/two-coarsenings-clock-and-frame.py)

## Coalescence as the continuous outer arcs widen {#ou-corner-continuous-outer-angle-transition}

Allow equal acute outer lengths $a,a$ with $m=\cos a\in(0,3/4]$, an exactly right first corner, and direct overlap $r=t=\cos b$. For this calculation put $\ell=\sin a$, $x=\tan(b/2)$, $q=\sqrt{(1-m)/(1+m)}$, $\eta=qx$, $p=\eta^2$, $D=1+p$ and $\lambda=m\sin b/\ell$. The principal relative rotation again has positive half-angle cosine $H$, with

$$
H(\beta)=\frac{A+B\beta}{\sqrt D\sqrt{D+2\eta\beta}},
\qquad A=1+pt,\qquad B=\frac{\eta(1+mt)}{1+m}.
$$

The axis relation is $\sqrt{1-\beta^2}\mu=t-\lambda\beta$. Since $A\eta-BD=\eta(1-t)(m-p)/(1+m)$, the squared scalar has the exact difference

$$
H(\beta)^2-H(0)^2=\frac{B^2\beta(\beta-\beta_2)}{D(D+2\eta\beta)},
\qquad
\beta_2=\frac{2A(1-t)(m-p)(1+m)}{\eta(1+mt)^2D}.
$$

For a uniform bound put $y=x^2$, $d=(1-m)/(1+m)$ and

$$
S=\frac{1+(2+d)y+y^2-dy^3}{(1+dy)^3},
\qquad \beta_2=\frac{4x(m-p)S}{\ell(1+y)},\qquad 2\lambda=\frac{4xm}{\ell(1+y)}.
$$

The numerator minus denominator of $S$ is $2(1-d)y+(1-3d^2)y^2-(d+d^3)y^3$, so $|S-1|<3y$ for $x\le1/28$. Using $\ell>33/50$ gives $|\beta_2-2\lambda|<20x^3$, $|\lambda|<2.3x$ and $|\beta_2|<5x$. Consequently $Q(\beta_2)=1-\beta_2^2-(t-\lambda\beta_2)^2$ differs from $1-t^2$ by less than $279x^4$. Since $1-t^2>3.98x^2$, we get $Q(\beta_2)>3.6x^2$. This realizes the second preparation on the continuous signed sphere for this band of outer and middle lengths. The common Cayley calibration at any actual positive zero is in the band by $N(14)=0$. [@thm-ou-ch03-imported-rh]

The second root has the sign of $m-p$. It coalesces with zero precisely at

$$
m_*=\frac{\sqrt{(1+x^2)^2+4x^2}-(1+x^2)}2=x^2-2x^4+O(x^6),
$$

from $m(1+m)=x^2(1-m)$. Uniformly on the stated band, $\beta_2=4x(m-p)[1+O(x^2)]/\ell$. If $m=(1+\nu)x^2$ for fixed $\nu>-1$ and $\nu\ne0$, this gives separation $4|\nu|x^3[1+O(x^2)]$. The two grouped overlap readings differ by $\ell\sin b\,\beta_2=8x^2(m-p)[1+O(x^2)]$. The signed difference of coarse S-arc times at unit speed is this quantity divided by $\ell$ up to relative $O(x^2)$. Its magnitude is order $x^2$ for fixed $m>0$, and order $x^4$ along the indicated scaling of $m$.

At $m=p$, set $h=H(\beta)^2-H(0)^2$. For fixed $x$ the two local inverse branches at small $h>0$ obey $|\beta_\pm|=(1+x^2)\sqrt{h/p}+O_x(h)$. Their magnitudes differ by $2D\eta h/B^2$, from the quadratic $B^2\beta^2=hD(D+2\eta\beta)$. Also $H(0)=(1-p^2)/(1+p^2)$ and $dH^2/d\Theta=-\sin\Theta/2$, so $\Theta(0)-\Theta(\beta)=\frac{1-p}{2(1+p)}\beta^2+O_x(|\beta|^3)$. Each branch has angular inverse prefactor $\sqrt{2(1+p)/(1-p)}$, which tends to $\sqrt2$ as $x\to0$ after the local limit. [Coalescence and feasibility replay](../replay/two-coarsenings-clock-and-frame.py)
