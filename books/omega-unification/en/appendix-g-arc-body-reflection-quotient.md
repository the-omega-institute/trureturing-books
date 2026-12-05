# Reflection Quotients and Proper Time of the Arc Body

[Arc-body registration and tangent transport](appendix-a-actual-body-transport.md)

## A global perpendicular report and its reflection quotient {#ou-actual-body-global-hopf-quotient}

`ARGUED` On the selected three-dimensional spindle, write $q=\cos\theta+\sin\theta(\cos\phi\,i+\sin\phi\,j)$ for $0\le\theta\le\pi/2$. The one-axis report with the perpendicular analyzer is
$$
H_k(q)=(\sin(2\theta)\sin\phi,-\sin(2\theta)\cos\phi,\cos(2\theta)).
$$
It is independent of $\phi$ at the tips and gives a continuous bijection from the closed spindle boundary to the unit sphere. The actual reflection $\theta\mapsto\pi/2-\theta$ changes only its last coordinate. With the body metric $d\theta^2/2+r(\theta)^2d\phi^2$, the radial stretch is $2\sqrt2$ and the transverse stretch is $\sin(2\theta)/r(\theta)=2(1+\cos\theta+\sin\theta)$. These give the sharp global report-chord bounds
$$
\frac{4\sqrt2}{\pi}\,d_{\rm body}(x,y)
\le |H_k(x)-H_k(y)|
\le 2(1+\sqrt2)\,d_{\rm body}(x,y).
$$
The intrinsic report distance is between $2\sqrt2$ and $2(1+\sqrt2)$ times body distance by integration on regular paths and completion at the tips. The ratio of spherical chord to arclength is between $2/\pi$ and $1$. The tip pair realizes the lower chord bound, and short angular secants at the waist approach the upper bound.

With $q=a+bi+cj$, the equatorial report $P(q)=(2ac,-2ab)$ takes values in the closed disk and identifies exactly the body reflection classes. Write $u,v$ for two reports, $b_0=|u-v|$, and $D$ for the smallest full-sphere chord after either point may be reflected. Matching the signs of the hidden coordinates gives
$$
D^2=b_0^2+\big(\sqrt{1-|u|^2}-\sqrt{1-|v|^2}\big)^2.
$$
If $r_0=|u|\ge s_0=|v|$, then $s_0\ge|r_0-b_0|$. Hence the height difference is at most $\sqrt{1-(r_0-b_0)^2}-\sqrt{1-r_0^2}$. This expression increases for $b_0/2\le r_0\le1$, because $x/\sqrt{1-x^2}$ increases on $(-1,1)$. Its maximum at $r_0=1$ gives the sharp bounds $b_0\le D\le\sqrt{2b_0}$. Two equatorial reports attain the lower bound. The reports $(1,0),(1-b_0,0)$ attain the upper bound.

Let $d_I([x],[y])=\min(d_{\rm body}(x,y),d_{\rm body}(x,Iy))$, where $I$ is the body reflection. The largest pairwise quotient distance for equatorial report discrepancy at most $\delta\le1$ is
$$
\frac{1}{\sqrt2}\arcsin\sqrt{\delta/2}
=\frac{\sqrt{\delta}}{2}+O(\delta^{3/2}).
$$
Indeed the report quotient arclength is $2\arcsin(D/2)$, and the two extremal disk points have full representatives on a common meridian for $\delta\le1$. Their body distance attains the radial stretch bound. Thus the reflection-invariant projection preserves the exact classes and has a square-root inverse modulus at the waist. [Proof and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304837015)

## Proper time of a timed reflection quotient {#ou-actual-body-quotient-proper-time}

`ARGUED` Use the static product metric in units $c=1$ and an absolutely continuous lift $q$ with $|\dot q|_g\le1$ almost everywhere. With exact continuous timed reports, the reflection quotient determines its proper time. At any body point $x$ fixed by $I$, the quotient distance to a nearby point is exactly the body distance. At $x\ne Ix$ the same holds for all $y$ with $d_{\rm body}(x,y)<d_{\rm body}(x,Ix)/2$ by the triangle inequality. Thus an absolutely continuous lift has the same metric speed almost everywhere as its quotient path, and its proper time is the integral of $\sqrt{1-|\dot{\pi q}|^2}$ along the timed quotient.

