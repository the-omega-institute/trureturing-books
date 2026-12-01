# Choosing complementary calibration settings

The instrument reports the optimal box separation of the native Hopf probes. The first and second preparation centers have independent axial shift budgets $2v$ and $2u$, and $e$ bounds the common shift. Put $P=u+v$, $d=v-u$, $Q_+=e+2v$, and $Q_-=e+2u$. In the strict central balance branch, $\mathscr B(P,Q)$ is the optimal separation with the two minimizing center angles $Q$ and $\pi+Q-2P$ in the diagonal lab. The balanced preparations at $\pi/4$ and $3\pi/4$ yield $\mathscr B(P,Q_+)$ and $\mathscr B(P,Q_-)$, respectively. A central geodesic gap lies in $0<t_g<t_*$, and a central balance gap in $t_*<t_b\le\pi/4$. [Complementary preparation-angle inversion](https://github.com/the-omega-institute/trureturing-books/pull/5006)

## Minimum number of scalar settings and smallest limiting gain {#ou-native-complementary-design}

`ARGUED` Two exact scalar settings from this calibrated family cannot locally identify all three budgets, even when a deterministic rule chooses the second setting from the first report. Inside an open sector of positive budgets, the first report is continuous and locally analytic after choosing its branch. If this report is constant on an open set, its level set contains a disk. Otherwise a regular level has a two-dimensional disk by the implicit function theorem. On any small circle in the disk the second chosen setting is fixed and its report is continuous. A nonconstant continuous real function on that circle takes every intermediate value on both arcs between a minimum and a maximum. Thus two distinct budget triples share both reports. The two complementary balanced records and one geodesic record attain the minimum count.

The largest limiting noise coefficient is $L_e$ in the strict-branch complementary protocol. For a balanced gap $t_b$, set $h=\sin(\pi/4-t_b)$, $B=\sqrt{(1-h)/2}$, $K=\sqrt{1-h^2}$, $r=\sqrt2$, and $\kappa=1+1/r$. Write $a=\sqrt{1+B^2+rh}-rB$, $S=1-B^2-a^2$, and $D_0=(K+2B^2-1+\kappa S)/r$. The axial derivative and the derivative in the combined budget $P$ are

$$
c_b=\frac{-H'(D_0-S)-L'D_0}{L'-H'},\qquad
p_b=-\frac{a}{r}\bigl[4B-2\kappa(B+a\,a_B)\bigr],
$$

where $L'=r(B-a)$, $H'=-r(B+a)-2a$, and $a_B=-(ra+B)/(rB+a)$. For the $P$ derivative set $u=P$ and $v=e=0$, so $Q=0$. The cap equation $b\cos P+a_+(b)\sin P=B$ gives $b_P=-a$ at zero, with the first cap and the azimuth fixed.

Put $z_g=1/(2\cos t_g)$. Since $p_b<0<c_b$, $L_e=(1-p_b/c_b)z_g+1/c_b$ exceeds the other rows. It is also the limiting coefficient when the three budgets are scored jointly by their largest absolute error. Each coordinate midpoint gives an upper bound and the $e$ coordinate supplies the lower bound.

Partition $0\le h\le996/4096$ into 996 equal cells. Exact rational interval arithmetic with outward 192-bit square-root endpoints bounds the derivatives of the displayed expressions on every cell. It gives $c_b'>0.46$, $p_b<-0.167$, and $\partial_h L_e<-0.11$. The derivative in $h$ is affine in $z_g$, so evaluate only $z_g=1/2$ and $z_g=1/(2\cos t_*)$. Obtain $y=\tan(t_*/2)$ as the positive root of $(\sqrt2+1)y^2+2(\sqrt2-1)y+1-\sqrt2=0$, and use $h_*=(1-y^2-2y)/[\sqrt2(1+y^2)]<996/4096$.

The largest gain increases strictly with each gap. Its infimum lies in $(3.34141,3.34142)$ and is approached by $t_g\downarrow0$ and $t_b\downarrow t_*$ from the balanced side. Each gain uses the small-budget limit for a fixed design. The strict geodesic and balanced conditions continue to restrict the budgets as the two gaps approach their respective endpoints.

## A detector with common gain and bias {#ou-native-complementary-affine-detector}

`ARGUED` Allow every separation report to have the same unknown multiplicative gain $a>0$. Use two strict geodesic gaps $0<t_1<t_2<t_*$ and the complementary balance pair at $t_b$. With $W=\max(Q_+,Q_-)-P$, the measured values are $g_j=2a\sin(t_j-P)\cos W$ for $j=1,2$, and $b_\pm=a\mathscr B(P,Q_\pm)$. The ratio $g_1/g_2=\sin(t_1-P)/\sin(t_2-P)$ strictly decreases with $P$. Its derivative is $-\sin(t_2-t_1)/\sin^2(t_2-P)$.

With $P$ known, the smaller balanced report uses $M=\max(Q_+,Q_-)$ since $\mathscr B$ decreases in its second coordinate. The ratio $g_2/\min(b_+,b_-)$ is $2\sin(t_2-P)\cos(M-P)/\mathscr B(P,M)$. Its $M$ derivative at zero budgets is $2\sin t_2\,c_b/\mathscr B(0,0)^2>0$, so it determines $M$ for small budgets. Divide $g_2$ by $2\sin(t_2-P)\cos(M-P)$ to recover $a$. Then invert each labeled balance report divided by $a$ to recover $Q_+,Q_-$. The same decoder applies at $u=v$. For fixed gaps and gains in a compact positive interval, the denominators and monotonicity derivatives are bounded away from zero, giving a locally Lipschitz inverse.

An additional common additive bias is read by a fifth setting at $t=0$. The nominal balls have a common axial point. Choosing zero independent shifts and then applying any permitted common shift gives a feasible coincident pair. The clean separation is zero, so this setting reads the bias. Subtract that report from the four nonzero-gap reports and apply the gain decoder. A componentwise error of at most $\xi$ in the raw reports gives at most $2\xi$ in each corrected report. The null error cancels from the difference of the two balanced reports.

The same noisy zero-gap reading enters all four corrected reports. Its effect is included in the sharp local error coefficients by taking the absolute row sums in the raw coordinates. At the nominal gain $a_0$, write $B_0=\mathscr B(0,0)$, $s_j=\sin t_j$, $c_j=\cos t_j$, and $\Delta=\sin(t_2-t_1)$. For raw increments $z_0,z_1,z_2,z_+,z_-$ write $\widehat z_i=z_i-z_0$. The inverse linearization is

$$
\begin{aligned}
\Delta b&=z_0,\\
\Delta P&=\frac{s_1\widehat z_2-s_2\widehat z_1}{2a_0\Delta},&
\Delta a&=\frac{c_1\widehat z_2-c_2\widehat z_1}{2\Delta},\\
\Delta d&=\frac{z_--z_+}{2a_0c_b},\\
\Delta e&=(p_b/c_b-1)\Delta P+
\frac{B_0}{a_0c_b}\Delta a-\frac{\widehat z_++\widehat z_-}{2a_0c_b},\\
\Delta u&=(\Delta P-\Delta d)/2,&\Delta v&=(\Delta P+\Delta d)/2.
\end{aligned}
$$

In particular the raw error coefficients for $P,a,d$ are $s_2/(a_0\Delta)$, $c_1/\Delta$, and $1/(a_0c_b)$. If $R_1,R_2$ are the coefficients of $z_1,z_2$ in the $e$ row, its coefficient is $|R_1|+|R_2|+1/(a_0c_b)+|1/(a_0c_b)-R_1-R_2|$. The last term is the contribution of $z_0$. The forward and inverse remainders have relative Lipschitz size $O(\rho)$ in a parameter neighborhood of radius $\rho$. The compatible-range midpoint and opposite raw coordinate perturbations in the interior therefore give the matching minimax limit. This uses the same double-limit convention as the calibrated three-record comparison.

## Minimum count with an uncalibrated detector {#ou-native-affine-minimum-settings}

`ARGUED` Five scalar settings are necessary to recover the three positive budgets together with the detector gain and bias. Allow each next setting to be any deterministic function of the exact previous reports. Use the same native-probe box separation, with any fixed preparation angle and gap for which the rotation balls are defined. A fixed setting produces a semialgebraic scalar function of $\tan u,\tan v,\tan(e/2),a,b$. To see this, encode each axial rotation by its cosine and sine on the unit circle. The allowed offsets satisfy $\cos\delta_v\ge\cos(2v)$, $\cos\delta_u\ge\cos(2u)$ and $\cos\delta_e\ge\cos e$ on the short offset arcs. The three cosine thresholds are rational in the listed tangent coordinates. Unit quaternions, rotation balls with fixed radii, and orthonormal lab frames are semialgebraic. The box norm of the differences of the two probe columns uses a finite maximum of absolute values. Expressing the inner minimum and outer maximum by quantifiers over the compact sets preserves semialgebraicity by real quantifier elimination. The reported value applies the affine map $y\mapsto ay+b$ to this optimum.

Begin with a five-dimensional open region of positive budgets and gain. At any fixed transcript choose a relatively open differentiable cell of its surviving semialgebraic parameter manifold on which the next scalar report is differentiable. If the report is locally constant, an open patch survives with its full dimension. If it varies on a connected differentiable cell of full dimension, some point has a nonzero differential and a regular level locally lowers the dimension by one. Restrict that level to a sufficiently small semialgebraic neighborhood. The next chosen setting is the same throughout this surviving level. After at most four such readings there is still a positive-dimensional set with one transcript. This proves the lower bound even if the rule selecting settings is discontinuous. The five-setting decoder attains the count on its local strict branches.

## Best limiting budget gain for the five settings {#ou-native-affine-optimal-gaps}

`ARGUED` Score $u,v,e$ by their largest absolute error, with each raw reading having error at most $\xi$. Fix the nominal gain $a_0>0$. For one strict balanced gap $t_b$ and strict geodesic gaps $0<t_1<t_2<t_*$, put $A=1-p_b/c_b$, $m=B_0/c_b$, and $N(t)=m\cos t-A\sin t$. The worst limiting budget coefficient is the $e$ coefficient
$$
L_e=\frac1{a_0}\left[\frac2{c_b}+\frac{N(t_2)}{\sin(t_2-t_1)}\right].
$$

Indeed, the geodesic entries of its inverse row are $R_1=-N(t_2)/(2a_0\sin(t_2-t_1))$ and $R_2=N(t_1)/(2a_0\sin(t_2-t_1))$. For $\mu=(t_1+t_2)/2$ and $\nu=(t_2-t_1)/2$, their sum is $(A\cos\mu+m\sin\mu)/(2a_0\cos\nu)$. Using the expressions for $p_b,c_b$ above and $B_0=D_0$, the 996-cell rational enclosure gives
$$
m\cos t_*-(A+1/2)\sin t_*>0.5,\qquad
\frac1{c_b}-\frac{A+m\sin t_*}{2\cos(t_*/2)}>0.4.
$$

These bounds give $R_1<0<R_2$ and a positive coefficient of the zero-gap reading. Summing the absolute entries of the $e$ row gives the displayed $L_e$. The first bound also gives $N(t_2)>\sin t_2/2$, so $L_e$ exceeds the equal $u,v$ coefficients $\sin t_2/[2a_0\sin(t_2-t_1)]+1/(2a_0c_b)$. Taking the midpoint of each compatible coordinate range gives the joint upper bound, and the $e$ coordinate supplies the lower bound.

Since $N(t_2)>0$, this coefficient increases strictly in $t_1$. Its $t_2$ derivative is $-N(t_1)/(a_0\sin^2(t_2-t_1))<0$. For fixed $t_b$, the infimum is approached as $t_1\downarrow0$ and $t_2\uparrow t_*$, with value $a_0^{-1}[2/c_b+m\cot t_*-A]$. The same cells, with outward dyadic square-root bounds, give a strictly negative derivative of the bracket in $h=\sin(\pi/4-t_b)$. Thus its infimum is approached with $t_b\downarrow t_*$ from the balanced side and lies in $(6.00979,6.00980)/a_0$. The limiting noise coefficient is evaluated at each fixed strict design before the design gaps approach these endpoints.

## What changes if every gap is positive? {#ou-native-affine-positive-geodesic-gaps}

`ARGUED` Keep the two complementary strict balance settings, and replace the zero-gap setting by a third strict central geodesic gap. On positive geodesic gaps the linearized report is $\Delta b-2a_0\cos t\,\Delta P+2\sin t\,\Delta a$. Three distinct gaps identify these three increments, because a line intersects the unit circle at most twice. The $e$ inverse row assigns the two balance weights $-1/(2a_0c_b)$. Its three geodesic weights $W_j$ in units of $1/a_0$ must obey
$$
\sum_j W_j=1/c_b,\qquad
\sum_j W_j\cos t_j=A/2,\qquad
\sum_j W_j\sin t_j=m/2.
$$

Put $s=t_*/2$, $C=\cos s$, $S_s=\sin s$, $X=(AC+mS_s)/2$, and $Y=(-AS_s+mC)/2$. The function $[1+C-2\cos(t-s)]/(1-C)$ has absolute value at most one on $[0,t_*]$. Multiplying each weight by that function and summing gives a lower bound on $\sum_j|W_j|$. Adding the two balance magnitudes gives
$$
a_0 L_e\ge\frac{2(1/c_b-X)}{1-C}.
$$

The same lower bound holds with any fixed number of positive geodesic settings. In the tangent model choose $\Delta b=(1+C)/(1-C)$, $\Delta P=C/[a_0(1-C)]$, $\Delta a=-S_s/(1-C)$ and $\Delta d=0$. Then each geodesic increment is the test function above. Set $\Delta e=2(1/c_b-X)/[a_0(1-C)]$ to make both balance increments equal to $-1$. Opposite perturbations in this direction can share a noisy report, giving the lower bound even if the inverse is nonlinear.

The bound is attained in the limit with geodesic gaps approaching $0,s,t_*$. The two endpoint weights have sum $(1/c_b-X)/(1-C)$ and difference $Y/S_s$, with the right endpoint weight taken first in the difference. The middle weight is $(X-C/c_b)/(1-C)$. The same rational cells give two positive endpoint weights and a negative middle weight, matching the signs of the test function. At these limiting geodesic nodes the equal $u,v$ coefficients multiplied by $a_0$ are $C/[2(1-C)]+1/(2c_b)$, below the $e$ coefficient. The derivative of the bound in $h$ is strictly negative on the 996 cells. After optimizing the balanced gap too, the infimum lies in $(46.15693,46.15694)/a_0$.

For each fixed positive geodesic gap the indicated $P$ derivative tends to $-2a_0$ as the gap tends to zero. The true zero-gap setting has derivative zero in all three budgets, since its feasible sets already intersect. This accounts for the different limiting gains.
