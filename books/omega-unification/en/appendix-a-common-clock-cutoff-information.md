# Directional Information at the Calibrated Zero Cutoffs

## Gaussian information and the minimum registration menu

In the regime $nh\to\infty$ the calibrated line experiment has information tensor $I=8B$. For an edge with adjacent density values $a,b$, let $m=(a+b)/2$, $\eta=(b-a)/(a+b)$, and $\varphi_2$ be the density of a centered normal of variance two. Then
$$
I=\frac1{4\pi}\sum_{i,e} J(a,b)\int_e (x\times n_e)(x\times n_e)^{\mathsf T}\,ds,\qquad
J(a,b)=\frac{(b-a)^2}{m}\int_{\mathbb R}
   \frac{\varphi_2(t)^2}{1-\eta^2\operatorname{erf}(t/2)^2}\,dt .
$$
The formula for $J=\int q'^2/q$ pairs the normal coordinates $t$ and $-t$. The leading term is $J_0=(b-a)^2/(2m\sqrt{2\pi})$. The quotient $J/J_0$ is bounded below by $1+\eta^2(2/\pi)\arcsin(1/3)$ and above by that value plus $\eta^4/(1-\eta^2)$, with the bounds interpreted for $a\ne b$. Indeed, for a standard normal $Z$, the expectation of $\operatorname{erf}(Z/2)^2$ is the expected product of the signs of $Z+\sqrt2 Z_1$ and $Z+\sqrt2 Z_2$ with independent standard normals $Z_1,Z_2$. The two normals have correlation $1/3$, so the probability of opposite signs follows from the angle between their directions in the two-dimensional isotropic normal plane. The residual bound follows from the geometric series.

For a latitude edge at height $z$ the matrix integral is $\sqrt{1-z^2}\int e_\phi e_\phi^{\mathsf T}d\phi$. For a meridian integrate the outer product of $\cos\lambda\,e_z-\sin\lambda\,e_r$ with respect to latitude $\lambda$. Using the address order above, the interval replay gives the following values in units of $10^{-6}$.

| Cutoff | $I_{xx}$ | $I_{yy}$ | $I_{zz}$ | $I_{xy}$ | $I_{xz}$ | $I_{yz}$ | $\operatorname{tr}(I)/3$ |
|---|---:|---:|---:|---:|---:|---:|---:|
| $4597.82$ | 1.678537 | 1.824986 | 0.578642 | 0.065377 | 0.336897 | 0.129312 | 1.360722 |
| $4597.83$ | 1.729450 | 1.819895 | 0.583621 | 0.108898 | 0.385030 | 0.134985 | 1.377655 |
| Sum | 3.407987 | 3.644882 | 1.162263 | 0.174274 | 0.721926 | 0.264297 | 2.738377 |

All three cross terms are strictly positive. Sign changes of the shifted characteristic determinant enclose the three eigenvalues of the summed tensor in $(0.934659,0.934661)$, $(3.398395,3.398397)$ and $(3.882074,3.882077)$ in the same units. For equal sample counts $n$ at both cutoffs this sum is the information at angular scale $\sqrt{h/n}$.

### Three recorded frames attain exact isotropy

A recorded pre-return registration $F$ conjugates the information tensor to $FIF^{\mathsf T}$. Averaging over the frame labels preserves trace, so the least eigenvalue of any design is at most $\mu=\operatorname{tr}(I)/3$. Choose an oriented eigenbasis and cyclically permute it in three equally weighted frames. The average is exactly $\mu$ times the identity. For the summed tensor this raises the worst-axis information by a factor between $2.92$ and $2.94$. With a single-cutoff budget, $4597.83$ has the larger trace per observation.

For a fixed anisotropic tensor, two frames can attain isotropy only if the centered tensor $D=I-\mu\operatorname{Id}$ has zero determinant. Indeed, the two rotated copies of $D$ would have to cancel with positive weights. Their Frobenius norms force equal weights, so the spectrum of $D$ would be invariant under negation. In dimension three this requires a zero eigenvalue and suffices, by swapping the opposite eigenvalues with an orientation-preserving frame. For both cutoffs the interval replay gives strictly negative centered determinant, even for the entrywise interval hull of their centered tensors. Therefore two frames also cannot cancel when they use different cutoff mixtures. Three is the minimum here. This finite exact isotropy holds in the Gaussian information experiment, where the edge terms are quadratic in the rotation axis.

## Worst-axis resolution with a fixed registration {#ou-two-cutoff-axis-minimum}

