# Physical overlap folds and conditioning

## Radial splitting and endpoint asymptotics of the negative-product fibre boundary

`ARGUED` The negative-product branch of the ordered overlap fibre is governed by the odds equation
$$
F_{u,v}(X)=4X+\frac{uv}{X}+\frac{(u-v)^2X}{(X+u)(X+v)}=2,\qquad u=\frac p{1-p},\quad v=\frac q{1-q},\quad X>0.
$$
The loss of inverse conditioning along its entire multiplicity boundary has square-root order. At the symmetric point the boundary has explicit quadratic curvature, and at the ordered endpoint $q\downarrow0$ the leading deviation from $p=2/3$ has fractional order $q^{2/3}$.

Fix an odds ratio $k>0$ and set $(u,v)=\lambda(k,1)$, $X=\lambda R$. The equation becomes $\lambda H_k(R)=2$, where
$$
H_k(R)=4R+\frac{k}{R}+\frac{(k-1)^2R}{(R+k)(R+1)}.
$$
For all positive odds the previously established strict convexity follows from the exact identity
$$
F_{XX}=\frac{2uv}{X^3}+2(u-v)\left(\frac{u}{(X+u)^3}-\frac{v}{(X+v)^3}\right)>0.
$$
For example when $u\ge v$, $v(u-v)/(X+v)^3<uv/X^3$. Interchanging $u,v$ gives the other case. The function diverges at both ends of $X>0$. There is therefore a unique minimizer $R_*(k)$ of $H_k$, and $H_k''(R_*)>0$. The implicit function theorem applied to $H_k'=0$ shows that $R_*(k)$ and the radial threshold $\lambda_*=2/H_k(R_*)$ are analytic for every $k>0$.

For $\epsilon=\lambda_*-\lambda\downarrow0$, the two roots satisfy
$$
R_\pm=R_*\pm\frac{2\sqrt\epsilon}{\lambda_*\sqrt{H_k''(R_*)}}+O(\epsilon),\qquad R_+-R_-=\frac{4\sqrt\epsilon}{\lambda_*\sqrt{H_k''(R_*)}}+O(\epsilon^{3/2}).
$$
Indeed write $H_k(R)-H_k(R_*)=(R-R_*)^2 B(R)$ with analytic $B$ and $B(R_*)=H_k''(R_*)/2>0$. The local analytic coordinate $(R-R_*)\sqrt{B(R)}$ has nonzero derivative. Set it equal to either sign of $\sqrt{2/\lambda-2/\lambda_*}$ and invert analytically. The resulting even terms cancel in the difference of the two roots. Strict convexity and divergence ensure that the two roots approach the unique minimizer.

To measure the conditioning of the unit preparations, put $\Pi=1/[(1+u)(1+v)]$, $a=\Pi u/2$, $b=\Pi v/2$, $c=(p+q)/2$ and $r=\Pi\lambda R/2$. Use the canonical representative with $w,x,z>0$ and $y<0$,
$$
Q(\lambda,R)=\left(\sqrt{c+r},\sqrt{(a+r)(b+r)/r},-\sqrt{r(r+b)/(r+a)},\sqrt{r(r+a)/(r+b)}\right).
$$
The exact norm identity is $\|Q\|^2=1-\Pi+\Pi\lambda H_k(R)/2$, and its products satisfy $xy=-r-b$, $xz=r+a$, $yz=-r$. On both solution branches these give the unit norm and prescribed overlaps $p,q,pq$. At fixed $\lambda_*$, $Q\cdot Q_R=0$ at $R_*$ by the norm identity and stationarity. Moreover $Q_{R,0}=\Pi\lambda_*/(4\sqrt{c+r})>0$ there. Thus with $d_{\rm proj}(Q_1,Q_2)=\sqrt{1-(Q_1\cdot Q_2)^2}$,
$$
\lim_{\epsilon\downarrow0}\frac{d_{\rm proj}(Q_+,Q_-)}{\sqrt\epsilon}=\frac{4\|Q_R(\lambda_*,R_*)\|}{\lambda_*\sqrt{H_k''(R_*)}}>0.
$$
The distance from either branch to the fold preparation has half this leading coefficient. Here the Euclidean chord has the stated first-order expansion by analyticity of $Q$ and the root expansion. Multiplying the Euclidean chord by $\sqrt{(1+Q_1\cdot Q_2)/2}$ gives the projective chord and does not change the coefficient at the coalescence. The ordered overlap pair is $(p,q)=(k\lambda/(1+k\lambda),\lambda/(1+\lambda))$ and both components have strictly positive derivative in $\lambda$. Its displacement from the fold pair is of order $\epsilon$. A continuous selection of either negative-product branch therefore cannot be locally Hölder of exponent greater than $1/2$ with respect to the overlap pair at the fold. The fixed scalar mount proved regular on the entire fold below gives the same inverse-conditioning estimate on strictly regular physical neighborhoods of every fold point.

