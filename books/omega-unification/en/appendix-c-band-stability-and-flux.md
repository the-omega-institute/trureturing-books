# C.12 First-Band Stability, Second-Band Hit Minimum, and Directional Flux {#sec-ou-appc-band2-and-flux}

This continuation records the sharpened directional flux enclosure and the first- and second-band sampling theorems extending [Appendix C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums) and [Appendix C.4](appendix-c.md#sec-ou-appc-first-band-samples).

## Directional slab flux enclosure {#sec-ou-appc-directional-flux-enclosure}

**Directional flux enclosure (CERT).** Analytic averaging in the third base coordinate followed by directed integration of the equal-weight average of the two cross-term signs, each over a full first-quadrant square, gives $\mathcal J/(8\pi)\in(0.05926775416,0.05926775994)$. The integration uses a pointwise bound on cells meeting the amplitude threshold and a fourth-derivative Simpson bound on smooth cells. [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)

## Equality and stability for small equal-weight samples {#first-band-small-samples-calculations}

The following calculation uses the [Observation model in the original section](appendix-c.md#sec-ou-appc-first-band-samples).

More generally, for $4\le N\le11$ the minimum number of hits is one if repetitions are allowed. It remains one for distinct samples through $N=10$ and becomes two at $N=11$. For one-hit constructions, write $G_{n,s}=\{(j/n,sj/n)\bmod 1:0\le j<n\}$. The grids $G_{4,2},G_{5,2},G_{6,2},G_{9,3}$ have exactly one hit and their eight sums vanish by geometric summation. In the following cases each listed cosine pair contributes all its distinct preimages on the torus. The repeated pair at $N=11$ is counted twice. The three cosine moments sum to zero in every row.

| $N$ | Cosine pairs |
|---:|:---|
| $7$ | $(1,1),(-1/2,1),(1,-3/4),(-1,-3/4)$ |
| $8$ | $(1,1),(-1,-1),(-2/3,1),(1/3,-1/2)$ |
| $10$ | $(1,1),(-1,-1),(1/2,-1/2),(-1/2,1/2)$ |
| $11$ | $(1,1),(-1,-1),(-1,-1),(-1/2,3/4),(3/4,-1/2)$ |

To see why a distinct eleven-point sample needs two hits, suppose there is just one. Let $a,b,c$ count points outside in only the first coordinate, only the second, and both. Thus $a+b+c=10$. The three polynomials $X+Y+2XY$, $X+2Y+2XY$, and $2X+Y+2XY$ all sum to zero. Their respective upper bounds on the hit region and the three exterior regions are $(4,-1/2,-1/2,0)$, $(5,1/2,-1,-1)$, and $(5,-1,1/2,-1)$ by the corner test. Consequently $a+b\le8$, $a\ge4$, and $b\ge4$. Equality in the first comparison forces both points counted by $c=2$ to be the unique torus point with $(X,Y)=(-1,-1)$. The disjoint union of $G_{6,2}$ and $G_{5,2}+(1/60,0)$ has eleven distinct points and two hits.

The eleven-point samples with one hit admit a complete classification. In angular coordinates let $A=2\pi/3$ and write $\mathcal O(s)$ for the four-point orbit of $(A,s)$ under $(x,y)\mapsto(-y,x)$. Besides the origin and two copies of $(\pi,\pi)$, the sample consists of $\mathcal O(m+d)$ and $\mathcal O(m-d)$, with multiplicity when the orbits coincide. Up to square symmetries the parameters are uniquely $0\le m\le\arccos(3/4)$ and $d=\arccos(3/(4\cos m))$. The sample has ten distinct locations until the upper endpoint, where the two orbits coincide and there are six distinct locations.

Equality in the first polynomial puts the other eight points on the four sides. The identity $\sum\sin x(\cos y+1/2)=0$ gives a sum of $5/2$ for $\cos y+1/2$ on each vertical side. Thus each side has exactly two points with free-coordinate cosine sum $3/2$. The same argument covers the horizontal sides. The axial sine equations and $\sum\sin x\sin y=0$ force the free-coordinate sine sums on the right, left, top, and bottom to be $r,-r,-r,r$. The nonzero sum of two unit complex numbers determines their unordered pair, so the four sides come from two quarter-turn orbits. For right-side angles $m\pm d$ the cosine condition is $2\cos m\cos d=3/2$. Each $\mathcal O(s)$ contributes $2\cos s-1$ to each axial Fourier sum and $-2\cos s$ to each diagonal sum. The three fixed entries complete the cancellation in all eight modes.

The equality family is quantitatively stable. For an eleven-point sample with exactly one hit, let $\delta$ be the largest modulus of its eight normalized Fourier coefficients. Let $D$ be its angular bottleneck distance to the equality family, matching with multiplicity. For sufficiently small $\delta$, two points lie near each side. Let $g$ be the largest half-gap between their free angles on any side. Then $D=O(\sqrt\delta/(g+\delta^{1/4}))$. The uniform exponent $1/4$ is sharp. For separated orbits the exponent improves to $1/2$, and its constant grows inversely with the orbit gap.

The polynomial deficit bounds squared displacements at the three fixed entries and normal displacements at the eight side entries. After projection to the sides, the four complex resultants differ by $O(\sqrt\delta)$. Projecting one resultant onto $3/2+i[-\sqrt7/2,\sqrt7/2]$ and recovering the half-gap from its cosine gives the bound. Near orbit collision, increasing the half-gap on two adjacent sides by $t$ and moving the origin and one corner entry cancels the first-order Fourier error. The residual Fourier error is $\Theta(t^4)$. Every exact sample has one common half-gap on all four sides, so $D\ge t/2$.

## First-band classification and irrational second-band hit minimum {#sec-ou-appc-second-band-minimum}

**First-band equality and the second-band minimum (PROVED / CERT).** At $N=12k-1$, every first-band zero-error sample with $k$ hits in the open centered side-$2/3$ window has $k$ origins and $3k-1$ copies of $(\pi,\pi)$ in angular coordinates. Each of the four sides contains $2k$ points; their free-angle cosine sums equal $2k-1/2$ and the sine sums on the right, left, top, and bottom are $s,-s,-s,s$. The sharp bottleneck exponent is $1/4$ uniformly and $1/2$ away from coincident side lists. At $N=12k$, the constant in the square-root bound grows as $\Theta(k)$ globally and as $\Theta(\sqrt{k})$ in the small-error regime. For probability measures whose 24 nonconstant second-band Fourier coefficients ($\max(|m_1|,|m_2|)\le2$, $(m_1,m_2)\ne(0,0)$) all vanish, the minimum hit mass of the open centered side-$2/3$ window is $(4-4v-3v^2)/48$, where $v$ is the unique real root of $3v^3+v^2+v+1=0$. A finite weighted measure attains this irrational value, which precludes equality for every finite equal-weight sample. [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)