Use the actual cumulative densities at $T_-=4597.82$ and $T_+=4597.83$ and count each observation once. For an unoriented body axis $v$ of unit length let $A_-(v)$ and $A_+(v)$ be the two local squared Hellinger slopes, in the convention $H^2=1-\operatorname{affinity}$. If a fraction $p$ of the total sample is assigned to $T_+$, its worst-axis slope is $M(p)=\min_{|v|=1}((1-p)A_-(v)+pA_+(v))$. Here the preparation is held in a fixed registered frame. [Calibrated edge law and the common-clock comparisons](appendix-a-common-clock-two-axis-observation.md)

Arb certification over all axes gives these intervals in units of $10^{-6}$.

| Upper-cutoff fraction $p$ | Lower bound for $10^6M(p)$ | Upper bound |
| ---: | ---: | ---: |
| 0 | 0.586388 | 0.586390 |
| $1/2$ | 0.585729 | 0.585732 |
| 1 | 0.584654 | 0.584657 |

The lower-cutoff slope has a unique unoriented minimizing axis. In the registered coordinates its representative is proportional to $(x,y,1)$ with $-0.198<x<-0.194$ and $-0.081<y<-0.076$. In particular the vertical axis is strictly less difficult to distinguish. At that minimizer, $A_+-A_-<-10^{-10}$. Consequently $M(p)$ strictly decreases with $p$ and the unique fixed-frame maximin allocation is $p=0$. If both cutoffs must be sampled with a prescribed minimum upper share, the best admissible share is that minimum.

To construct the certificate, write the normal speed of any edge as $f_v(\theta)=z\cos\theta+h\sin\theta$ with $z=c\cdot v$ and $h=d\cdot v$ for orthonormal vectors $c,d$. On meridians the two vectors are $e_z,-e_r(\phi)$ and the angle variable is latitude. On latitude edges the vectors are $-e_y,e_x$, the angle variable is longitude, and the edge radius is included in its weight. The antiderivative is $Q_v(\theta)=z\sin\theta-h\cos\theta$. Every arc is shorter than $\pi$. With no interior sign change its absolute flux is $|Q_v(b)-Q_v(a)|$. With an interior sign change it is $2\sqrt{z^2+h^2}-|Q_v(a)+Q_v(b)|$. In the latter case the sum of the endpoint primitives has the sign of the single extremum, because the two endpoint distances to the extremum add to less than $\pi$.

Any fixed sign choice along an arc gives a linear supporting bound for its absolute flux. At a chart midpoint the replay uses the exact sign change when the endpoint signs certify it. If an endpoint sign is undecided, any constant sign still gives a valid supporting bound. The cumulative squared root-density jumps are nonnegative and the antipodal arcs have equal contributions, so the supporting vectors sum with the original Hellinger weights. Three coordinate charts with one coordinate fixed to $+1$ and the other two in $[-1,1]$ cover all axes up to sign. On each rectangular box, let $g$ be the supporting vector from its midpoint. If $g\cdot w_i>L\|w_i\|$ at every corner $w_i$, then the same bound holds throughout the box for $L>0$. Apply linearity to a convex combination of the corners and then the triangle inequality to its norm. Adaptive subdivision verifies the three lower bounds. The upper witnesses have chart coordinates $(-0.195973,-0.078603,1)$, $(-0.210812,-0.083126,1)$, and $(-0.224310,-0.086914,1)$.

For $p=0$, every certified box either exceeds the upper witness or lies in the stated minimizer rectangle and has the strict cutoff slope difference there. The latter check uses the exact midpoint difference and its Lipschitz bound given by the sum of each absolute edge-weight difference times its arc length. All endpoint signs are fixed on the rectangle. Let $S_-$ denote the homogeneous extension of $10^6 A_-$ and let $m_-=10^6 M(0)$. The replay bounds the Hessian of $S_-(x,y,1)-m_-\sqrt{1+x^2+y^2}$ throughout the rectangle by a positive definite interval test. Its only non-affine edge terms are the crossed-arc square roots. A zero of this nonnegative strictly convex function is unique. Finally, evaluating the mixed allocation at the minimizing lower-cutoff axis gives $M(p)\le M(0)-10^{-10}p$. The infimum of affine functions of $p$ is concave, so its secant slopes on the right are bounded by this negative slope, which proves strict decrease.

### The 24 recorded cube registrations

Now sample uniformly from the 24 orientation-preserving signed coordinate permutations, and record the chosen frame. At either cutoff the worst axes of the averaged slope are exactly the three coordinate axes as unoriented lines. The two worst-axis slopes are enclosed in $(1.181423,1.181424)\cdot10^{-6}$ and $(1.199504,1.199506)\cdot10^{-6}$ at $4597.82$ and $4597.83$, respectively. Because the two averages attain their minima on the same axes, the worst-axis slope of their mixture is affine in the cutoff share. Its maximum is attained by using $4597.83$ for all recorded observations. The finite menu therefore retains more than $92\%$ of the Haar worst-axis slope at $4597.83$ with the same fixed calibration.