At balanced odds write $u=s e^\eta$, $v=s e^{-\eta}$ and $X=s z$. The homogeneous function is $F=s H(z,\eta)$ with
$$
H(z,\eta)=4z+1/z+\frac{4z\sinh^2\eta}{z^2+2z\cosh\eta+1}.
$$
At $\eta=0$ its unique minimizer is $z=1/2$ and $H_{zz}=16$. The analytic minimizer is even by uniqueness and symmetry. The expansion $H=H_0+A\eta^2+B\eta^4+O(\eta^6)$ has
$$
H_0=4z+1/z,\quad A=4z/(z+1)^2,\quad B=A\bigl(1/3-z/(z+1)^2\bigr).
$$
The minimizer equation and substitution into this series give
$$
z_*(\eta)=1/2-\eta^2/27+O(\eta^4),\qquad m(\eta)=4+(8/9)\eta^2+(64/729)\eta^4+O(\eta^6).
$$
For example the quadratic minimizer shift is $-A'(1/2)/16=-1/27$, and the fourth-order minimum coefficient is $B(1/2)+A'(1/2)(-1/27)+8/27^2=64/729$. The threshold $s_*=2/m(\eta)$ has expansion $1/2-\eta^2/9+10\eta^4/729+O(\eta^6)$. Transforming to overlaps gives $p+q=2/3-2\eta^2/81+O(\eta^4)$ and $p-q=4\eta/9+O(\eta^3)$. In particular the local multiplicity boundary has the exact expansion
$$
p+q=\frac23-\frac18(p-q)^2+O((p-q)^4).
$$
Its tangent at $(1/3,1/3)$ is $p+q=2/3$ and its second derivative as a function of the difference coordinate equals $-1/4$. The previously studied mount $m=(0,1,0,-1)/\sqrt2$ has strictly regular arcs at this point, so regularity extends to a segment of this analytic fold and its nearby radial pairs.

For the ordered half $p\ge q$, fix $0<v<1/2$ and increase $u\ge v$. The exact derivative
$$
\partial_u F=\frac vX+\frac{X(u-v)(2X+u+v)}{(X+u)^2(X+v)}>0
$$
shows that the minimized value is strictly increasing in $u$, by comparison of the two functions at the minimizer for the larger $u$. The minimum is continuous since the divergent terms $4X+uv/X$ provide a uniform compact positive sublevel interval on compact positive parameter sets. At $u=v$ the minimum equals $4v<2$. It diverges as $u$ grows because $F\ge4\sqrt{uv}$. There is exactly one threshold $u_*(v)>v$. For $v\ge1/2$ and $u\ge v$ the same lower bound leaves only the balanced fold at $u=v=1/2$.

