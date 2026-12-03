# Planar Comparisons at a Right-Angle Join

[Native gate frame return tests](appendix-a-native-frame-return-tests.md)

## Planar comparisons at a right-angle join {#ou-fiber-planar-comparison-fibers}

**ARGUED.** Use the directed orthonormal axes $i,j,k$ of the Clifford–Hopf model in Quantum Geometry §38.18, with $k=i\times j$. A unit rotor $q$ and its negative both give the attitude $R(v)=qv\bar q$. Use the signed AXIOM-Ω comparison $\kappa(u,v)=(1+\langle u,v\rangle)/2$ on directed unit axes. The four reports $\kappa(u,Rv)$ with $u,v\in\{i,j\}$ give the planar block $A$ of $R$. Write

$$
R=\begin{pmatrix}A&b\\c^{\mathsf T}&d\end{pmatrix},\qquad
d=\det A,\qquad bb^{\mathsf T}=I_2-AA^{\mathsf T},\qquad
c=-\operatorname{adj}(A)b.
$$

The two cofactor identities use $R^{-1}=R^{\mathsf T}$ and $\det R=1$. Row orthogonality gives the middle identity. These formulas hold also at $\det A=0$. For a realizable block $A$, the only choices are $b$ and $-b$. Conjugating by the half-turn $D=\operatorname{diag}(-1,-1,1)$ exchanges them. They coincide if $b=0$. The trace $\operatorname{tr}A+\det A$ already determines the principal angle, so a report of that angle leaves the same ambiguity.

At each fixed principal angle $\theta\in(0,\pi)$, a single continuous scalar report has a collision. Take the axis $n$ around the unit circle in the $i,j$ plane. The two candidate rotations $R_n(\theta),R_{-n}(\theta)$ are distinct throughout this circle. The difference between their scalar reports is continuous and odd in $n$, so it vanishes somewhere. The two reports $\kappa(i,Rk),\kappa(j,Rk)$ read out $b$ and always resolve the ambiguity at zero noise. If $A$ is known exactly and $b\ne0$, the two supplemental report vectors are a distance $\|b\|_2$ apart. Their closed Euclidean error balls first meet at radius $\|b\|_2/2=\sqrt{1-(\det A)^2}/2$.

This ambiguity occurs among the 64 native gate addresses of §38.18. Put $u_\sigma=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2$ and apply the bilateral gate to the identity rotor. With $\tau=(-,+,-)$ and $\sigma=(-,+,+)$ or $(-,-,-)$, the outputs $u_\sigma\bar u_\tau$ are $(1+i+j+k)/2$ and $(1-i-j+k)/2$. These are related by conjugation by $k$. Both have $\det A=0$, so the sharp radius for the supplemental reports is $1/2$.

For identity input and native gates only, one scalar supplemental report suffices for the terminal attitude. The eight projective trigrams lie in the two nonidentity cosets of the diagonal subgroup $V_4$ in the tetrahedral group. In the quotient of order three, translating those two cosets preserves both for an element of $V_4$ and preserves one in their intersection for any other element. Thus the four diagonal attitudes have eight addresses each, and the eight others have four each. The diagonal attitudes have $b=0$. Each remaining attitude sends $k$ to $\pm i$ or $\pm j$, and conjugation by $k$ pairs opposite signs at fixed $A$. There are eight planar reports with eight addresses each.

For the scalar $\kappa(a,Rk)$ with a fixed unit reference $a=a_1i+a_2j$, the two kinds of mirror pairs differ by $|a_1|$ and $|a_2|$, respectively. The largest worst-case noise radius before their closed error intervals meet is $1/(2\sqrt2)$, attained at $a=(i+j)/\sqrt2$. With rational unit references this is a supremum, since equality requires both component magnitudes to be $1/\sqrt2$. The rational reference $(3i+4j)/5$ gives radius $3/10$.

As in the constant-rate model of §38.18, use arclength as the parameter along each leg. Choose two equal angular lengths $a\in(0,\pi/4)$ for the rotor inputs. Their right-angle product is

$$
q=(\cos a+i\sin a)(\cos a+j\sin a)=s+xi+yj+zk,\quad
s=\cos^2a,\quad x=y=\cos a\sin a,\quad z=\sin^2a .
$$

Reversing both directed axes gives the same planar block. Exchanging their order changes the sign of $z$ and is visible in the skew part of $A$. Compare with a single-axis rotor $p=s+ui+vj$ that has the same terminal polar angle and is restricted to the reference plane. Write $\rho^2=x^2+y^2+z^2=u^2+v^2$, $w=(x,y)^{\mathsf T}$ and $h=(u,v)^{\mathsf T}$. With $J$ the positive quarter-turn in the plane, the blocks are

