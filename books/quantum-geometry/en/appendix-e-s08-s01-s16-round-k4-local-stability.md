# E.8.1.16 Local stability of the shared edge {#sec-appe-round-k4-local-stability}

**Manual derivation.** Normalize the shared-edge gain to $g_{01}=1$, fix $x_0=1$, and write $W=x_1$ for the potential at the other end of the shared edge. On page $i$, maximize the minimum of the five private edge cosines over the two private points and call the result $F_i(W)$. The book's best height at $W$ is therefore $B(W)=\min(\operatorname{Re}W,F_1(W),\ldots,F_m(W))$. Let $r=r(e)$ be the sharp pinned radius at defect $e$, and put $u=\cos r$. A page is active if $F_i(1)=u$. Consider finite books with $B(1)=u$. The pinned endpoint is a strict local optimum if $B(W)<u$ at every other $W$ in some neighborhood of $1$. In terms of error, the best fitting radius strictly increases at each such $W$. [The sharp pinned bound and the global page count](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

At each fixed $e_b\le e<\pi$, the least number of active pages in a book with a strict local optimum is four. With at most three active pages, even two opposite oriented axes leave a common equator along which to look for improvement. The critical four-page construction tilts two nearly opposite pairs of axes toward different poles. In every direction one of the pages then rules out a fit of radius $r$. For $\pi/2\le e<e_b$ and at $e=\pi$, every finite book with pinned radius $r$ at $W=1$ admits strict improvements arbitrarily close to $1$. Global attainment also requires control of more distant shared potentials.

## Active pages and first-order improvement

First suppose $\pi/2\le e<\pi$. Put $K=\cos(e/2)$, $H=\sin(e/2)$, $j=u/K=\sin(r/2)$, and $h=\cos(r/2)$, so that $u=1-2j^2$. The critical angle $e_b$ satisfies $d_{\min}(e_b)=-u(e_b)$, where $d_{\min}(e)=(1+3\cos e)/(1-\cos e)$. The pinned equality conditions put the relative centers of an active page in the form

$$
 P=K+HU,\quad Q=K-HU,\quad S=-K+HV,\quad T=-K-HV,
 \qquad U\cdot V\ge d_{\min}(e).
$$

Here $U,V$ are unit imaginary quaternions. The four center cosines compare $y$ with $P,WQ$ and $z$ with $S,WT$. The fifth is $y\cdot z$. Conversely, give the three spokes unit gain and assign $QP^{-1},PS^{-1},ST^{-1}$ to $12,23,31$. This realizes the specified comparisons with private potentials $yP^{-1},zS^{-1}$. Two face cosines equal $\cos e$, and the other two equal $-K^2+H^2U\cdot V\ge\cos e$. Thus the page has defect exactly $e$.

For $U\ne V$, take orthogonal unit axes $I,I'$ with $U=DI+EI'$ and $V=-DI+EI'$, where $D,E>0$ and $D^2+E^2=1$. Here $d_{\min}>-1$ rules out $U=-V$. Write $N=II'$. The two optimal pinned pairs are $y_0=j\pm hN,\ z_0=-j\pm hN$, with matching signs. Set $W=\exp(vt)$ for a unit imaginary $t$. Tangential moves of the private points can equalize the first variations of the five cosines. Choosing the better of the two pinned pairs gives the common variation per unit $v$

$$
 \frac{2H[jD(t\cdot I)+hE|t\cdot I|]}{4+K/j}.
$$

Call a page constrained if $D\ge h$, or equivalently $U\cdot V\le-u$. Such a page improves at first order along $t\cdot I>0$. Every other nonaxial page improves at first order when $t\cdot I\ne0$, since $hE>jD$. If $U=V$, the common imaginary part of an optimal pinned pair can point in any direction perpendicular to $U$. Choose it along $-t\times U$ to obtain first-order improvement off the two poles of $U$. Thus for $\pi/2\le e<e_b$, when $d_{\min}>-u$, one direction can avoid the exceptional great circles and poles of all the active pages.

## Second-order improvement on the equator and the three-page bound

Suppose $e_b\le e<\pi$. On the equator of a nonaxial page, write $t=pI'+qN$ with $p^2+q^2=1$. Put $l=\sin(v/2)$ and $\gamma=\cos(v/2)$. Left multiplication by $W^{-1/2}$ gives pair means $\gamma K-lHtU$ and $-\gamma K-lHtV$, with half-differences $\gamma HU-lKt$ and $\gamma HV+lKt$. Start at $y_0=j-hN,\ z_0=-j-hN$ and use the following tangent vectors in coordinates $(1,I,I',N)$.