The average is invariant under all signed permutations because the original slope is even under reversal of the axis. It suffices to cover $w=(1,x,y)$ with $0\le x,y\le1$. Let $A$ be the scaled averaged value at $e_1$, and separate out the rotated latitude arcs whose speed planes are perpendicular to $e_1$. Their homogeneous contribution $L(x,y)$ is invariant under the two sign flips and under interchange of $x,y$. Convexity gives $L(x,y)\ge L(1,0)\max(|x|,|y|)$. The other arcs are invariant as a collection under the transverse sign flips, so their homogeneous contribution at $w$ is at least $A$. Thus the total is at least $A+D\sqrt{x^2+y^2}$, where $D=L(1,0)/\sqrt2$. The replay verifies $2D>A\sqrt2/8$ at both cutoffs. On $0\le x,y\le1/8$, the inequality $\sqrt{1+r^2}\le1+r^2/2$ with $r=\sqrt{x^2+y^2}$ now gives a strict bound above $A\|w\|$ whenever $r>0$. The same supporting-vector calculation as before covers the remaining boxes and proves strictness there too.

The same cutoff allocation is optimal for the worst-axis leading Chernoff information with this recorded menu. For parameter $0\le\lambda\le1$ expand one complement of the Chernoff affinity as $1-\int p^\lambda q^{1-\lambda}$. Its leading coefficient on a boundary strip is the strip width times

$$
\lambda a+(1-\lambda)b-a^\lambda b^{1-\lambda},
$$

where $a,b$ are the two densities in their directed order on that strip. The weighted arithmetic term integrates to one exactly, yielding this expression even across the two directions of boundary motion. The same vertex and strip estimates give the expansion uniformly in $\lambda$. Its value at $\lambda=1/2$ is the Hellinger slope, and maximizing over $\lambda$ can only increase it. At each coordinate axis the recorded permutation group contains a rotation reversing the body axis, so the averaged coefficient is symmetric in $\lambda$ and $1-\lambda$. It is concave in $\lambda$ and is maximized at $1/2$ on those axes. Thus the minimum over axes of the optimized Chernoff coefficient equals the certified worst-axis Hellinger slope. This equality holds for each fixed cutoff share with the cube menu.

The optimal fixed-frame allocation also persists for the leading Chernoff information. Write $a=m e^u$, $b=m e^{-u}$ for the two levels on a directed strip. The replay verifies $|u|<\eta=1/200$ at both cutoffs. If $D_\lambda(v)$ is the leading Chernoff coefficient after summing the strips at one cutoff and $A=D_{1/2}(v)$, the first derivative at $1/2$ satisfies $|D'_{1/2}|\le (2\eta\cosh\eta/3)A$. Indeed the strip derivative is $2m(\sinh u-u)$ and the strip coefficient at $1/2$ is $m(\cosh u-1)$. The exponential term gives $-D''_\lambda\ge (8e^{-\eta}/\cosh\eta)A$ uniformly. The inequalities follow by integrating the derivatives of $\sinh$ and $\cosh$ on $[-\eta,\eta]$. Maximizing the resulting quadratic upper bound yields

$$
A\le \max_\lambda D_\lambda\le (1+\rho)A,\qquad
\rho=\frac{\eta^2e^\eta\cosh^3\eta}{36}.
$$

At the lower cutoff the upper witness multiplied by $1+\rho$ is still smaller than $0.586390\cdot10^{-6}$. Hence every minimizer of the lower-cutoff Chernoff coefficient lies in the boxes where the replay verifies $A_+-A_-<-10^{-10}$. The maximum possible Chernoff excess at the upper cutoff is smaller than $10^{-10}$, from $\rho$ times the sum of the edge weights multiplied by arc lengths. At a minimizing axis for the pure lower-cutoff design, the upper-cutoff Chernoff coefficient is therefore strictly smaller. The maximum over $\lambda$ of any mixed coefficient is at most the same mixture of the single-cutoff maxima. Evaluating it at that axis proves that the pure lower-cutoff allocation uniquely maximizes the worst-axis leading Chernoff information in the fixed frame.

## Three recorded cube frames in the sharp cutoff experiment {#ou-sharp-three-cube-frames}

Use the calibrated cutoffs $T_-=4597.82$ and $T_+=4597.83$. A design draws a proper signed coordinate permutation $F$ together with a cutoff and records both choices. Write $A_j(v)$ for the squared Hellinger slope at cutoff $j$ in the fixed frame, with $H^2=1-\mathrm{affinity}$. In the convention that $F$ maps the test axis into the registered coordinates, the recorded design has slope $\sum_{F,j}w_{F,j}A_j(Fv)$. We minimize this slope over all unit axes $v$. Choosing a cutoff conditional on a frame is allowed.

