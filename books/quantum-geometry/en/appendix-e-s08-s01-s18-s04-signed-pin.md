# E.8.1.18.4 The two signed fitting heights at the pin {#sec-appe-round-k4-signed-pin}

**Manual derivation.** Set the shared edge gain and both endpoint frames to $1$. A page has four unit-quaternion centers $P,Q,S,T$, with the Euclidean dot product on $\mathbb R^4$. For unit private points $y,z$, the fitting height is the minimum of five scores.

$$
 y\cdot P,\qquad y\cdot Q,\qquad z\cdot S,\qquad z\cdot T,\qquad y\cdot z
$$

The four face cosines are the adjacent dot products along $P,Q,T,S$. Any four unit centers give actual edge gains. Set the three gains from vertex $0$ to $1$ and the gains on the directed edges $12,23,31$ to $QP^{-1},PS^{-1},ST^{-1}$, respectively. The private frames are $yP^{-1},zS^{-1}$.

Let $e$ be near the critical defect $e_b$, and suppose all four face cosines are at least $k=\cos e$. Put $K=\cos(e/2)$ and $H=\sin(e/2)$. The pinned baseline $u$ is the positive root of $u=1-2(u/K)^2$. Write $j=u/K$ and $h=\sqrt{1-j^2}$. Use opposed reference centers $Ka\pm HU$ and $-Ka\pm HV$, where $a,U,V$ are unit vectors and $U,V$ are perpendicular to $a$. The critical reference is at $e=e_b$ and $U\cdot V=-u_b$, with $u_b=u(e_b)$. Here the actual centers are taken sufficiently close to such a critical reference. Write $H_+,H_-$ for the two signed private fitting heights and $s=\max(H_+,H_-)-u$ for the slack at the pin.

## How the two branches are determined

At opposed reference centers $Ka\pm HU$, $-Ka\pm HV$ with $U,V$ independent, take a unit vector $w_0$ perpendicular to $a,U,V$. If all five scores are at least $u$, then $y\cdot a\ge j$, $z\cdot a\le-j$, and $|y-z|^2\le 2(1-u)=4j^2$. Thus $y-z=2ja$ and all four center scores equal $u$. The common perpendicular component has length $h$ and is perpendicular to $U,V$. The only maximizing pairs are $y_0=ja\pm hw_0$, $z_0=-ja\pm hw_0$ with matching signs.

At either pair the first four score differentials in the private variables are independent. For $y$ the components along $a,U$ specify its two score variations, and the component along $w_0$ enforces tangency. For $z$ the corresponding directions are $a,V,w_0$. Weight each center score by $j/K$ and the mutual score by $1$. Their weighted sum is

$$
 1+2j^2-\tfrac12|y-z-2ja|^2 .
$$

Its differential vanishes, giving the unique linear relation among the five private differentials up to scale. After including the common height $x$ as a variable, the five equality constraints have independent differentials because the weights have positive sum. On their common tangent space, $\dot x=0$ and the weighted second variation is $-|\dot y-\dot z|^2$. If it vanishes, then $\dot y=\dot z$. This common vector preserves the four center scores and satisfies tangency, so it is perpendicular to $a,U,V,w_0$ and must vanish. The full constraint rank and this negative definiteness make the joint linearization of the equality and stationarity equations invertible.

Take small disjoint closed neighborhoods of the two reference pairs. At the reference centers the maximum on each neighborhood's boundary is strictly below $u$. For nearby centers each neighborhood therefore has an interior maximizer, and those maximizers approach their respective reference pairs. In the optimization with objective $x$ and all five scores constrained to be at least $x$, the constraint differentials remain independent. Extend the multipliers by zero on inactive constraints. They converge to the normalized positive weights at the reference pair, so all five constraints remain active at each nearby maximizer. The implicit function theorem gives a unique stationary equality fit in each neighborhood, whose height is the signed maximum $H_\pm$. The reference page also has a strict height gap outside the two neighborhoods, so the overall pinned height for nearby centers is $\max(H_+,H_-)$.

## The two heights in angle coordinates

Write the actual center pairs as $A m\pm U_1$ and $B n\pm V_1$. Here $m,n$ are unit mean directions, with $U_1\perp m$ and $V_1\perp n$. The inequalities $P\cdot Q=2A^2-1\ge k$ and $S\cdot T=2B^2-1\ge k$ give $A,B\ge K$. The three vectors $U_1,V_1,m-n$ remain independent near the reference. Choose their unit normal $w$ oriented near $w_0$. Write the common projection $m\cdot w=n\cdot w$ as $\sin\phi$ for $\phi$ near zero. Decompose the means as

$$
 m=\cos\phi\,m'+\sin\phi\,w,\qquad
 n=\cos\phi\,n'+\sin\phi\,w ,
$$

where $m',n'$ are unit vectors perpendicular to $w$ and to $U_1,V_1$, respectively. For $\sigma\in\{+1,-1\}$, take the trial pair

$$
 y=\sin\alpha\,m'+\sigma\cos\alpha\,w,\qquad
 z=\sin\alpha\,n'+\sigma\cos\alpha\,w .