To examine the endpoint set $v=h^3$, $X=z h^2$ with $h>0$. The exact rescaled expression extends analytically to $h=0$ near positive $u,z$,
$$
\begin{aligned}
K(u,z,h)&=4zh^2+uh/z+\frac{(u-h^3)^2 z}{(u+zh^2)(z+h)}\\
&=u+h^2(3z+u/z^2)+h^3(-1-u/z^3)+O(h^4).
\end{aligned}
$$
Here the constant and linear terms in $K_z$ vanish identically. Hence $K_z/h^2$ extends analytically with expansion $3-2u/z^3+3hu/z^4+O(h^2)$. The endpoint equations $K=2$, $K_z/h^2=0$ have solution $u=2$, $z=z_0=(4/3)^{1/3}$ at $h=0$. Their Jacobian in $(u,z)$ there is
$$
\begin{pmatrix}1&0\\-2/z_0^3&12/z_0^4\end{pmatrix},
$$
which is invertible. The analytic implicit function theorem gives $u(h),z(h)$. For small positive $h$ the stationary point $X=z(h)h^2>0$ is the unique minimum by strict convexity, so these equations select the actual ordered threshold. Its first-order shift in $u$ vanishes. The $h^2$ coefficient is $-(3z_0+2/z_0^2)=-9z_0/2$. The derivative in $z$ of this coefficient vanishes at $z_0$, so the $h^3$ term is $1+2/z_0^3=5/2$. Therefore
$$
u_*(h^3)=2-(9/2)z_0h^2+(5/2)h^3+O(h^4),
$$
$$
p_*(q)=\frac23-\frac12(4/3)^{1/3}q^{2/3}+\frac5{18}q+O(q^{4/3}),\qquad q\downarrow0.
$$
The derivative with respect to $q$ tends to negative infinity by the analytic $h$ parametrization. The other endpoint follows from exchange of $p,q$.

The fractional-order boundary has actual regular preparations near this ordered endpoint. Along it $\Pi\to1/3$, $a\to1/3$, $b=O(h^3)$ and $r\sim z_0h^2/6$, so the canonical preparation tends to $Q_0=(1,1,0,1)/\sqrt3$. Its successive canonical vertices $B_0,C_0$ have limiting overlaps $(p,q,d)=(2/3,0,0)$. The same mount $m=(0,1,0,-1)/\sqrt2$ gives heights $(0,1/\sqrt6,1/\sqrt6)$. On the first and direct minor arcs, each with first height zero and normal angle at most $\pi/2$, the scalar-height profile is monotone up to the other height. Their maximum squared height is $1/6$. On the middle quarter arc the scalar height is $(\cos t+\sin t)/\sqrt6$ and the maximum square is $1/3$. These bounds are strictly below $1/2$, so continuity of normalized chords preserves the regular belt near the limiting geometry. For every sufficiently small positive $q$ there is consequently a strictly regular physical neighborhood of the corresponding fold and its two radial branches. Reversal transports this statement to the other endpoint.

`CERT` The exact replay `native-global-negative-fibre-fold-boundary.py` and independent supplementary symbolic checks verify the convex derivative identity, homogeneous norm and overlap identities, balanced coefficients, endpoint series and limiting Jacobian, as well as the limiting mounted heights and overlaps. Both checks succeeded. The conditioning and boundary expansions follow from the stated analytic inverse-function arguments.

### One fixed regular scalar mount along the entire fold

`CERT` The mount $M=(0,1,0,-1)/\sqrt2$ gives strictly regular prescribed arcs everywhere on the negative-product multiplicity boundary. For the canonical representative above introduce the positive raw ratios
$$
\ell=-y/x=\frac r{r+a},\qquad m=z/x=\frac r{r+b},\qquad A_0=a/r=(1-\ell)/\ell,\quad B_0=b/r=(1-m)/m.
$$
The stationary point of the negative-product norm equation at fixed overlaps satisfies
$$
0=4-ab/r^2+\frac{(a-b)^2(ab-r^2)}{(r+a)^2(r+b)^2}.
$$
Equivalently $(A_0B_0-1)[1-((A_0-B_0)/((A_0+1)(B_0+1)))^2]=3$. Substitute the raw ratios and write $s=\ell+m$, $t=m-\ell$. The two expressions $A_0 B_0-1$ and $(A_0-B_0)/[(1+A_0)(1+B_0)]$ become $(1-s)/(\ell m)$ and $t$. Consequently
$$
4(1-s)(1-t^2)=3(s^2-t^2).
$$
Since $\ell,m\in(0,1)$, we have $|t|<1$ and $s^2-t^2=4\ell m>0$, so $s<1$. The polynomial $3s^2+4(1-t^2)s+t^2-4$ increases strictly in $s>0$ and vanishes at the folded direction. At $s=2/3$ it equals $-5t^2/3\le0$. Thus every strict negative-product fold lies in $2/3\le\ell+m<1$.

