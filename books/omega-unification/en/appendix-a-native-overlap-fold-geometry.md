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

## Sharp local uncertainty diameter at the overlap fold

`ARGUED` Fix any odds ratio $k>0$ on the complete physical negative-product fold. Use the notation $H_k$ and $Q(\lambda,R)$ above, with minimizer $R_*$ and threshold $\lambda_*=2/H_k(R_*)$. Parametrize the two joined branches by the single analytic coordinate $R$ in a fixed sufficiently small neighborhood of $R_*$,
$$
\lambda(R)=2/H_k(R),\qquad Q(R)=Q(\lambda(R),R),\qquad Y(R)=(p(R),q(R))=\left(\frac{k\lambda(R)}{1+k\lambda(R)},\frac{\lambda(R)}{1+\lambda(R)}\right).
$$
The full-fold regularity theorem supplies a common fixed physical scalar mount on this neighborhood. Put $\Delta=R-R_*$, $c=\|Q'(R_*)\|>0$, $H''=H_k''(R_*)>0$, and
$$
L=\max\left(\frac{k}{(1+k\lambda_*)^2},\frac1{(1+\lambda_*)^2}\right),\qquad a=\frac{L\lambda_*^2 H''}{4}>0.
$$
Since $H_k'(R_*)=0$, one has $Q'(R_*)=Q_R(\lambda_*,R_*)$ and
$$
\lambda_*-\lambda(R)=\frac{\lambda_*^2H''}{4}\Delta^2+O(\Delta^3),\qquad \|Y(R)-Y(R_*)\|_\infty=a\Delta^2+O(|\Delta|^3).
$$
Both first derivatives of the overlap components with respect to $\lambda$ are positive, giving the maximum coefficient $L$. For any two parameters $R_1,R_2$ in a shrinking neighborhood of $R_*$, the projective chord distance satisfies the uniform expansion
$$
d_{\rm proj}(Q(R_1),Q(R_2))=(c+o(1))|R_1-R_2|.
$$
Indeed the fundamental theorem of calculus expresses the divided difference of $Q$ as the mean of $Q'$, uniformly tending to $Q'(R_*)$. The projective chord equals the Euclidean chord times $\sqrt{(1+Q(R_1)\cdot Q(R_2))/2}$, whose value tends uniformly to one.

Consider a report exactly centred at $Y(R_*)$, with the independent scalar error budgets $|p-p_*|,|q-q_*|\le\delta$. Define the compatible-state diameter within the given fixed-ratio local negative-product family as the supremum of $d_{\rm proj}$ over compatible pairs. The two overlap functions are strictly monotone on each branch, since $H_k$ is strictly decreasing towards its minimizer and increasing after it, with $\lambda=2/H_k$. For small $\delta$, the compatible parameter interval has endpoints $R_*\pm\sqrt{\delta/a}+O(\delta)$, by the analytic fold inversion. Any compatible state lies between these endpoints. The two endpoints are themselves compatible, so the uniform distance expansion gives the sharp asymptotic
$$
\operatorname{diam}_{\rm overlap}(\delta)\sim\frac{2c}{\sqrt a}\sqrt\delta.
$$
With the branch known, the same argument for its one-sided interval gives leading constant $c/\sqrt a$. At the balanced fold, with errors measured in the common overlap $P=p=q$, the two-sided coefficient is $\sqrt{77}/7$.