$$

The two points are unit. Their center scores, in pairs, are $A\sin(\alpha+\sigma\phi)$ and $B\sin(\alpha+\sigma\phi)$. The mutual score is

$$
 y\cdot z=\cos^2\alpha+\sin^2\alpha\,(m'\cdot n')\ \ge\ \cos 2\alpha .
$$

For $0<x<K$, define

$$
 A_e(x)=\arcsin(x/K)-\tfrac12\arccos x .
$$

The identity $u=1-2j^2$ gives $A_e(u)=0$, and $A_e$ is strictly increasing. Put $x_\sigma=A_e^{-1}(\sigma\phi)$ and take $\alpha=\tfrac12\arccos x_\sigma$. Then $\alpha+\sigma\phi=\arcsin(x_\sigma/K)$. All four center scores are at least $x_\sigma$, as is the mutual score. The trial pair lies in the corresponding signed neighborhood, so $H_\sigma\ge x_\sigma$. Applying $A_e$ to both bounds and adding gives the exact inequality

$$
 A_e(H_+)+A_e(H_-)\ge0 .
$$

Since $\max(x_+,x_-)\ge u$, we have $s\ge0$. Write $H_{\mathrm{lo}}$ for the lower of the two branch heights. Then

$$
 H_{\mathrm{lo}}\ \ge\ A_e^{-1}\!\bigl(-A_e(u+s)\bigr)
   =u-s-\frac{A_e''(u)}{A_e'(u)}s^2+O(s^3).
$$

Matching the quadratic terms of $A_e(u-s+c s^2)$ and $-A_e(u+s)$ gives $c=-A_e''(u)/A_e'(u)$. The derivatives are

$$
 \begin{aligned}
 A_e'(x)&=\frac{1}{\sqrt{K^2-x^2}}+\frac{1}{2\sqrt{1-x^2}},\\
 A_e''(x)&=\frac{x}{(K^2-x^2)^{3/2}}+\frac{x}{2(1-x^2)^{3/2}} .
 \end{aligned}
$$

Because $u_b$ lies strictly between $0$ and $K_b=\cos(e_b/2)$, the remainder is uniform near $e_b$. At the critical defect the relation $K_b=\sin(e_b/2)(u_b/K_b)$ gives $K_b^2=(1-K_b^2)(1-u_b)/2$. Together with $K_b^2=2u_b^2/(1-u_b)$ it gives $2u_b^3-5u_b^2-2u_b+1=0$. Substitution of the root in $(0.300,0.301)$ gives a limiting curvature ratio of approximately $1.5283081772$.

## Physical pages attaining equality

Equality in the angle inequality forces $H_\sigma=x_\sigma$ for both signs. Each trial pair then maximizes its signed fit, so all five constraints are active. The center scores force $A=B=K$ and the mutual score forces $m'=-n'$. Thus the mean directions must have the following symmetric form for orthogonal unit vectors $a,w$.

$$
 m=\cos\phi\,a+\sin\phi\,w,\qquad
 n=-\cos\phi\,a+\sin\phi\,w .
$$

Both half-differences have length $H$ and lie in the common plane $\{a,w\}^{\perp}$. Choose unit vectors $U,V$ in this plane, set $P,Q=Km\pm HU$ and $S,T=Kn\pm HV$, and write $d=U\cdot V$. The face cosines are

$$
 \begin{aligned}
 P\cdot Q=S\cdot T&=k,\\
 P\cdot S=Q\cdot T&=-K^2\cos(2\phi)+H^2d .
 \end{aligned}
$$

The face bounds allow $d\ge d_\phi=(k+K^2\cos(2\phi))/H^2$. Taking $d=d_\phi$ gives exact defect $e$ on all four faces. As $(e,\phi)\to(e_b,0)$, $d_\phi\to-u_b\in(-1,1)$, so two independent unit vectors in the plane realize this choice.

For these symmetric centers the trial pair for each sign gives five scores equal to $x_\sigma$. With $\alpha=\tfrac12\arccos x_\sigma$ and the sign fixed, vary $y$ or $z$ along the unit tangent in $\operatorname{span}\{a,w\}$ that increases its own $\alpha$. Each of its two center score derivatives is $K\cos(\alpha+\sigma\phi)$, and the mutual score derivative is $-\sin 2\alpha$ for either variation. Along private tangents in $\{a,w\}^\perp$, the two center derivatives cancel and the mutual derivative vanishes. Thus weighting each center score by

$$
 \frac{\sin 2\alpha}{2K\cos(\alpha+\sigma\phi)}
$$

and the mutual score by $1$ makes the weighted differential zero. The weights are positive after normalization and tend to the normalized reference weights. Uniqueness of the stationary equality fit in each signed neighborhood now identifies the actual heights as $H_\sigma=x_\sigma$. These symmetric pages are therefore precisely the equality cases near a critical reference page. At every fixed $e$ sufficiently close to $e_b$, choosing $\phi=A_e(u+s)\ge0$ and $d=d_\phi$ attains the reflected bound for every sufficiently small $s\ge0$. The quadratic coefficient is attained as well.