Let $B_\square$ be the worst-axis slope of the uniform 24-frame design using $T_+$ throughout. The coordinate-axis certificate above gives $1.199504<10^6B_\square<1.199506$. This is also the best worst-axis Hellinger slope over all recorded cube-frame designs. To see it, average any design over all right translations $F\mapsto FG$ in the cube rotation group. For each $v$ the new slope averages the old slopes at $Gv$, so it is at least the old worst-axis slope. The averaged design is uniform in frames at each cutoff. Both uniform cutoff slopes attain their minima on the coordinate axes and the upper-cutoff minimum is larger. Thus all observations can be assigned to $T_+$ to attain $B_\square$.

Now use $T_+$ for every observation and draw just these three frames, with the listed probabilities.

| $F(x,y,z)$ | Probability |
| --- | ---: |
| $(x,y,z)$ | $33744494/10^8$ |
| $(x,z,-y)$ | $30348190/10^8$ |
| $(-z,y,x)$ | $35907316/10^8$ |

For an edge whose normal velocity has coefficient vectors $c,d$, the frame replaces them by $F^{\mathsf T}c,F^{\mathsf T}d$. Give the rotated edge its original squared root-density jump weight times the frame probability. The resulting homogeneous slope is a sum of nonnegative multiples of absolute edge fluxes. In each of the three projective coordinate charts, the midpoint of each tested box supplies a linear supporting bound, constructed by choosing a fixed sign function along each edge. Certifying that the sum of these linear forms exceeds $1.19810\|v\|$ at each corner in units of $10^{-6}$ gives the same inequality throughout the box by linearity and the triangle inequality. Arb interval arithmetic covers all axes with 991 tested boxes. Evaluating at the axis proportional to $(-0.94474306810,-0.16791953471,1)$ gives an upper witness. Thus the minimum in units of $10^{-6}$ lies in $(1.19810,1.198105)$, and this design retains more than $99.88\%$ of $B_\square$.

For any design using at most two proper cube frames, choose the axis that the heavier frame sends to $e_z$. At either cutoff, $10^6A_j(e_z)<0.644972$. The lighter frame sends this axis to a signed coordinate vector, where $10^6A_j<1.514334$ at either cutoff. The first bound applies to at least half the observations. The second bound exceeds the first, so the design has worst-axis slope less than $1.079653\cdot10^{-6}$. The strip bound above gives the same witness for optimized leading Chernoff information, bounded there by $(1+\rho)1.079653\cdot10^{-6}<0.901B_\square$. The uniform cube design has the same worst-axis Hellinger and leading Chernoff slopes. Three recorded proper cube frames are therefore necessary and sufficient to retain $99.88\%$ of the uniform cube benchmark in either slope.

## Two arbitrary rotations fall short of the three-frame guarantee {#ou-sharp-arbitrary-two-frame-bound}

Use the same two calibrated cutoffs and write $a_j=10^6 A_j$. Allow any two frames in $SO(3)$ and a cutoff distribution conditional on each frame. Over all unit axes $v$, the replay bounds $a_j(v)<1.70$ at both cutoffs. At the unit axis $v_*$ proportional to $(-0.195973,-0.078603,1)$ it bounds both slopes by $0.586390$. Relabel the frames so that the first has probability $w\ge1/2$. Choose the test axis $F_1^{-1}v_*$. Its two contributions are bounded by the tilted-axis estimate and the all-axis estimate, respectively. Therefore every two-frame design has worst-axis slope strictly below

$$
w\,0.586390+(1-w)1.70\le1.143195<0.954\,(10^6 B_\square).
$$

For the global upper bound, the absolute edge-flux formula on each representative arc uses a unit velocity coefficient $c_e\cos t+d_e\sin t$. The triangle inequality gives $|a_j(v)-a_j(v')|\le L_j\|v-v'\|$ with $L_j=\sum_e w_{je}\,\mathrm{length}(e)$. Cover the sphere up to reversal by the three projective charts with a fixed coordinate $+1$. On a dyadic rectangle, let $z$ be its chart midpoint and $\rho$ its half-diagonal length. For every chart vector $x$ in the rectangle, both $\|x\|$ and $\|z\|$ are at least one. The identity

$$
\|x-z\|^2=(\|x\|-\|z\|)^2+\|x\|\|z\|\left\|x/\|x\|-z/\|z\|\right\|^2
$$

then gives $a_j(x/\|x\|)\le a_j(z)/\|z\|+L_j\rho$. The replay recomputes the 60 antipodally paired arcs at the calibrated cutoffs. It encloses each midpoint flux with the signed endpoint speeds and subdivides until this upper bound is below $1.70$ for both cutoffs in every rectangle. Thus the bound covers all axes even when neither frame preserves the coordinate axes. Together with the exhibited design above, three recorded frames are the minimum to retain $99.88\%$ of $B_\square$ among arbitrary proper rotations.
