# Finite Signed Hopf Transport from Two Comparisons

## Two unsigned phase readings recover the endpoints {#ou-finite-signed-hopf-grid}

Use the centered zero–π S arc and upper semicircle of radius $R=1/2$, with common arclength coordinate $s\in[0,L]$, $L=\pi R$. Put $m=L/2$, $c=R/(1+R^2)$, and

$$
a(s)=\frac{\operatorname{sgn}(s-m)R\sin^2((s-m)/R)}
           {1+R^2\sin^2((s-m)/R)}.
$$

In the oriented carrier plane the Hopf connection has arclength coefficients $a(s)$ on the S arc and $-c$ on the outer arc. Radial closures contribute zero. For a common history with endpoint coordinates $x,y$ the resulting angles are $I=\int_x^y a(s)\,ds$ and $-c(y-x)$. Their difference is $I+c(y-x)$. Retracing cancels in both integrals. A coherent transverse comparison of the two phases and the outer-arc comparison give the deficits

$$
D_J=\sin^2(I+c(y-x)),\qquad D_O=\sin^2(c(y-x)).
$$

**Endpoint recovery.** The two deficits determine $\{x,y\}$ whenever $x\ne y$. Indeed $a$ is strictly increasing and odd about $m$, and $c+a\ge0$. Its integral after adding $c$ over the whole carrier is $cL=\pi/5$. Thus the two absolute phase angles are $\arcsin\sqrt{D_J}$ and $\arcsin\sqrt{D_O}$ on their unique branches. Write $d=|y-x|$ and $l=\min(x,y)$. The outer comparison gives $d=\arcsin\sqrt{D_O}/c$. The coherent comparison gives

$$
\frac{\arcsin\sqrt{D_J}}{d}-c
 = A_d(l),\qquad A_d(l)=\int_0^1 a(l+du)\,du.
$$

The moving average is strictly increasing on $[0,L-d]$, so its value fixes $l$. At $d=L$ the endpoints are $0,L$. At $d=0$ both deficits vanish for every position.

**Time orientation.** For a grid whose first three positions are distinct, the first two unordered endpoint sets share exactly the middle position. This orders the first pair. Each later nonconstant interval then supplies the other endpoint of its reconstructed pair. A zero length identifies equal consecutive positions once either position is known. In the stationary folded Brownian model, every pair of coordinates at distinct deterministic times has a joint density, so a fixed grid with at least two intervals satisfies the distinctness condition almost surely. The reconstructed coordinates give the signed canonical tangent and radial-closure phases for every interval between grid times. One relative comparison channel on its own permits translation in the coordinate $Q(s)=\int_0^s(c+a(u))\,du$ for finite grids in the interior. These translations preserve every pairwise relative angle.

## Stability for short intervals {#ou-finite-signed-hopf-grid-stability}

For fixed $R$, the three zeros of $a'$ are $0,m,L$. The nonnegative derivative is bounded below by a positive constant times the distance to this set. Integrating over an interval of length $h$ gives $a(s+h)-a(s)\ge c_R h^2$ for a constant $c_R>0$. For example the subset of the interval within distance $t$ of the three zeros has length at most $6t$. The same bound under the moving average gives $A_e'(l)=[a(l+e)-a(l)]/e\ge c_R e$.

Suppose each comparator is estimated with $M$ conditionally independent Bernoulli shots on the fixed history. For success probability $\sin^2\theta$, the estimator $\arcsin\sqrt{\overline{Y}}$ has tail $2e^{-M\beta^2}$ at angle deviation $\beta$. The binomial Chernoff bound applies because the divergence to angle $\theta'$ is at least $-2\log\cos(\theta'-\theta)\ge|\theta'-\theta|^2$. The cosine is the affinity of the two Bernoulli laws. Hence an angle error $\beta$ at each comparison gives endpoint error at most $C_R\beta/d^2$ when $\beta\le cd/4$. To obtain this bound, estimate $d$ from the outer angle, divide the relative angle by the estimated length, and invert the estimated moving average using its derivative bound. Clip the length and moving average to their admissible ranges. Adjacent intervals can be matched by closest pair whenever the resulting position error is less than one quarter of the smallest separation in any consecutive triple.

For a short interval with fixed $d$ and $0\le l\le d$, the statistical order is sharp. There $c+a(s)$ is comparable to $s^2$, so the relative angle and the S-arc angle change by at most $C_R d^2|\Delta l|$ when $l$ varies. The product of their Bernoulli affinities stays bounded away from zero when $|\Delta l|$ is a sufficiently small constant times $\min(d,1/(d^2\sqrt M))$. The two-point testing bound then forces expected positional error at least a constant times that quantity, even if the S-arc comparator is also supplied.

These are geometric comparisons on one history. Using a Riemann-zero or native-gate channel to supply the coherent relative fidelity requires a calibration of that channel. The frozen [critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) places every retained nontrivial zero on $\operatorname{Re}\rho=1/2$. The finite inverse uses the same connection angles for any retained mark when these comparisons have been calibrated.