$$
A_q=(1-2\rho^2)I_2+2ww^{\mathsf T}+2szJ,\qquad
A_p=(1-2\rho^2)I_2+2hh^{\mathsf T}.
$$

The symmetric and skew parts are Frobenius-orthogonal. The least $\|ww^{\mathsf T}-hh^{\mathsf T}\|_F^2$ is $z^4$, attained by making $h$ parallel to $w$. Therefore the minimum Euclidean gap between the four $\kappa$ reports is $|z|\sqrt{z^2+2s^2}$. Half of this gap is the first radius allowing a common noisy report. If the single axis can point in any direction, choosing the axis of $q$ gives identical attitudes at the same polar angle.

By the frozen statement of classical RH [@thm-ou-ch03-imported-rh], write a nontrivial zeta zero as $\rho=1/2+i\gamma$, with $\gamma>0$. Define the observation angle by $a=2\arctan(1/(2\gamma))$. As $\gamma$ increases the minimum gap for the planar single axis is asymptotic to $\sqrt2/\gamma^2$. With exact planar data, the supplemental reports have a reflection threshold asymptotic to $\sqrt2/\gamma$. These comparisons use terminal rotor data. A proper-time comparison also requires a spacetime metric and a speed profile.

### Sharp inverse bound for noisy planar reports {#ou-fiber-planar-comparison-inverse}

Write the spinor coordinates as $w=s+\mathrm{i}z$, $v=x+\mathrm{i}y$. On a planar vector with complex coordinate $\zeta$, the block acts as $A\zeta=w^2\zeta+v^2\bar\zeta$. The global rotor sign changes both coordinates. Conjugation by $k$ changes the sign of $v$. Thus the squared chord distance between their comparison classes is $X=x_++x_-$, where $x_+=\min_\pm|w\pm w'|^2$ and $x_-=\min_\pm|v\pm v'|^2$. It ranges from $0$ to $2$.

Put $r=\|A-A'\|_F$ and $S=|w|^2+|w'|^2$. Multiplication by a complex coefficient and conjugation followed by multiplication are Frobenius-orthogonal. Factoring the two differences of squares gives

$$
\frac{r^2}{2}=x_+(2S-x_+)+x_-(4-2S-x_-),\qquad
x_+\le S\le 2-x_- .
$$

After exchanging the two coordinate pairs if needed, take $x_+\ge x_-$. The right side is minimized over $S$ at $S=x_+$. With $X$ fixed it becomes $X^2+4(1-X)x_-+2x_-^2$ on $0\le x_-\le X/2$. Its minimizer is $x_-=\max(0,X-1)$. For equality, choose $|w|=|w'|=\sqrt{x_+/2}$ with $w'=\mathrm{i}w$. Choose $|v|=|v'|=\sqrt{(2-x_+)/2}$ with relative phase having cosine $1-x_-/(2-x_+)$. The sharp minimum at squared distance $X$ is therefore

$$
r_{\min}^2(X)=
\begin{cases}
2X^2, & 0\le X\le 1,\\
4-2(2-X)^2, & 1\le X\le 2 .
\end{cases}
$$

Two states can share a four-channel $\kappa$ report corrupted on each state by joint Euclidean noise of size at most $\varepsilon$ exactly when $r\le4\varepsilon$. For small $\varepsilon$, the largest compatible chord distance is $2^{3/4}\sqrt{\varepsilon}$. This square-root dependence persists at any fixed principal angle $\theta\in(0,\pi)$. For small $t>0$ use $w=w'=\cos(\theta/2)+\mathrm{i}\sqrt{\sin^2(\theta/2)-t^2}$, $v=t$, and $v'=\mathrm{i}t$. These states have the same angle, $X=2t^2$, and $r=\sqrt2 X$. The angle may in particular be fixed by an RH ordinate.

If all four coordinate magnitudes $|w|,|w'|,|v|,|v'|$ are at least $m>0$, the larger signed distance in each coordinate pair is at least $\sqrt2m$. Factoring the differences of squares then gives $\sqrt X\le r/(2m)$. The linear coefficient is sharp for $0<m\le1/\sqrt2$ by taking $w=w'=\sqrt{1-m^2}$, $v=m$, $v'=\mathrm{i}m$.

See also [Hopf fiber clocks](appendix-a-hopf-fiber-clocks.md#ou-fiber-planar-navigation).
