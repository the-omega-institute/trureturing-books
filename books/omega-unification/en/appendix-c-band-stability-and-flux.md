# C.12 First-Band Stability, Second-Band Hit Minimum, and Directional Flux {#sec-ou-appc-band2-and-flux}

This continuation records the sharpened directional flux enclosure and the first- and second-band sampling theorems extending [Appendix C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums) and [Appendix C.4](appendix-c.md#sec-ou-appc-first-band-samples).

## Directional slab flux enclosure {#sec-ou-appc-directional-flux-enclosure}

**Directional flux enclosure (CERT).** Analytic averaging in the third base coordinate followed by directed integration of the equal-weight average of the two cross-term signs, each over a full first-quadrant square, gives $\mathcal J/(8\pi)\in(0.05926775416,0.05926775994)$. The integration uses a pointwise bound on cells meeting the amplitude threshold and a fourth-derivative Simpson bound on smooth cells. [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)

## First-band classification and irrational second-band hit minimum {#sec-ou-appc-second-band-minimum}

**First-band equality and the second-band minimum (PROVED / CERT).** At $N=12k-1$, every first-band zero-error sample with $k$ hits in the open centered side-$2/3$ window has $k$ origins and $3k-1$ copies of $(\pi,\pi)$ in angular coordinates. Each of the four sides contains $2k$ points; their free-angle cosine sums equal $2k-1/2$ and the sine sums on the right, left, top, and bottom are $s,-s,-s,s$. The sharp bottleneck exponent is $1/4$ uniformly and $1/2$ away from coincident side lists. At $N=12k$, the constant in the square-root bound grows as $\Theta(k)$ globally and as $\Theta(\sqrt{k})$ in the small-error regime. For probability measures whose 24 nonconstant second-band Fourier coefficients ($\max(|m_1|,|m_2|)\le2$, $(m_1,m_2)\ne(0,0)$) all vanish, the minimum hit mass of the open centered side-$2/3$ window is $(4-4v-3v^2)/48$, where $v$ is the unique real root of $3v^3+v^2+v+1=0$. A finite weighted measure attains this irrational value, which precludes equality for every finite equal-weight sample. [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)