Add a calibrated labelled imaginary unit line probe $n$ with the retained laboratory frame. Put $T=\operatorname{Im}(\overline{Q(R_*)}Q'(R_*))$. The unit preparation curve has tangent orthogonal to $Q(R_*)$, so $|T|=c$. For the corresponding line-projector report $P_n(Q)$ its relative quaternion has imaginary part $T\Delta+O(\Delta^2)$. The exact Frobenius line-projector formula $8d_n(1-d_n)$ for the squared difference, where $d_n$ is the squared relative imaginary component orthogonal to $n$, gives
$$
\|P_n(Q(R))-P_n(Q(R_*))\|_F=b_n|\Delta|+O(\Delta^2),\qquad b_n=\sqrt{8(c^2-(T\cdot n)^2)}.
$$
At least two of the three coordinate probes have $b_n>0$. Since $b_i^2+b_j^2+b_k^2=16c^2$, the largest of their three values of $b_n^2$ is at least $16c^2/3$. Choose a resolving probe with $b_n>0$ and add the exact fold-centred projector report with Frobenius error budget $\delta$. Every compatible state then satisfies $|\Delta|\le(\delta/b_n)(1+o(1))$. Conversely the parameters $\Delta=\pm(\delta/b_n)(1-\sqrt\delta)$ are compatible for all sufficiently small $\delta$, since their projector errors are $\delta-\delta^{3/2}+O(\delta^2)$ and their overlap errors are $O(\delta^2)$. Consequently the new diameter obeys
$$
\operatorname{diam}_{\mathrm{overlap+line}}(\delta)\sim\frac{2c}{b_n}\delta.
$$
For the balanced fold the established $r=-yz$ tangent has squared norm $99/7$ and relative imaginary direction $(-5\sqrt7/7,2-3\sqrt7/7,2+3\sqrt7/7)$. A regular change of the local preparation parameter rescales $c$ and $b_n$ equally. The calibrated $j$ probe therefore gives the exact diameter constant $2c/b_j=\sqrt{99/[2(62+12\sqrt7)]}$. Both diameter results concern the specified local fixed-ratio family with a fold-centred report.

`MODEL / ARGUED` With the imported classical RH [@thm-ou-ch03-imported-rh] as input, the complete even corrected arithmetic kernel $K$ has positive paired weights $a_\gamma=2/(\gamma^2+1/4)$ and total mass $M=K(0)>0$. For symmetric jitter law $\nu$ write $\phi(\omega)=\int\cos(\omega x)\,d\nu(x)$ and the spectral smoothing bias
$$
D_\nu(h)=\sum_{\gamma>0}a_\gamma(1-\phi(h\gamma))=M-\int K(hx)\,d\nu(x).
$$
Positive ordinates are counted with multiplicity. Suppose the scalar and optional matrix report errors at the prescribed arithmetic time $\tau$ are calibrated in the independent coefficient-testing model
$$
 e_j(\tau)=\frac1M\sum_{\gamma>0}a_\gamma(1-\phi(h\gamma))\operatorname{Re}(C_{\gamma,j}e^{i\gamma\tau}),\qquad |C_{\gamma,j}|\le1,
$$
$$
 E(\tau)=\frac1M\sum_{\gamma>0}a_\gamma(1-\phi(h\gamma))\operatorname{Re}(C_{\gamma,n}e^{i\gamma\tau}),\qquad \|C_{\gamma,n}\|_F\le1.
$$
The matrix direction is symmetric and the real part is entrywise. The coefficient choices in the two scalar channels and the matrix channel are independent. Let $\delta(h)=D_\nu(h)/M$. The triangle inequalities and positivity of weights and multipliers put the error vector in the product of two real intervals and the symmetric matrix Frobenius ball of radius $\delta(h)$. Conversely for any prescribed real $e$ or symmetric matrix $E$ in its ball, if $\delta(h)>0$ choose all coefficients in that channel to be $(e/\delta(h))e^{-i\gamma\tau}$ or $(E/\delta(h))e^{-i\gamma\tau}$. These have norm at most one and realize the chosen error exactly. At $\delta(h)=0$ every error is zero. Independence therefore makes the error set exactly the product of the two scalar intervals and optional matrix ball, so the sharp deterministic diameter asymptotics apply to this whole calibrated error class.

For any nondegenerate symmetric probability law with finite second moment, put $\mu_1=\mathbb E|X|>0$, $\mu_{1,\log}=\mathbb E(|X|\log|X|)$ with $0\log0=0$, and $\mu_2=\mathbb EX^2$. The library's corrected full-kernel cusp expansion is $K(t)=M+(t/2)\log t+c_0t+R(t)$, $|R(t)|\le2t^2$ for $0<t\le1/2$, $c_0=(\gamma_E-1+\log(2\pi))/2$. Absolute convergence and positive mass also give $|K|\le M$. For $t\ge1/2$ the elementary inequalities $|\log t|\le2t$, $2M\le8Mt^2$ imply
$$
|M-K(t)+(t/2)\log t+c_0t|\le(8M+1+2|c_0|)t^2.
$$
Thus the cusp remainder bound extends globally with $C=\max(2,8M+1+2|c_0|)$. Since $|X|\log|X|$ is integrable under the moment assumption, substitution $t=h|X|$ yields the rigorous general expansion
$$
\left|D_\nu(h)-\left[\frac{h\mu_1}{2}\log\frac1h-\frac h2\mu_{1,\log}-c_0h\mu_1\right]\right|\le C\mu_2h^2.
$$
In particular $\delta(h)\sim[\mu_1/(2M)]h\log(1/h)$. [Corrected full-kernel cusp remainder](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean#L337)

In this model the fixed-ratio physical fold therefore has sharp local uncertainty asymptotics
$$
\operatorname{diam}_{\mathrm{overlap}}(\delta(h))\sim \frac{2c}{\sqrt a}\sqrt{\frac{\mu_1}{2M}}\sqrt{h\log(1/h)},\qquad
\operatorname{diam}_{\mathrm{overlap+line}}(\delta(h))\sim\frac{c\mu_1}{M b_n}\,h\log(1/h).
$$
For the balanced example with the $j$ probe these leading coefficients are $\sqrt{77}\sqrt{\mu_1/(2M)}/7$ and $\sqrt{99/[2(62+12\sqrt7)]}\,\mu_1/(2M)$. They quantify the change of local uncertainty exponent from the fold projection to a transverse geometric observation under the same calibrated spectral smoothing. The imported RH spectral formula and the independent coefficient-testing detector calibration are the premises of the arithmetic application. The geometric diameter assertions use the physical fold and projector model independently of RH. Exact coefficient identities are checked by `native-global-rh-fold-noise-calibration.py`, which was independently replayed successfully.

## Comparing physical arc lengths through scalar normal height

`ARGUED` Let $A,B,C$ be the three unit normals of a right join. Their overlaps are $p=A\cdot B$, $q=B\cdot C$ and $d=A\cdot C=pq$, with $0<p,q<1$. Let $a,b,c$ be their scalar heights in the chosen native mount. Each path follows the minor normal great-circle arcs and maps to the physical boundary by the inverse Gauss map. Assume the arcs lie in the strict regular belt $h^2<1/2$. [Inverse-Gauss length geometry](appendix-a-arc-body-transport.md)

For a normal arc of overlap $v$ and endpoint heights $x,y$, the squared height amplitude is
$$
P_v=\frac{x^2+y^2-2xyv}{1-v^2}.
$$
On each strictly monotone height segment the physical length per $|dh|$ is
$$
S_P(h)=\sqrt{\frac1{2r}+\frac{(1-P)\rho(r)^2}{r(P-h^2)}},
\qquad r=1-h^2,\quad \rho(r)=\frac1{\sqrt2}-\frac1{2\sqrt r}.
$$
The formula follows from $h^2+(dh/dt)^2=P$ in unit normal-angle time. Let $P_1,P_2,P_d$ denote the amplitudes of the two folded arcs and the direct arc. When the direct height is strictly monotone and both $P_1,P_2<P_d$, the physical length of the fold is strictly larger. Split the folded arcs at their height extrema. Every ordinary level between $a$ and $c$ is visited at least once by the continuous folded path. At each visit its density is larger than $S_{P_d}(h)$, since $S_P$ decreases strictly in $P$. Extra visits increase length. Any constant-height arc has a separate nonnegative contribution.

### Extra radial length at a short turn

Reflect the heights if needed and assume $a>b>c$ with $a>0$. Suppose the long arc $B\to C$ and the direct arc have strictly decreasing height. If $b-pa>0$ and $pb-a<0$, the short arc first rises to $\sqrt{P_1}$ and then falls to $b$. If $P_1\ge1/2$, this turn violates the strict regular belt. Otherwise its double visit to $[a,\sqrt{P_1}]$ adds at least $\sqrt2(\sqrt{P_1}-a)/\sqrt{1-a^2}$ in physical length. When $P_1<P_d$, its passage through $[b,a]$ also dominates the direct density.

If $P_2,P_d\ge1/2$, the possible long-arc deficit on $[c,b]$ is bounded by $(b-c)(1/P_d-1/P_2)_+/16$. To see this, for $P_2>P_d$ rationalize the difference $S_{P_d}-S_{P_2}$. Its numerator is $(P_2-P_d)\rho(r)^2$. The denominator is $(P_d-h^2)(P_2-h^2)(S_{P_d}+S_{P_2})$. Use $S_{P_d}+S_{P_2}\ge\sqrt{2/r}$, $\rho(r)^2\sqrt{r/2}\le(1/2-h^2)^2/4$, and $(1/2-h^2)/(P-h^2)\le1/(2P)$. This yields the stated bound pointwise. When $P_2\le P_d$, the long arc dominates. The excess height admits the stable formula
$$
\sqrt{P_1}-a=\frac{(b-pa)^2}{(1-p^2)(\sqrt{P_1}+a)}.
$$
A strictly positive radial gain minus the deficit proves the full physical comparison.

### Matching long arcs at equal heights

When both long arcs have the same monotone direction, compare their densities on their common height interval. Put $X=a-dc$ and $Y=b-qc$. The exact difference of their amplitudes can be evaluated with the small factors preserved:
$$
P_d-P_2=\frac{[(q-d)c-(b-a)]\,(X+Y)}{1-d^2}
-\frac{Y^2(q-d)(q+d)}{(1-q^2)(1-d^2)}.
$$
The matched density integrand is $(P_d-P_2)\rho(r)^2/[(P_d-h^2)(P_2-h^2)(S_{P_d}+S_{P_2})]$. Bound its positive weight from below for positive amplitude difference and from above for negative amplitude difference. The signs of the short arc's endpoint height derivatives identify its monotone or turning case. The total radial variation of the short arc equals its endpoint radial difference plus twice the excess to a turning height. If $R,A$ are its total meridional and angular length components, Minkowski's inequality gives its length at least $\sqrt{R^2+A^2}$. Thus the radial variation can be supplemented by $A^2/(\sqrt{R^2+A^2}+R)$, using a lower bound for $A$ and an upper bound for $R$. This controls the piece of the fold outside the matched interval.

`CERT` The outward interval replay covers seven archived deep cell and mount pairs near $q=0.1$, with exact area conservation for each pair. On 95 accepted subrectangles the radial-turn certificate gives a lower bound exceeding $0.00286888855$. The other subrectangles use the height comparison or strict-belt exclusions. On two other archived cells near $q=0.43$, the matched-density bounds certify mounts $2,4,7,18,19,23$ in each cell. They conserve exact area $1/262144$ for each of the twelve pairs and give a smallest physical gap lower bound greater than $2.3386\cdot10^{-5}$.

## Comparing two arcs that both turn in height

`ARGUED` Suppose a strictly regular minor normal arc turns at positive height $\sqrt P$ and has a positive endpoint height $x<\sqrt P$. Write $\theta$ for normal angle measured from its turn, $r=1-P\cos^2\theta$ and $T_x=\arccos(x/\sqrt P)$. The length of this half of the turned arc is
$$
L_x(P)=\int_0^{T_x} V(P,\theta)\,d\theta,\qquad
V(P,\theta)^2=\frac{P\sin^2\theta/2+(1-P)\rho(r)^2}{r}.
$$
Here $P<1/2$ and $\rho(r)=1/\sqrt2-1/(2\sqrt r)$. Set $\rho_0=\rho(1)$. At fixed $\theta$ differentiation gives
$$
\partial_P V^2=
\frac{(1/2-\rho(r)^2)\sin^2\theta}{r^2}
-\frac{(1-P)\cos^2\theta\,\rho(r)}{2r^{5/2}} .
$$
The actual speed satisfies $V\le 1/\sqrt2$ and $V\ge\rho(r)\sqrt{(1-P)/r}$. Use the former for the positive summand and the latter for the negative one after division by $2V$. Since $r\ge1-P$, this gives
$$
\partial_P V\ge
\frac{1/2-\rho_0^2}{\sqrt2}\sin^2\theta
-\frac{\cos^2\theta}{4(1-P)^{3/2}} .
$$
The boundary contribution to $L_x'(P)$ is $V(P,T_x)x/[2P\sqrt{P-x^2}]$. The radial velocity term bounds it below by $x/[2P\sqrt{2(1-x^2)}]$. Integrating the two squared trigonometric functions gives the explicit lower bound
$$
D_x(P)=
 \frac{x}{2P\sqrt{2(1-x^2)}}+
 \frac{1/2-\rho_0^2}{2\sqrt2}(T_x-\sin T_x\cos T_x)
 -\frac{T_x+\sin T_x\cos T_x}{8(1-P)^{3/2}}.
$$

For the right join, suppose $0<a<b<c$ and both the long folded arc and the direct arc turn above $c$. Let $P_1,P_2,P_d$ be the short, long and direct height amplitudes squared. If $P_1<P_d<P_2$, split the direct arc at its first visit to $b$. By the height-density comparison, the short folded arc dominates its first portion from $a$ to $b$. The remainder of the direct arc has length $L_b(P_d)+L_c(P_d)$. The long folded arc has length $L_b(P_2)+L_c(P_2)$. Thus a positive lower bound for $D_b+D_c$ on $[P_d,P_2]$, multiplied by a positive lower bound for $P_2-P_d$, bounds the total gap. For interval evaluation, the sign proof inside the strictly regular belt permits clipping $[P_d,P_2]$ above by $1/2$ since every actual turning amplitude used in the comparison lies below that value. The derivative formula for $D_x$ used as a bound extends to that endpoint when $x<1/\sqrt2$.

`CERT` The outward replay verifies this comparison for mount 1 on three archived Odds cells. It conserves rational areas $1/1048576$, $1/2097152$ and $1/4194304$. Its smallest positive gap lower bound exceeds $1.1787\cdot10^{-5}$.

### A uniform turning range

For $1/2\le x<\sqrt P<1/\sqrt2$, the turned half-arc length satisfies $L_x'(P)>1/1750$. Indeed $T_x\le\pi/4$ and $P\ge1/4$, so throughout the integral $r\le7/8$. Retain the factor $1/r^2\ge64/49$ in the positive term of the speed derivative. Put $C_+=(64/49)(1/2-\rho_0^2)/\sqrt2$. This gives
$$
L_x'(P)\ge
\frac1{\sqrt6}+\int_0^{T_x}
\left(C_+\sin^2\theta-\frac{\cos^2\theta}{\sqrt2}\right)d\theta .
$$
The integrand is nonpositive on $[0,\pi/4]$, since $C_+<1/\sqrt2$. Extend the lower-bound integral to $\pi/4$. Using $C_+>2/5$, $1/\sqrt6>2/5$, $1/\sqrt2<71/100$ and $157/50<\pi<22/7$, the resulting expression is greater than $2/5+(2/5)(57/400)-(71/100)(9/14)=1/1750$. Thus when both positive endpoint heights are at least $1/2$, the turned arc length strictly increases with $P$ throughout its regular range.

## Scalar heights and physical length determine the normal opening angle

`ARGUED` Fix two scalar endpoint heights $x,y$ in the strict regular belt $|h|<1/\sqrt2$. Among strictly regular minor normal arcs with these heights, the length of the inverse-Gauss image strictly increases with the opening angle. Consequently the two endpoint heights and the physical length determine the angle and its overlap cosine. This conclusion uses the particular inverse-Gauss metric of the body.

### Normal height and actual speed

Write a normal as $(h,\sqrt r\,u)$, where $r=1-h^2$ and $u$ is an imaginary unit direction. In the inverse-Gauss metric the meridian coordinate $\lambda=\arcsin h$ has scale $1/\sqrt2$ and the sphere of directions has radius $\sqrt{r/2}-1/2=\sqrt r\,\rho(r)$. For a normal great circle parametrized by unit angle, the round speed identity is $1=\dot h^2/r+r|\dot u|^2$. The height is a sinusoid whose amplitude square $P$ is the squared norm of the projection of the height axis onto the great-circle plane. Thus $0\le P\le1$ and $\dot h^2=P-h^2$. Substitution in the metric gives
$$
V^2=\frac{\dot h^2}{2r}+r\rho(r)^2|\dot u|^2
=\frac{P-h^2}{2r}+\frac{1-P}{r}\rho(r)^2 .
$$
Dividing by $\dot h^2$ on each nonconstant monotone segment gives $S_P(h)^2$. A nonconstant sinusoid has at most one interior critical point on an arc shorter than $\pi$. This gives the monotone branch and, after height reflection if needed, the positive-turn branch. A turn within the regular belt requires $P<1/2$. A meridian has $P=1$ and belongs to the monotone branch. If $P=0$, the height is identically zero. At a turn approaching an endpoint, the vanishing segment has angle and length tending to zero because $V\le 1/\sqrt2$. The remaining length converges by its integral in the normal-angle parameter.

### A bound for the derivative of a turning arc

For an arc turning at positive height $\sqrt P$, set $T_x=\arccos(x/\sqrt P)$ and use the notation $L_x(P)=\int_0^{T_x}V(P,\theta)d\theta$ for the half ending at $x$. Here $P<1/2$. The previous speed formula holds for negative endpoint heights as well. At fixed $P$ and $-\sqrt P<x<\sqrt P$, one has
$$
\partial_x L_x(P)=-S_P(x),\qquad
-\partial_P S_P(x)
=\frac{\rho(1-x^2)^2}{2S_P(x)(P-x^2)^2}>0 .
$$
Thus $\partial_P L_x(P)$ strictly increases with $x$. The integrand $V$ is invariant under $\theta\mapsto\pi-\theta$, and $T_{-x}=\pi-T_x$. Therefore $L_x(P)+L_{-x}(P)=2L_0(P)$.

A positive-turn minor arc has $T_x+T_y<\pi$, which is equivalent to $x+y>0$. Since $y>-x$, the derivative of its full length $L_x(P)+L_y(P)$ is greater than $2L'_0(P)$. Negative turns have the same derivative after reflecting both heights.

There is also a direct analytic lower bound for the derivative at zero height. Put $R_0=\rho(1)$, $k=1/2-R_0^2$, and $W(P)=\sqrt{R_0^2+kP}$. Since $\rho(r)^2/r$ is increasing on $[1/2,1]$, the speed is bounded above by $W(P)$. Its angular part implies $V\ge \sqrt{1-P}\,\rho(r)/\sqrt r$. With $r=1-P\cos^2\theta$, differentiation of the squared speed and these two bounds give
$$
\partial_P V(P,\theta)
\ge \frac{k\sin^2\theta}{2W(P) r^2}
-\frac{\sqrt{1-P}\cos^2\theta}{4r^2}.
$$
Over $[0,\pi/2]$ the integrals of $\sin^2\theta/r^2$ and $\cos^2\theta/r^2$ are $\pi/(4\sqrt{1-P})$ and $\pi/(4(1-P)^{3/2})$. They follow by differentiating $\int_0^{\pi/2}r^{-1}d\theta=\pi/(2\sqrt{1-P})$ and using $\sin^2\theta=r-(1-P)\cos^2\theta$. Hence
$$
L'_0(P)\ge\frac{\pi}{16(1-P)}
\left(\frac{2k\sqrt{1-P}}{W(P)}-1\right)>\frac{\pi}{80}.
$$
Indeed $R_0^2<1/20$, $k>9/20$, and $W(P)^2<11/40$. The squared ratio in parentheses before subtracting one is therefore greater than $81/55>(6/5)^2$. The positivity of the turning-arc derivative follows analytically on the full strict regular range.

`CERT` The outward interval replay proves $L'_0(P)>5/12$ throughout $0<P<1/2$. It covers the amplitude interval by 64 equal rational slabs. Within each slab it bounds $\partial_P V$ on 128 equal angle intervals from $0$ to $\pi/2$. If the speed enclosure touches zero, it uses the analytic lower bound from the preceding turning-arc comparison. Multiplying each interval lower bound by its angle width and summing yields a uniform lower bound greater than $0.4186934885$. Thus the full turning-arc derivative exceeds $5/6$ throughout its regular range for a fixed pair of endpoint heights.

### Ordering by opening angle

For unequal heights write $x<y$. On the monotone branch the normal angle is $\Theta(P)=T_x-T_y$ and the physical length is $\int_x^y S_P(h)dh$. Both strictly decrease with $P$. For the angle, differentiate $T_h$ to obtain $h/[2P\sqrt{P-h^2}]$, which strictly increases in $h$. For the length, use the strict decrease of $S_P$ in $P$.

The sign of $x+y$ determines which turning branch can be a minor arc. When $x+y>0$ it turns at positive height. When $x+y<0$, reflect the heights and apply the positive-turn formula. When the sum is zero, a turn would have opening angle $\pi$. On the allowed branch the angle $T_x+T_y$ strictly increases with $P$ after the appropriate reflection, since $h/\sqrt{P-h^2}$ is odd and strictly increasing. The physical length strictly increases by the derivative bound. The monotone and turned formulas meet at $P=\max(x^2,y^2)$, with a zero angle and zero length contribution from the half ending at the turn. They therefore give the same ordering across the meeting point.

If the two heights are equal and nonzero, the nonconstant minor arc uses the turning branch, and the zero-angle case is its limit at $P=x^2$. If the two heights are both zero, the entire minor arc has zero height by the great-circle interpolation. Its length is $\rho_0\Theta$.

### Sharp sensitivity of the recovered angle

Fix $0<\varepsilon<1/2$. For two minor arcs with the same ordered endpoint heights and with $h^2\le 1/2-\varepsilon$ along both arcs, put
$$
\rho_\varepsilon=\frac1{\sqrt2}-\frac1{2\sqrt{1/2+\varepsilon}},
\qquad c_\varepsilon=\sqrt2\,\rho_\varepsilon^2 .
$$
Their lengths and opening angles satisfy $|L_2-L_1|\ge c_\varepsilon|\Theta_2-\Theta_1|$. The constant $c_\varepsilon$ is optimal when the endpoint heights can vary subject to the same height bound.

For a monotone segment, write $N_P(h)=(P-h^2)^{-1/2}$ for its normal angle per unit height and $V_P(h)=S_P(h)\sqrt{P-h^2}$ for its physical speed in normal angle. The speed identity gives
$$
\frac{-\partial_P S_P(h)}{-\partial_P N_P(h)}
=\frac{\rho(1-h^2)^2}{V_P(h)},\qquad
V_P(h)^2=\frac{P-h^2}{2(1-h^2)}
+\frac{1-P}{1-h^2}\rho(1-h^2)^2\le\frac12 .
$$
The pointwise derivative ratio is at least $c_\varepsilon$. Integrating over the interval between the fixed heights gives the same lower bound for $dL/d\Theta$ on the monotone branch.

For a positive-turn arc, $T_x=\pi/2-\int_0^x N_P(h)\,dh$ and $L_x=L_0-\int_0^x S_P(h)\,dh$. Both densities are even in $h$. Since $x>-y$, the derivatives of the total angle and length are
$$
\Theta'(P)=\int_{-y}^x -\partial_P N_P(h)\,dh,\qquad
L'(P)=2L'_0(P)+\int_{-y}^x -\partial_P S_P(h)\,dh .
$$
Here $L'_0(P)>0$, and the pointwise bound applies again. Reflection covers a negative turn. The monotone branch stays between the fixed endpoint heights, and the peak squared height increases with angle on the turning branch. Thus every intermediate angle satisfies the same height bound. Continuity at the meeting of the branches yields the claimed two-length inequality. At two zero heights the slope is $\rho_0\ge c_\varepsilon$.

To see sharpness, use two distinct positive heights approaching $\sqrt{1/2-\varepsilon}$ from below on the monotone branch. At $P=1$, the normal plane contains the height axis and $V_P=1/\sqrt2$. The one-sided derivative ratio $dL/d\Theta$ there is the weighted average of $\sqrt2\,\rho(1-h^2)^2$ over the short height interval, with positive weight $-\partial_P N_P(h)$. It tends to $c_\varepsilon$ as the interval shrinks to the height bound. Consequently the worst-case angular error per unit length error is $1/c_\varepsilon\sim\sqrt2/\varepsilon^2$ as $\varepsilon\downarrow0$.

### Sharp sensitivity of the recovered overlap

Let two minor inverse-Gauss arcs have the same ordered endpoint heights and satisfy $h^2\le 1/2-\varepsilon$ along both, with $0<\varepsilon<1/2$. If their lengths are $L_1,L_2$ and their normal overlaps are $p_1,p_2$, then
$$
|p_2-p_1|\le C\varepsilon^{-1}|L_2-L_1|
$$
with an absolute constant $C$. The power of $\varepsilon$ is optimal.

On the monotone branch $L=\int_a^b S_P(h)\,dh$, $\Theta=\int_a^b N_P(h)\,dh$, $a<b$, where $N_P(h)=(P-h^2)^{-1/2}$. Put $z=h/\sqrt{P-h^2}$, $Q(z)=\sqrt{1+z^2}$, $U(z)=\sqrt P/Q(z)$, and $\delta(z)=1/2-Pz^2/(1+z^2)$. Then $dz/dh=P(P-h^2)^{-3/2}$. With $z_a<z_b$ and $D=z_b-z_a$, the derivative ratio $dL/d\Theta$ is the average over this interval of
$$
R(z)=\rho(1-h^2)^2/V_P(h).
$$
The opening angle is $\arctan z_b-\arctan z_a$, so $\sin\Theta=D/(Q(z_a)Q(z_b))$. In a positive turn replace the heights interval by $[-y,x]$ with $x>-y$. The ratio $dL/d\Theta$ is at least the same average because the length derivative has the additional positive summand $2L_0'(P)$. The turning angle is supplementary to the monotone angle of this comparison interval, so its sine has exactly the same formula. Reflect both heights for a negative turn.

It suffices to prove
$$
\int_{z_a}^{z_b} R(z)\,dz\ \gtrsim\
\frac{\varepsilon D^2}{Q(z_a)Q(z_b)}
$$
with absolute constants. On this interval $\delta\ge\varepsilon$. For $0\le\delta\le1/2$, the formula $\rho(1/2+\delta)=(1-(1+2\delta)^{-1/2})/\sqrt2$ gives $\rho\asymp\delta$. The speed formula gives $V_P\le1/\sqrt2$ and $V_P\lesssim U+\delta$. Thus $R\gtrsim\delta^2$ and $R\gtrsim\min(\delta,\delta^2/U)$. For $P\le1/4$ the first bound is a constant and $D/(Q(z_a)Q(z_b))\le1$. Assume henceforth $P>1/4$.

For same-sign endpoints, reflect $z$ to make the interval $[t,s]$ with $0\le t<s$. If $s\le2$ and $t\ge1/4$, the absolute derivative $2Pz/(1+z^2)^2$ of $\delta$ is bounded below by a positive constant. On the lower half of the interval, $\delta\ge\varepsilon+cD$, so $\int R\gtrsim D(\varepsilon+D)^2\gtrsim\varepsilon D^2$. If $t<1/4$ and $s\le1/2$, use the constant bound from $\delta\ge 3/10$. If $t<1/4<s$ and $s>1/2$, the contained interval $[1/4,1/2]$ contributes a positive constant, which suffices because $D\le2$ in this case.

For $s>2$ and $s/2\le t<s$, the lower half of $[t,s]$ has $\delta\gtrsim\varepsilon+D/s^3$ and $U\lesssim1/s$. On it $R\gtrsim\min(\varepsilon+D/s^3,s(\varepsilon+D/s^3)^2)\gtrsim\varepsilon D/s^2$. Integrating suffices because $Q(t)Q(s)\ge s^2/2$.

For $s>2$ and $t<s/2$, set $T=\max(1,t)$. When $t\ge1$, the interval $[t,3t/2]$ has $\delta(z)-\delta(s)=P[(1+z^2)^{-1}-(1+s^2)^{-1}]\gtrsim t^{-2}$ and $U\lesssim t^{-1}$. It contributes $\gtrsim T^{-2}$ by the minimum bound. For $t<1$, $[1,3/2]$ gives the same estimate with $T=1$. The interval $[s/2,s]$ also contributes $\gtrsim\min(\varepsilon s,\varepsilon^2s^2)$, using $\delta\ge\varepsilon$ and $U\lesssim s^{-1}$. When $\varepsilon s\ge1$ this last contribution is at least a constant times $\varepsilon s/T$. When $\varepsilon s<1$ the maximum of $T^{-2}$ and $\varepsilon^2 s^2$ is at least their geometric mean $\varepsilon s/T$. This bounds the desired expression since $D\le s$ and $Q(t)Q(s)\ge Ts$.

For opposite signs, reflect and write the interval as $[-t,s]$ with $0\le t\le s$. If $s\le 2$, its portion in $[-1/2,1/2]$ has length at least $D/4$ and $\delta\ge3/10$. If $s>2$, the interval $[0,1/2]$ contributes an absolute constant and $[s/2,s]$ contributes $\gtrsim\min(\varepsilon s,\varepsilon^2s^2)$. The maximum of these bounds is $\gtrsim \varepsilon s$, which suffices because $D\le 2s$ and $Q(z_a)Q(z_b)\ge s$.

The estimate yields $dL/d\Theta\gtrsim\varepsilon\sin\Theta$ on each open branch. For two zero heights the equatorial speed is a positive constant. Continuity at the meeting point of the monotone and turning branches and the common height bound for intermediate angles then give the two-length inequality by integration.

For sharpness take $m=\sqrt{1/2-\varepsilon}$ and heights $a=m-2\varepsilon,\ b=m-\varepsilon$ for small positive $\varepsilon$. At the meridian $P=1$, the monotone angle is $\arcsin b-\arcsin a\asymp\varepsilon$ and $V_P=1/\sqrt2$. Since $1/2-h^2\asymp\varepsilon$ between these heights, $dL/d\Theta\asymp\varepsilon^2$ in the one-sided limit there. Hence $|dp/dL|=\sin\Theta/(dL/d\Theta)\asymp\varepsilon^{-1}$. Taking two sufficiently close monotone arcs with these heights realizes the same order in the secant quotient.

### Equivalence of the ordered arcs

Write a unit normal as $(h,v)$ with $v\in\mathbb R^3$. The endpoint heights and opening angle determine the Gram matrix of the two imaginary endpoint vectors. In fact their squared norms are $1-x^2$ and $1-y^2$, and their inner product is $\cos\Theta-xy$. Equal Gram matrices determine an isometry between their spans. Extend this to a proper rotation of $\mathbb R^3$ by choosing its action on the orthogonal complement, which has positive dimension. The rotation preserves scalar height and commutes with the inverse Gauss map. Thus the ordered endpoint heights and the physical length form complete invariants for these arcs under proper rotations of the imaginary coordinates.

For an ordered right join, the three heights and the two folded-leg physical lengths determine $p$ and $q$. The normal right-angle condition gives $d=pq$, thereby determining all three entries off the diagonal of the normal Gram matrix and the corresponding imaginary Gram matrix. The records therefore determine the entire normal triangle up to an orthogonal transformation of its imaginary coordinates. If the three imaginary vectors span $\mathbb R^3$, their ordered determinant sign is the additional datum for a proper rotation. At lower rank an isometry of the span extends to a proper rotation by a choice on its orthogonal complement. The same records determine the direct arc's physical length, since its endpoints and normal overlap are determined up to a height-preserving rotation.

For two right joins with the same three heights and the folded legs satisfying the height bound above, let $\delta_1,\delta_2$ be the absolute differences of the corresponding leg lengths. The adjacent overlaps differ by at most $C\delta_1/\varepsilon$ and $C\delta_2/\varepsilon$. The direct overlaps differ by at most $C(\delta_1+\delta_2)/\varepsilon$, using $d=pq$ and $|p|,|q|\le1$.

### A comparison when the direct turn is higher

Suppose $0<a<b$ and the regular long and direct arcs both turn at positive height. Let their squared amplitudes satisfy $P_2<P_d$ and suppose the short amplitude satisfies $P_1<P_d$. With the turning half-length $L_x(P)$ defined above,
$$
L_{\rm fold}-L_{\rm direct}=
L_1-\int_a^b S_{P_d}(h)\,dh
-\sum_{x=b,c}\bigl(L_x(P_d)-L_x(P_2)\bigr).
$$
Here $L_1$ is the entire physical short-arc length. Every ordinary height between $a$ and $b$ is visited by the short arc. Rationalizing $S_{P_1}-S_{P_d}$ and using the bound $V\le1/\sqrt2$ gives
$$
L_1-\int_a^b S_{P_d}(h)\,dh
\ge \frac{\sqrt2(b-a)(P_d-P_1)\rho(1-b^2)^2}{P_d\sqrt{P_1}+P_1\sqrt{P_d}}.
$$
In the denominator after rationalizing, each term has the form $(P_j-h^2)\sqrt{P_i-h^2}\,V_i$. This stays bounded up to a turning endpoint.

For $P_2\le P\le P_d$, the endpoint term in $L'_x(P)$ is $x S_P(x)/(2P)$. From the squared-speed derivative and the radial lower bound on $V$ one obtains $\partial_P V\le \sin\theta/(2\sqrt{2P}\,r^{3/2})$. Integration to the endpoint angle gives
$$
L_x(P_d)-L_x(P_2)\le
(P_d-P_2)\left[
\frac{x S_{P_2}(x)}{2P_2}+
\frac{(1-P_d)^{-1/2}-x/\sqrt{P_d(1-x^2)}}{2\sqrt{2P_2}}
\right].
$$
The angular integral uses $u=\cos\theta$. Its numerator before bounding increases with $P$, while the positive endpoint term decreases with $P$. These estimates give a sufficient inequality for the folded path to be strictly longer in this turning case.

For example, take $(p,q)=(25/39,3/5)$ and $(a,b,c)=(1/4,3499/10000,1/2)$. These heights are feasible because
$b^2+(a-pb)^2/(1-p^2)+(c-qb)^2/(1-q^2)<1$ in an orthonormal frame based at the right join. The strict regularity and turning conditions hold, with $P_1=11070229521/89600000000$, $P_2=16249001/64000000$ and $P_d=65/256$. The outward radical evaluation certifies a folded-minus-direct length greater than $9/2500$.

If $a>b>0$ and the short arc decreases in height, the same cap comparison has gain $L_1+\int_b^a S_{P_d}(h)dh$. Each term is at least $(\arcsin a-\arcsin b)/\sqrt2$ by its meridional component. Hence their sum is at least $\sqrt2(a-b)/\sqrt{1-b^2}$. The upper cap-deficit bound is unchanged. On three archived chart-0 cells at mount 9, the outward replay verifies all regularity and turning conditions and certifies physical length gaps exceeding $3/500$. The three disjoint cells have total parameter area $2^{-32}$.

Use the exact endpoint step and the factored difference $P_d-P_2$ from the matched-height comparison to keep the small factors in the cap deficit. Where $P_d\le P_2$, turning-length monotonicity makes the deficit nonpositive. Taking the positive part of the factored amplitude excess therefore gives one bound across both signs. This certifies the three cells enlarged by a factor of four in each chart coordinate. Their total area is $2^{-28}$ and all three enlarged cells have length gaps exceeding $1/250$.