$$
\begin{aligned}
 \mu&=jH/K,\qquad x=(H/K)(hD-jE)p,\\
 m&=-\mu q/D,\qquad L=(-Khq/H-Em)/D,\\
 Y&=(x,L,m,jx/h),\qquad Z=(x,L,-m,-jx/h).
\end{aligned}
$$

Normalize $y_0+lY$ and $z_0+lZ$ to get unit paths. The real component $x$ cancels the first-order changes against the two means, and $U\cdot Y=-Khq/H$, $V\cdot Z=Khq/H$ cancel the changes against the half-differences. The mutual cosine also has zero first variation.

Give the four center cosines weight $j/K$ each and the mutual cosine weight $1$. At the unmoved centers this weighted sum is $1+2j^2-|y-z-2j|^2/2$ for all unit points $y,z$. Along the unit paths, $\gamma=1-l^2/2+O(l^4)$ in the two means contributes $-2j^2$. The remaining contribution from moving the centers comes from $-lHtU,-lHtV$. The coefficient of $l^2$ is

$$
 -2j^2-\frac{|Y-Z|^2}{2}-2\mu[(tU)\cdot Y+(tV)\cdot Z]
 =C_p p^2+C_q q^2 .
$$

Multiplication gives $tU=-Ep-EqI+DqI'-DpN$ and $tV=-Ep-EqI-DqI'+DpN$. Substitution yields

$$
\begin{aligned}
 G(E)&=(hD-jE)\big[(2+j^2/h^2)E+(j/h)D\big],\\
 C_p&=2[(H/K)^2jG(E)-j^2],\\
 C_q&=2(\mu^2-j^2D^2-2jhED)/D^2 .
\end{aligned}
$$

At $e_b$ one has $Hj=K$. Both $j$ and $H/K$ increase with $e$, so $\mu\ge1$. Since $j^2<1/2$, $jh\le1/2$ and $2ED\le1$, every nonaxial page has $C_q>0$. For a constrained page $0<E\le j$, and

$$
 G(E)=j[1-(3+j^2/h^2)E^2]+2hE\sqrt{1-E^2}.
$$

Both terms are concave on $[0,j]$, so the minimum is attained at an endpoint. The endpoint values are $j$ and $ju(3+j^2/h^2)$. Multiplying the first by $(H/K)^2$ gives more than $j$. The critical root bracket $3/10<u(e_b)<301/1000$ gives $u<1/3$, so $(H/K)^2u=j^2/u-u>2/3$. The second endpoint value also exceeds $j$ after multiplication by $(H/K)^2$. Hence $C_p>0$ on a constrained page.

The four center cosines have independent tangent variations. Adding tangent corrections of order $l^2$ before normalization changes their quadratic coefficients independently, and the pinned weighted identity leaves the weighted sum of all five coefficients unchanged. Thus all five coefficients can be set to $(C_p p^2+C_q q^2)/(1+4j/K)$. If this value is positive, the resulting unit private points give five actual cosines strictly above $u$. Every constrained page therefore improves along its entire equator, and every nonaxial page improves at least along its own $t=N$.

If all the active pages are constrained and there are at most three, solve $t'\cdot I_i=1$ and normalize when the axes are independent. When the axes are dependent, their span has dimension at most two, so take a common perpendicular. With one constrained axis or two nonopposite constrained axes, avoid the exceptional sets of the other pages in the common open hemispheres. With no constrained page, avoid the finitely many exceptional great circles and poles. This leaves two opposite constrained axes and a possible third, unconstrained page. The common equator can avoid the third page's poles or its intersections with a different exceptional great circle. If its exceptional great circle is the common equator, take that page's $t=N$. The shared edge and the inactive pages have strict slack at $W=1$. Since the book is finite, every sufficiently small positive displacement along the chosen ray strictly improves the whole fit. The same slack argument applies in the subcritical case above.

## Four frames at the critical angle

At $e=e_b$, set $D=h$ and $E=j$, so $U\cdot V=-u=d_{\min}$. In a common right-handed imaginary basis, write $I=-a,\ I'=b$. Put $d_0=1/50$, $s=\sqrt{1-d_0^2}$, $C=72/97$ and $S_0=65/97$. Take the four ordered orthonormal pairs $(a,b)$

$$
\begin{aligned}
 &((s,0,d_0),\,(-Cd_0,S_0,Cs)),\\
 &((-s,0,d_0),\,(Cd_0,-S_0,Cs)),\\
 &((0,s,-d_0),\,(-S_0,Cd_0,Cs)),\\
 &((0,-s,-d_0),\,(S_0,-Cd_0,Cs)).
\end{aligned}
$$

On each page and for each unit direction $t$, put $c=a\cdot t$, $p=b\cdot t$, $q=N\cdot t$, and write

$$
 \kappa=\frac{1-u^2}{5-u^2},\qquad Q_0=q^2-p^2-\kappa c^2.