Two disjoint smooth meridian excursions $\alpha_1,\alpha_2$ from the waist give paths at $\theta(t)=\pi/4+\alpha_1(t)\pm\alpha_2(t)$. They share endpoints, all timed disk reports and proper time. Between the two excursions at nonzero values $a_1,a_2$, the full report overlaps are $\cos(2(a_1-a_2))$ and $\cos(2(a_1+a_2))$, giving different positive-overlap logarithmic clock readings for small excursions.

The disk projection also changes the deterministic noise scale. With a stationary waist path as one candidate, use $\theta_\delta(t)=\pi/4+a\sin(2\pi m t/L)$ as the other, where $a$ is a small fixed multiple of $\sqrt\delta$ and the integer $m$ has order $a^{-1/4}$. The signed endpoints agree, the paths have uniformly bounded $C^{3,1}$ norms and the disk report difference is at most $2a^2\le\delta$ throughout. The body speed squared of the moving path is $\dot\theta_\delta^2/2$. Its proper-time deficit has leading term $\pi^2a^2m^2/(2L)$, of order $\delta^{3/4}$. One common noisy report therefore forces a worst-case error at least a fixed multiple of $\delta^{3/4}$, even with continuous sampling. [Proof and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304978990)

The same rate is an upper bound for the clock deficit near a stationary waist report. A disk history at uniform distance $O(\delta)$ from that report has $|\theta-\pi/4|=O(\sqrt\delta)$ and azimuth error $O(\delta)$. A one-sided four-point derivative formula reproduces cubics and bounds $\|f'\|_\infty$ by $C(\|f\|_\infty/h+h^3)$ for a bounded $C^{3,1}$ coordinate difference. Taking $h$ of order $\|f\|_\infty^{1/4}$ gives radial speed $O(\delta^{3/8})$ and angular speed $O(\delta^{3/4})$. Thus the body speed squared and the total proper-time deficit are $O(\delta^{3/4})$. [Stationary waist upper bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305068130)

## A relative reflection sign in the right-join clock {#ou-actual-body-right-join-parity}

`ARGUED` For a three-point comparison with middle report $B$ on the waist, denote the equatorial reports by $p_A,p_B,p_C$ and the nonzero hidden height magnitudes of $A,C$ by $a,c$. Both leg overlaps, $u=p_A\cdot p_B$ and $v=p_C\cdot p_B$, are known. With $w_0=p_A\cdot p_C$, the direct overlap is $w=w_0\pm ac$ according to the relative signs of the heights. The positive-overlap logarithmic clock is additive when $w=uv$. If $|uv-w_0|\ne ac$ then neither parity gives additivity. If $|uv-w_0|=ac$ exactly one does. A common reflection preserves the relative sign.

For $A=(49,10,10)/51$, $B=(1,0,0)$ and $C=(49,-10,10)/51$ in full report coordinates, the registered spinor rays are $61-10i+49j$, $1+j$ and $61+10i+49j$. Reflecting $C$ gives ray $41+10i+49j$ with the same equatorial report. The two leg overlaps stay $49/51$. The direct overlap is $2401/2601$ with $C$, giving exact additivity, and $2201/2601$ with the reflected lift, giving a direct-minus-folded defect $\log(2401/2201)$ on the unit log-clock scale. This is an exact right angle in the report sphere. The pullbacks of its two report tangent directions have nonzero inner product in the actual body metric because its two reciprocal squared stretches are unequal. [Rational replay and proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305083357)

A continuous exact disk record gives the magnitude of the omitted height $z$ through $z^2=1-|P|^2$. For a finite-order zero of a smooth height, the sign changes across the zero precisely at odd order. At a flat enough zero, smooth reflected continuations can preserve the disk record and leave the sign undetermined. If the height is analytic on a connected interval, two compatible analytic heights satisfy $(z_1-z_2)(z_1+z_2)=0$. The identity theorem makes one global choice of sign sufficient. The frozen critical-line statement [@thm-ou-ch03-imported-rh] supplies $\rho=1/2+i\gamma$ for the nontrivial zeros. A model height prepared as a finite real trigonometric sum at selected ordinates $\gamma$ is analytic, so the global sign conclusion applies to it. An infinite zero law needs its own time-regularity estimate. [Signed lift from an exact timed quotient](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305185516)
