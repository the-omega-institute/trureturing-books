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

## The Friedrichs limit of the guarded epochs {#ou-actual-guarded-friedrichs-limit}

`ARGUED` Keep the symmetric guarded weight $W_h$, one-leg transfer $A_h$, and squared transfer $P_h$ above. Put $Z_h=\int d_h\,d\mu$, $\rho_h=d_h/Z_h$, and $\tau_h=h^2/14$. The volume and row bounds make $\rho_h$ and its inverse uniformly bounded. At each regular point the normal-coordinate cap integral gives $d_h/h^5$ the same positive limit, since the Gauss guard is eventually inactive there. Dominated convergence gives the same limit for $Z_h/h^5$, so $\rho_h\to1$ almost everywhere.

Use the common Hilbert space $L^2(\mu)$ by identifying $f$ in the stationary space with $v=\sqrt{\rho_h}f$. The nonnegative one-leg difference operator has quadratic form
$$
\mathcal E_h(v)=
\frac{1}{2\tau_h Z_h}\iint W_h(x,y)|f(y)-f(x)|^2\,d\mu(y)d\mu(x).
$$
These forms converge to the Friedrichs energy $\int|\nabla_g v|^2\,d\mu$.

For the lower bound, suppose $v_h$ converges weakly and has bounded energies. The functions $f_h=v_h/\sqrt{\rho_h}$ have the same weak limit. This follows by testing against fixed functions and using strong convergence of the bounded density multipliers. In a compact regular chart write $y=\exp_x(h\xi)$ in a local orthonormal frame. The rescaled form there is the squared difference quotient integrated against the limiting normalized weight $(1-|\xi|^2)_+$ on the unit ball. The normal-coordinate Jacobian is $1+O(h^2)$. For a compactly supported smooth test $\varphi(x,\xi)$, change variables in the first term of the quotient with $x\mapsto\exp_x(h\sum_j \xi_j e_j(x))$. Its weak limit is the distributional derivative against the vector field $\sum_j\xi_j e_j(x)$, by the first-order Jacobian formula. Testing with the components of $\xi$ identifies every weak first derivative. Weak lower semicontinuity and exhaustion of the regular charts give the lower energy bound. The normalized covariance $I/7$ and the prefactor $h^2/(2\tau_h)=7$ give coefficient one for the limiting energy.

For recovery, take a smooth $f$ compactly supported away from the ends and use $v_h=\sqrt{\rho_h}f$. Taylor expansion attains its energy in the limit. Smooth functions of this kind are dense in the finite-energy space. First truncate a finite-energy function in value. Then multiply it by cutoffs that vanish within distance $\varepsilon$ of the ends and become one at $2\varepsilon$. Their extra squared gradient cost is $O(\varepsilon)$, from volume $O(\varepsilon^3)$ and squared gradient $O(\varepsilon^{-2})$. Smoothing in the regular part and a diagonal choice of approximants complete the recovery. The lower bound and recovery imply strong resolvent convergence of the one-leg difference operators to $-\Delta_F$, for example by the variational minimization of a resolvent quadratic form.

For the actual reflection reconstruction, use the positive part of $P_h$ and observation duration $2\tau_h$. The energy at one-leg difference spectral value $s$ is
$$
-\frac{\log((1-\tau_h s)^2)}{2\tau_h}.
$$
It converges uniformly to $s$ on every fixed bounded energy range. A continuous cutoff and strong resolvent convergence control the bounded-energy part of each fixed vector. The contraction or unitary norm bound controls the complementary tail, whose norm can be made arbitrarily small using the spectral projections of the limit. Zero modes of $P_h$ are quotiented in the reflection Hilbert space, and for a common-space unitary comparison they may be given the identity. Their difference energy is $1/\tau_h$. Thus the Euclidean powers and reconstructed real-time groups converge strongly to $\exp(t\Delta_F)$ and $\exp(it\Delta_F)$, respectively.

At either end, the radial measure is $R^2\,dr$ up to an overall constant. In angular degree $\ell$, multiplication by $R$ turns the radial operator into $-\partial_r^2+R''/R+\ell(\ell+1)/R^2$, with inverse-square coefficient $2\ell(\ell+1)$. For $\ell\ge1$ the endpoint is limit point. For $\ell=0$ the two zero-energy radial solutions are a constant and $\int dr/R^2$. Both are locally square-integrable in the original radial measure, but the second has infinite Dirichlet energy. The Friedrichs form picks the branch $Rf\to0$ at both ends. The two short-arc epochs therefore select the tip condition through their form limit.