$$

Every $t$ has a page with $c>0$ and $Q_0<0$. To see this, write $X=|t_x|$, $Y=|t_y|$, $Z=t_z$. Select one frame from each pair using the sign of $t_x$ or $t_y$, with either sign allowed at zero. Let $\epsilon$ be the product of the two signs, and put $A_*=C^2-S_0^2=959/9409$ and $B_*=4CS_0$. The selected coordinates are $c_x=sX+d_0Z$, $c_y=sY-d_0Z$. Set $V_0=sZ-d_0X$, $W_0=sZ+d_0Y$. Taking projections gives

$$
\begin{aligned}
 Q_x&=A_*(Y^2-V_0^2)-B_*\epsilon YV_0-\kappa c_x^2,\\
 Q_y&=A_*(X^2-W_0^2)+B_*\epsilon XW_0-\kappa c_y^2 .
\end{aligned}
$$

For example, at the north pole the first pair gives $c_x=d_0$ and $Q_x=-A_*s^2-\kappa d_0^2<0$. When $X+Y>0$, the identities $c_x^2+V_0^2=X^2+Z^2$ and $c_y^2+W_0^2=Y^2+Z^2$ give the weighted average

$$
 \frac{XQ_x+YQ_y}{X+Y}
 =B_*\epsilon d_0XY-A_*[(X-Y)^2+Z^2]
 -(\kappa-A_*)\frac{Xc_x^2+Yc_y^2}{X+Y}.
$$

The last weighted square is at least $s^2XY/2-d_0^2Z^2$, by $(v+w)^2\ge v^2/2-w^2$ and $(X^3+Y^3)/(X+Y)\ge XY$. The bound $u<301/1000$ gives $37/200<\kappa<1/5$, while $101/1000<A_*<102/1000$ and $B_*<2$. Since $(\kappa-A_*)s^2/2>B_*d_0$ and $A_*>(\kappa-A_*)d_0^2$, the average is strictly negative. This gives the required page if both $c$ coordinates are positive.

If $c_y\le0$, then $Y\le d_0Z/s$ and $c_x>0$. Using $\kappa>A_*$ and $c_x^2+V_0^2=X^2+Z^2$ gives

$$
 Q_x\le -A_*(X^2+Z^2)+A_*Y^2+B_*Y\sqrt{X^2+Z^2}<0 .
$$

The strict inequality follows from $A_*[1-(d_0/s)^2]>B_*d_0/s$. If $c_x\le0$, exchange $X,Y$ and reverse $Z$ to obtain the same estimate for $Q_y$. This covers both poles as well.

## A local obstruction from weighted centers

Put $w=l/\gamma=\tan(v/2)$, $\beta=h/j$, $\lambda=H/K$, and $t=-cI+pI'+qN$. In the symmetric frame, divide the four centers by $K\gamma$. Their pair means are $A+B,A-B$, with half-differences $D_1,D_2$, where

$$
\begin{aligned}
 A&=\lambda E w(p,q,0,c),\\
 B&=(1-\lambda Dwc,0,-\lambda Dwq,\lambda Dwp),\\
 D_1&=(0,\lambda D+wc,\lambda E-wp,-wq),\\
 D_2&=(0,-\lambda D-wc,\lambda E+wp,wq).
\end{aligned}
$$

On a critical page $\lambda D=\beta$ and $\lambda E=1$. Take $\nu=-m_*wp$, $m_*=1+\beta^{-2}$ and $\alpha=-wq/(\beta+wc)$, and form

$$
 M=(1+\nu)(A+B)+\alpha D_1,\qquad
 M'=(1-\nu)(A-B)-\alpha D_2 .
$$

For sufficiently small $w$, $|\nu|+|\alpha|<1$. The four scaled centers thus have positive weights summing to $2$. If the four original cosines are at least $u$, then $(y\cdot M+z\cdot M')/2\ge j/\gamma$.

Write $A'=(M+M')/2$ and $B'=(M-M')/2$. For $y\cdot z\ge u$, the half-sum and half-difference of $y,z$ are perpendicular, with lengths $\sqrt{1-\eta^2}$ and $\eta$, where $0\le\eta\le j$. At fixed $\eta$, maximizing the weighted average over the two orthonormal directions gives the sum of the singular values of the columns $\sqrt{1-\eta^2}A'$ and $\eta B'$. Its square is

$$
 (1-\eta^2)|A'|^2+\eta^2|B'|^2+
 2\eta\sqrt{1-\eta^2}|A'\wedge B'|.
$$

At $w=0$, $A'=0$ and $B'=1$, so $|B'|>|A'|$ for small displacements. Since $j^2<1/2$, the square increases on $0\le\eta\le j$. Comparing its value at $\eta=j$ with $(j/\gamma)^2$ shows that all five cosines can reach $u$ only if

