# Oriented Right-Angle Diagonals on the Arc Body

[Sectional curvature and radial clock errors](appendix-a-arc-body-transport.md#ou-body-radial-clock-curvature)

## Oriented right-angle diagonals and finite-scale recovery of the reflection class {#ou-body-oriented-diagonal}

`ARGUED` On the three-dimensional regular boundary, center the meridional arclength $u$ at the waist and fix an angular ray. The metric is $du^2+f(u)^2g_{S^2}$ with $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2>0$. At $p$ choose the meridional direction $E=\partial_u$ and an orthonormal angular pair $F_1,F_2$. With leg length $\ell>0$, take three squared intrinsic geodesic distances.

$$
A_\pm=d\bigl(\exp_p(\pm\ell E),\exp_p(\ell F_1)\bigr)^2,\qquad
B=d\bigl(\exp_p(\ell F_1),\exp_p(\ell F_2)\bigr)^2.
$$

Set $J_\ell=(A_++A_-)/2-B$ and $D_\ell=A_+-A_-$. The actual past–future reflection preserves $J_\ell$ and reverses $D_\ell$. Reflections of the angular sphere give $J_{-\ell}=J_\ell$ and $D_{-\ell}=-D_\ell$. The signed reading requires a prior choice of meridional orientation. The absolute reading $|D_\ell|$ serves on reflection classes.

**Derivation.** In normal coordinates let both endpoint vectors $X,Y$ be $O(\ell)$ and use the sign convention in which positive sectional curvature gives positive $R(X,Y,Y,X)$. The Jacobi expansion of the metric gives quadratic and cubic terms $-R(w,z,z,w)/3$ and $-(\nabla_zR)(w,z,z,w)/6$, with position $z$ and velocity $w$. On the straight coordinate chord $z=(1-t)X+tY$, the area element $w\wedge z$ is constant and $\int_0^1z\,dt=(X+Y)/2$. The geodesic differs from the chord in position and velocity by $O(\ell^3)$. The first variation of Euclidean energy vanishes, and the difference in the curvature corrections is $O(\ell^6)$. Hence

$$
d(\exp_pX,\exp_pY)^2
=|X-Y|^2-\tfrac13R(X,Y,Y,X)-\tfrac1{12}(\nabla_{X+Y}R)(X,Y,Y,X)+O(\ell^6).
$$

The meridional sectional curvature is $K_m=-f''/f=2+1/f$ and the purely angular sectional curvature is $K_t=(1-(f')^2)/f^2=(2+1/f)^2/2$. Angular reflection fixes the meridional direction and cancels the angular derivative in the fifth-order coefficient. Along a meridian, $E$ and the unit angular frame are parallel, giving the derivative $K_m'(u)$. For sufficiently small $\ell$ on a fixed compact regular band $|u|\le U$, local squared distances are smooth in the endpoints and have uniform Taylor remainders including the stated derivatives with respect to $u$. The parities give

$$
J_\ell=\tfrac{\ell^4}{3}(K_t-K_m)+O_{C^2}(\ell^6),\qquad
D_\ell=-\tfrac{\ell^5}{6}K_m'(u)+O_{C^1}(\ell^7).
$$

Both $K_m$ and $K_t-K_m=1/f+1/(2f^2)$ have positive second derivative with respect to $u$, since $f''=-(2f+1)<0$. Thus $-D_\ell$ is strictly increasing. The even function $J_\ell$ has second derivative comparable to $\ell^4$. For $0\le u\le v\le U$, the two reading differences are comparable to $\ell^4(v^2-u^2)$ and $\ell^5(v-u)$, respectively, with constants depending only on the band. At fixed small scale the exact unsigned reading determines $|u|$, and the exact signed reading also determines its sign.

If the reported $J_\ell$ and $|D_\ell|$ each have absolute error at most $\varepsilon$, the minimax absolute error for $|u|$ is of order $\min\{U,\sqrt{\varepsilon/\ell^4},\varepsilon/\ell^5\}$. The midpoint of the feasible coordinate range gives the upper bound. The waist and a point at a sufficiently small constant times that minimum can share a report, giving the lower bound. Inversion of the oriented difference alone has gain of order $\ell^{-5}$. The two readings give comparable error bounds at $\varepsilon\asymp\ell^6$.

For meridional and angular legs $a,b$, the oriented difference satisfies $D(a,b)=a^3b^2[-K_m'(u)/6+O_{C^1}(a^2+b^2)]$. Angular reflection makes the difference even in $b$, and interchange of the meridional endpoints makes it odd in $a$. The difference vanishes at $b=0$. The first variation of squared distance and meridional–angular orthogonality give $\partial_aD(0,b)=0$. Smooth division by $a^3b^2$ leaves a function even in both lengths, whose value at the origin comes from the fifth-order expansion. For fixed total length $a+b$ away from the waist, the leading magnitude of the oriented difference is largest at $a:b=3:2$. With $\lambda=a/(a+b)$, dividing the magnitude by $|u|(a+b)^5$ gives a positive multiple of $\lambda^3(1-\lambda)^2$ plus a uniform $O_{C^2_\lambda}((a+b)^2)$ perturbation. The leading maximum is unique and nondegenerate, so the optimum for sufficiently short finite total length has $a/(a+b)=3/5+O((a+b)^2)$. The difference vanishes at the waist, where optimizing its meridional derivative gives the same ratio.

### Sixth-order diagonal difference in one plane at the waist {#ou-body-waist-fixed-plane}

A great circle in the angular sphere sweeps out a totally geodesic surface fixed by an angular reflection. At the waist the curvature gradient vanishes and the curvature Hessian is $K_m''(0)\,du^2$, with $K_m''(0)=16+12\sqrt2$. Use the two-dimensional space form of curvature $K_m(0)$ as reference. In the respective normal coordinates the radial Jacobi scalar solves $j''+Kj=0$, $j(0)=0$, $j'(0)=1$. Expanding $j^2/r^2$ gives the leading metric difference $-\operatorname{Hess}K_m(z,z)|w\wedge z|^2/20$. The waist reflection composed with angular reflection makes the metric even, with remainder $O(|z|^6|w|^2)$. Both minimizing geodesics differ from the coordinate chord in position and velocity by $O(\ell^3)$. Bounding the difference of squared distances with the two minimizing paths permits integration of the leading metric difference along the chord with error $O(\ell^8)$.

Rotate a positively oriented orthonormal frame in this same plane by $\theta=\pm\pi/4$ and take legs of length $\ell$. Write $C_+,C_-$ for the resulting squared diagonal lengths. Along both chords $|w\wedge z|^2=\ell^4$, while the mean squared meridional coordinates are $\ell^2/6$ and $\ell^2/2$, respectively. The two reference distances agree, giving

$$
C_+-C_-=\tfrac{K_m''(0)}{60}\ell^6+O(\ell^8).
$$

If a radial clock is exactly additive for all sufficiently short equal-leg right joins in this fixed plane, continuous rotation makes the clock constant between the two diagonal lengths. The midpoint of this interval varies continuously with $\ell$ and tends to zero, so the clock is locally constant throughout a short distance interval and hence constant there. Additivity forces that constant to vanish.

### Optimal sixth-order radial calibration near the waist {#ou-body-waist-sixth-order-radial}

At the waist, work in one totally geodesic meridional–angular plane and write $K=K_m(0)$ and $H=K_m''(0)=16+12\sqrt2$. In the constant-curvature reference plane the clock $T_K(d)=-(2\alpha/K)\log\cos(\sqrt Kd)$ is exactly additive across short right joins. Let the legs have lengths $a,b$, with an oriented orthonormal frame rotated by $\theta$ from the meridional–angular axes. If $d,d_0$ are the actual and reference diagonal lengths, respectively, the Jacobi expansion and the energy comparison give
　
$$
d^2-d_0^2=-\frac{Ha^2b^2}{60}Q_\theta+O((a+b)^8),
\qquad
Q_\theta=a^2\cos^2\theta+b^2\sin^2\theta-ab\cos\theta\sin\theta.
$$
　
The normal-coordinate metric difference begins with $-H z_E^2|w\wedge z|^2/20$. The chord has $|w\wedge z|^2=a^2b^2$ and mean squared meridional coordinate $Q_\theta/3$. Both minimizing curves differ from the chord by $O((a+b)^3)$ in position and velocity. Comparing their energies controls the error uniformly in the frame and the leg ratio.

For $T=T_K+\gamma d^6+O(d^8)$, the sixth-order term of the broken reading minus the direct reading is $a^2b^2[\alpha H Q_\theta/60-3\gamma(a^2+b^2)]$. The extreme values of $Q_\theta$ are the eigenvalues of the matrix with diagonal $(a^2,b^2)$ and off-diagonal $-ab/2$. Their midpoint is $(a^2+b^2)/2$. Thus the same coefficient $\gamma=\alpha H/360$ is optimal for every positive leg ratio. The worst absolute sixth-order term is

$$
\frac{\alpha H}{120}a^2b^2\sqrt{(a^2-b^2)^2+a^2b^2}.
$$
　
At fixed total length $L=a+b$, the magnitude is largest when $ab/L^2=(5-\sqrt{19})/3$. Indeed, with $r=ab/L^2$ the factor to maximize is $r^2\sqrt{1-4r+r^2}$.
　
The calibration also admits an unknown comparison point within one leg length of the waist. Take equal legs $\ell$, a fixed finite $\rho\ge0$, and a signed meridional position $|u|\le\rho\ell$. Set $k=u/\ell$ and $q=\cos\theta-\sin\theta$. Keep the reference curvature fixed at $K$. Along a short normal ray with tangent $e$, the meridional coordinate at parameter $t$ is $u+t e_E+O_\rho(\ell^3)$. The curvature difference is therefore $(H/2)(u+t e_E)^2+O_\rho(\ell^4)$. The Jacobi integral replaces the metric difference above by
　
$$
-H|w\wedge z|^2\left(\frac{u^2}{6}+\frac{u z_E}{6}+\frac{z_E^2}{20}\right)+O_\rho(\ell^6|w|^2).
$$
　
The chord has mean $z_E=\ell q/2$ and mean $z_E^2=\ell^2(1+q^2)/6$. The broken reading minus the direct reading is therefore
　
$$
\ell^6\left[\frac{\alpha H}{60}\left(\frac{1+q^2}{2}+5kq+10k^2\right)-6\gamma\right]+O_\rho(\ell^8).
$$
　
On $|k|\le\rho$ and $|q|\le\sqrt2$, the maximum of the quadratic in parentheses is $m_+=3/2+5\sqrt2\rho+10\rho^2$. Its minimum is $m_-=1/2-5\rho^2/2$ for $\rho\le\sqrt2/5$, $m_-=3/2-5\sqrt2\rho+10\rho^2$ for $\sqrt2/5\le\rho\le\sqrt2/4$, and $m_-=1/4$ thereafter. This follows by minimizing over $q$ first, where for $k\ge0$ the minimizer is $-\min(5k,\sqrt2)$. The best uniform correction is $\gamma=\alpha H(m_++m_-)/720$. It gives the sharp worst coefficient $\alpha H(m_+-m_-)/120$.

## Reflection parity and the projected clock at a waist join {#ou-projected-waist-join-parity}

`ARGUED` On the unit sphere of Hopf reports, let the middle point $B=(p_B,0)$ lie on the waist. The disk reports retain the equatorial components $p_A,p_B,p_C$. Unit length fixes the magnitudes of the two hidden endpoint heights as $a=\sqrt{1-|p_A|^2}>0$ and $c=\sqrt{1-|p_C|^2}>0$. Write $u=p_A\cdot p_B$, $v=p_C\cdot p_B$, and $w_0=p_A\cdot p_C$. The full leg overlaps are always $u,v$, while the full endpoint overlap is $w=w_0\pm ac$, with the sign determined by whether the hidden endpoint heights have the same or opposite signs.

For $u,v>0$, a lift with positive endpoint overlap makes the logarithmic clock $-\log$ additive exactly when $w=uv$. This is also the right-angle condition on the report sphere, since the tangent vectors $A-uB$ and $C-vB$ at $B$ have dot product $w-uv$. If $|uv-w_0|\ne ac$, the disk reports rule out an additive lift. If $|uv-w_0|=ac$, exactly one relative sign makes the clock additive. Reflecting both endpoints preserves that relative sign.

Take $B=(1,0,0)$, $A=(49,10,10)/51$, and $C=(49,-10,10)/51$. Each leg has overlap $49/51$, while $w_0=(49^2-10^2)/51^2$ and $ac=10^2/51^2$. The endpoint overlap is therefore $2401/2601=uv$, and reflecting $C$ alone changes it to $2201/2601$ while preserving all three disk reports. For the reflected lift, the direct clock reading exceeds the sum of the two leg readings by exactly $\log(2401/2201)$. [Reflection parity criterion and rational example](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305083357)
