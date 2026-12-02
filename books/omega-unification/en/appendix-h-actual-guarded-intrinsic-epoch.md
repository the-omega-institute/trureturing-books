# H.2.3 Positive Transfer on the Intrinsic Arc Body

## A positive short-arc transfer through the conical ends {#ou-actual-guarded-intrinsic-epoch}

`ARGUED` Use the intrinsic metric of the rotational arc body
$$
g=b^2\,d\lambda^2+R(\lambda)^2g_{S^2},
\qquad
b=\frac1{\sqrt2},\quad
R(\lambda)=b\cos\lambda-\frac12,\quad |\lambda|<\frac{\pi}{4}.
$$
Complete the two ends with one point each and let $\mu$ be normalized Riemannian volume. If $r$ is inward meridian distance from an end, then $R=r/\sqrt2-r^2/2+O(r^3)$. Thus the metric and volume in each end chart are uniformly comparable to those in polar Euclidean coordinates. The completed volume of a sufficiently small ball of radius $h$ is comparable to $h^3$, with constants uniform over the body. [The induced metric](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-matched-orthogonal-clocks)

Fix $1/\sqrt2<c<1$. For regular points define one leg's symmetric weight by
$$
W_h(x,y)=(h^2-d_g(x,y)^2)_+\mathbf1_{\{N(x)\cdot N(y)>c\}},
\quad
d_h(x)=\int W_h(x,y)\,d\mu(y).
$$
Here $N$ is the Gauss normal. The ends have measure zero. Normalize each row to obtain the Markov operator $A_h$ and put $P_h=A_h^2$. The stationary measure is $d_h\,\mu/\int d_h\,d\mu$, and $A_h$ is self-adjoint in its Hilbert space by symmetry of the weight. Hence $\langle F,P_h F\rangle=\|A_h F\|^2\ge0$. Reversibility and conditional independence at the link cut then give ordinary reflection positivity for all position cylinders observed at the two-leg epochs.

Both legs have normal angle less than $\arccos c$, so their combined endpoint normal angle is less than $2\arccos c<\pi/2$. The diffuse volume gives zero probability to an unchanged endpoint. For sufficiently small $h$, each selected leg can be traversed by a minimizing induced geodesic in the regular part. To check this near one end, the guard forces the angular directions in $S^2$ to have separation bounded by a constant $\psi_0<\pi/2$. At inward distances $r,s>0$, the route through that end has length at least $r+s$. A competitor goes to the smaller radius and then along the angular sphere, with length at most $|r-s|+R(\min(r,s))\psi_0<r+s$, since $R(v)\le v/\sqrt2$. The two different ends are too far apart for a small step.

The row sums satisfy $d_h(x)\asymp h^5$ uniformly. The upper bound follows from the volume estimate. In an end chart with $r\ge h/2$, use the ball of radius $\varepsilon h$ about $x$, with a sufficiently small fixed $\varepsilon>0$. A path of that length stays at radius at least $r-\varepsilon h$, so the angular change is at most a constant times $\varepsilon h/r$. The Gauss guard therefore holds throughout that ball and $W_h$ is bounded below there by a positive multiple of $h^2$. When $r<h/2$, use a sector of fixed small angular opening at radii $h/8$ through $h/4$, centered at the initial angular direction. It has volume comparable to $h^3$, the guard holds there, and its distance from $x$ is at most $3h/4$ by using the completed end for the distance estimate. The compact regular region uses the smooth Gauss map. This proves the lower bound.

On every compact regular patch the additional Gauss guard is eventually one on the support of the weight. In normal coordinates the radial weight becomes $(h^2-|\xi|^2)_+$. Its normalized covariance is $h^2 I/7$ to leading order, from the ratio
$$
\frac{\int_0^1 t^4(1-t^2)\,dt}{3\int_0^1 t^2(1-t^2)\,dt}=\frac17.
$$
The zeroth-order curvature term cancels in the row normalization. Taylor expansion for a smooth test function gives $A_h F=F+(h^2/14)\Delta_gF+O(h^4)$, and squaring gives $P_h F=F+(h^2/7)\Delta_gF+O(h^4)$ on the compact patch. The physical time used for this diffusive epoch model is $h^2/7$ per observed two-leg transition.
