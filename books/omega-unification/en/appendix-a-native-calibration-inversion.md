# Recovering axial budgets from native transverse probes

These comparisons use the calibrated box distances between the native Hopf probe reports. [Native gate calibration](appendix-a-native-gate-calibration-and-clocks.md)

## Which axial calibration budgets can the native probes recover? {#ou-native-mixed-budget-inversion}

`ARGUED` In the mixed error model put $P=u+v$ and $Q=e+2v$, with $2v$ assigned to the first cap, $2u$ to the second, and $e$ the common drift budget. Near a central strict balanced gap, the positive balance witness uses the independent center shifts $2v,-2u$ and the common shift $e$. In the fixed diagonal lab those two actual centers are at angles $Q$ and $\pi+Q-2P$. Holding both centers fixed gives the same minimum in the positive balance neighborhood. Every fixed-center pair there is allowed by the original budgets, and the minimizing mixed witness uses those very centers. Thus the balanced value is an analytic function $\mathscr B(P,Q)$ locally, with $\partial_Q\mathscr B(0,0)<0$ from the axial frame derivative. The reflected witness gives the same value. [Mixed calibration and the balance witness](https://github.com/the-omega-institute/trureturing-books/pull/4991)

### Detuned geodesic reports and their saturation {#ou-native-mixed-detuning-saturation}

Use two strict geodesic settings with gap $0<t_g<t_*$ and preparation angles $\pi/4\pm\delta$ for a small known $\delta>0$. Use one central strict balanced gap $t_*<t_b\le\pi/4$. Read the calibrated optimal separations in the three settings, with one budget triple held across them. Put $d=v-u$ and $A(P)=2\sin(t_g-P)$. The clean records are

$$
G_\pm=A(P)\cos(e+|\pm\delta+d|),\qquad B_{\rm rec}=\mathscr B(P,Q).
$$

Ordering the two cosine readings gives the sign of $d$. For $d\ge0$, $G_+=A(P)\cos(\delta+Q-P)$. Its $P$ derivative at the nominal point tends to $-2\cos t_g$ as $\delta$ tends to zero, while its $Q$ derivative tends to zero. With the balanced record it therefore gives a locally invertible pair for $P,Q$ throughout a sufficiently small common neighborhood. The remaining cosine argument is $Q-P+\delta-2\min(d,\delta)$. Thus $G_-$ recovers the clipped imbalance, and any remaining ambiguity is exactly $d\in[\delta,\min(P,Q-P)]$ at fixed $P,Q$. The other budgets are determined by $P,Q,d$. At the admissible corner $P>\delta$ and $Q-P=\delta$, take $d=\delta-z$ and $e=z$ for $0\le z<\delta$. The other two records are fixed, and the change in $G_-$ is $2A(P)\sin^2 z$. This gives a sharp square-root inverse there.

For $d<0$, write $w=-d$ and solve $B_{\rm rec}=\mathscr B(P,Q)$ for $Q=q(P)$ locally. At fixed $G_-$, the equation is $G_-=A(P)\cos x$ with $x=\delta+q(P)-P+2w$. Its partial derivative in $P$ is uniformly negative near zero budgets, so $P$ is a smooth function of $w$ along that level. The derivative of $x$ along the level is positive, and $P$ decreases for $x>0$. Two feasible points with the same $G_-$ and $B_{\rm rec}$ lie on the same local level branch, with $x\ge\delta$ between them. For $w\le\delta$, $G_+=A(P)\cos(\delta+q(P)-P)$ increases strictly as $P$ decreases. For $w\ge\delta$, $G_+=G_-(\cos(2\delta)+\tan x\sin(2\delta))$ increases strictly as $x$ increases. The two expressions agree at $w=\delta$. Thus the three records determine the negative imbalance and its full budget triple.

In the region $u+v+e\le c\delta$ for a sufficiently small fixed $c>0$, the worst inverse Lipschitz gain is of order $\delta^{-1}$. Divide the difference $(G_+-G_-)/2$ by $\sin\delta$. The derivative of this normalized record in $d$ at zero is $-2\sin t_g$, and the derivatives in $P,e$ vanish there. The mean geodesic record and the balanced record give an invertible block in $P,e$. The normalized derivative stays within $O(c+\delta)$ of this limiting nonsingular matrix, yielding a uniform lower bound on the normalized data differences by integration along a segment. To see sharpness, vary $d$ along a small admissible segment at fixed $P,Q$. The balanced report and $G_+$ remain fixed, and $G_-$ changes at order $\delta$ per unit change of $d$.

### A complementary preparation angle gives bounded inverse gain {#ou-native-mixed-complementary-angle}

Let $D(\alpha,t;u,v,e)$ be the optimized native distance. There is an exact identity

$$
D(\pi-\alpha,t;u,v,e)=D(\alpha,t;v,u,e).
$$

Left multiply both preparation rotations by the nominal half-turn and exchange the pair. This preserves distances, exchanges the cap radii and their independent offsets, and leaves the common shift the same. Each probe column is left rotated by the half-turn, while exchanging the reports negates each column difference. The map on lab frames is bijective, so the full box optimum is preserved. The diagonal frame also preserves the identity because the half-turn acts on its coordinates by signs.

Take one central strict geodesic record at $t_g$ and the two strict balanced records at angles $\pi/4,3\pi/4$ with the same $t_b$. Write $Q_+=e+2v$ and $Q_-=e+2u$. The balanced records are $\mathscr B(P,Q_+),\mathscr B(P,Q_-)$, and the geodesic record is $2\sin(t_g-P)\cos(\max(Q_+,Q_-)-P)$. At zero budgets the linearized first record has $P$ derivative $-2\cos t_g$, while the two balanced records have strictly negative derivatives in $Q_+,Q_-$, respectively. This gives an invertible triangular linear part. The nonsmooth angle $\max(Q_+,Q_-)-P$ is Lipschitz and of order $\rho$ on a budget neighborhood of radius $\rho$. The cosine correction and the other nonlinear remainders therefore have Lipschitz constant $O(\rho)$, which is smaller than half the minimum singular value of the linear part for small $\rho$. The three records give a uniform local inverse even across $u=v$. After finding $P,Q_+,Q_-$, recover $e=(Q_++Q_-)/2-P$, $u=(Q_--e)/2$, and $v=(Q_+-e)/2$. The two independent error budgets stay assigned to their original centers in all three measurements.

Write $c_b=-\partial_Q\mathscr B(0,0)>0$ and $p_b=\partial_P\mathscr B(0,0)$. With componentwise absolute error at most $\xi$ on the three separation records, the sharp limiting coefficients of scalar minimax error divided by $\xi$ are

$$
L_P=\frac1{2\cos t_g},\quad
L_d=\frac1{c_b},\quad
L_e=\frac{|p_b/c_b-1|}{2\cos t_g}+\frac1{c_b},\quad
L_u=L_v=\frac1{4\cos t_g}+\frac1{2c_b}.
$$

The limits mean that the lower and upper small-$\xi$ normalized errors both tend to the displayed value when the budget neighborhood then shrinks to zero. The coefficients are absolute row sums of the inverse linear map. The geodesic record gives the increment of $P$, the balanced difference gives the increment of $d$, and their mean gives that of $e$ after subtracting the $P$ contribution. Two feasible triples for the same noisy readout have clean records within $2\xi$ componentwise, and the midpoint of the compatible scalar range gives the upper bound. At an interior budget point off $u=v$, the record image contains an open neighborhood. Opposite record perturbations of size $\xi$ with the signs of the inverse row can share their midpoint observation, yielding the lower bound. The inverse remainder has size $O(\rho)$ relative to the record difference, so both bounds approach the same coefficient.