$$
 \Delta=1+w^2-\beta^2|A'|^2-|B'|^2-2\beta|A'\wedge B'|\le0 .
$$

Expand at $c>0$. From $A'=A+\nu B+\alpha(D_1-D_2)/2$ and $B'=B+\nu A+\alpha(D_1+D_2)/2$,

$$
\begin{aligned}
 A'/w&=((1-m_*)p,0,0,c)\\
 &\quad+w(m_*\beta cp,0,(m_*\beta+\beta^{-1})pq,
                         -m_*\beta p^2+\beta^{-1}q^2)+O(w^2),\\
 |B'|^2&=1-2\beta wc\\
 &\quad+w^2[\beta^2c^2+(\beta^2-2m_*)p^2+
                            (\beta+\beta^{-1})^2q^2]+O(w^3).
\end{aligned}
$$

At $w=0$, $(A'/w)\wedge B'$ has just its $N,1$ component $c$. The real component of $B'$ is $1-\beta wc+O(w^2)$ and its $N$ component is $\beta wp+O(w^2)$. Thus the first-order coefficient of the $N,1$ component is $-\beta(c^2+p^2)+q^2/\beta$, which is also the first-order coefficient of the wedge norm. Substitution gives

$$
\begin{aligned}
 \Delta
 &=w^2\{1+[2m_*+\beta^2(2m_*-m_*^2)]p^2
                      -(4+\beta^2+\beta^{-2})q^2\}+O(w^3)\\
 &=-Q_0w^2/\kappa+O(w^3).
\end{aligned}
$$

The last step uses $c^2+p^2+q^2=1$ and $3+\beta^2+\beta^{-2}=1/\kappa$. Every direction has a page with both $c$ and $-Q_0$ positive. The maximum over the pages of the smaller of these two numbers is a continuous positive function on the sphere, so it has a positive minimum. The expansion is uniform when $c$ has a positive lower bound, since the zeroth-order wedge norm is $c$. For every sufficiently small $w>0$, each direction therefore has a page with $\Delta>0$. Its five private cosines cannot all reach $u$. Compactness of the private point space gives a best height strictly below $u$ on that page. The four critical pages give a strict local optimum.

## Above the critical angle and at the endpoint

For each fixed $e_b<e<\pi$, take $D=\sqrt{(1-d_{\min})/2}$ and $E=\sqrt{(1+d_{\min})/2}$, so $D>\beta E$. Take the four axes $a=-I$ to be the vertices of an inscribed regular tetrahedron and choose any unit $I'$ perpendicular to $I$ on each page. Its inradius is $1/3$, so every direction has a page with $c\ge1/3$. Use the same weighted bound with $\nu=0$ and $\alpha=-\lambda E wq/(\lambda D+wc)$. Then

$$
 A'=\lambda Ew(p,0,0,c)+O(w^2),\qquad
 |B'|^2=1-2\lambda Dwc+O(w^2).
$$

Thus $\Delta=2\lambda w(Dc-\beta E|c|)+O(w^2)$. At fixed $e$ the remainder is uniform on the direction sphere because $\lambda D>0$ and the vector norm preserves the error estimate. On the selected page the linear coefficient has a positive uniform lower bound. These four pages also give a strict local optimum.

At $e=\pi$ the sharp pinned radius is $\pi/2$, with threshold $u=0$. Antipodality of a center pair specifies at most one $W$, for example by $WQ=-P$. There are finitely many pages, so a sufficiently small punctured neighborhood excludes all these points. For any $W$ there, on each page write the pair means as $a n_1,b n_2$ with $a,b>0$ and $n_1,n_2$ unit. Denote the half-differences by $V_1,V_2$. Choose a unit vector $k$ orthogonal to $V_1,V_2,n_1-n_2$, with its sign chosen so that $k\cdot n_1=k\cdot n_2\ge0$. For small $x>0$ take

$$
 y=(x/a)n_1+\rho k,\qquad z=(x/b)n_2+\rho' k ,
$$

where $\rho,\rho'>0$ make the points unit. Each $n_i$ is perpendicular to its own half-difference, so each center cosine is at least $x$. Both private points tend to $k$ as $x$ decreases to zero, so the mutual cosine is strictly positive as well. The shared cosine is positive near $1$. If $B(1)=0$, every sufficiently small nonzero displacement therefore strictly improves the whole fit.

The critical four-page construction gives a strict local optimum near $W=1$. At more distant potentials the cap coverage argument gives strict improvement for every book of four active pages. Whether five, six or seven pages can attain the pinned radius globally at or immediately above the critical angle remains open. [The global page count at the critical angle](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)