Use the raw homogeneous direction $(X,Y,Z)=(1,-\ell,m)$ with associated quantities
$$
D=1+\ell^2+m^2,\quad A=D+\ell-m+\ell m,\quad B=D-\ell+m+\ell m,\quad N=D-\ell-m+3\ell m,\quad E=A+B-N.
$$
The joining identities give $x^2=N/(AB)$, $p=1-N/B$, $q=1-N/A$, and $1-d=NE/(AB)$. Put $a_1=1-m$, $b_1=\ell+m$, $c_1=1-\ell$. The three mounted heights are $(x/\sqrt2)(a_1,b_1,c_1)$. For a prescribed minor normal arc with overlap $P$ and endpoint heights $h_0,h_1$, the squared scalar amplitude of its full containing normal circle is
$$
J=\frac{h_0^2+h_1^2-2P h_0h_1}{1-P^2}.
$$
If this amplitude is less than $1/2$, the entire normal circle remains inside the regular height belt. Substitution gives the exact expressions
$$
1-2J_{AB}=\frac{P_1}{A(2B-N)},\quad 1-2J_{BC}=\frac{P_2}{B(2A-N)},\quad 1-2J_{AC}=\frac{P_3}{E(2AB-NE)},
$$
$$
\begin{aligned}
P_1&=A(2B-N)-B(a_1-b_1)^2-2Na_1b_1,\\
P_2&=B(2A-N)-A(b_1-c_1)^2-2Nb_1c_1,\\
P_3&=E(2AB-NE)-AB(a_1-c_1)^2-2NEa_1c_1.
\end{aligned}
$$
At every strict fold the original joining conditions give $A,B,N,E>0$. The remaining factors are positive since $2B-N=B(1+p)$, $2A-N=A(1+q)$ and $2AB-NE=AB(1+d)$.

The three numerators are positive on the entire larger closed region $\ell,m\ge0$, $2/3\le \ell+m\le1$. Parametrize it by $s=(2+U)/3$, $\ell=sV$, $m=s(1-V)$ for $U,V\in[0,1]$. Given a resulting polynomial $P(U,V)=\sum q_{ij}U^iV^j$ of bidegree $(n,k)$, its tensor Bernstein coefficients are
$$
\beta_{ab}=\sum_{i=0}^a\sum_{j=0}^b q_{ij}\frac{\binom ai\binom bj}{\binom ni\binom kj},\qquad 0\le a\le n,\quad 0\le b\le k.
$$
The corresponding Bernstein basis functions are nonnegative and sum to one on the unit square. Each numerator is consequently bounded below by the least of its Bernstein coefficients. Exact rational computation without subdivision gives

| Numerator | Bidegree | Positive coefficients | Minimum coefficient |
|---|---:|---:|---:|
| $P_1$ | $(4,4)$ | 25 | $14/27$ |
| $P_2$ | $(4,4)$ | 25 | $14/27$ |
| $P_3$ | $(6,6)$ | 49 | $133/81$ |

The independent replay `native-global-negative-fibre-fold-regularity.py` confirms all coefficients and rational amplitude identities. A separate exact check reconstructs each numerator by expanding its Bernstein basis representation. Thus all three amplitudes are strictly below $1/2$ at every strict fold under the same original fixed mount. Continuity at each fold keeps both nearby radial solution branches strictly regular. This proves the physical square-root inverse-conditioning law on the complete negative-product multiplicity boundary, including the balanced and endpoint neighborhoods above.
