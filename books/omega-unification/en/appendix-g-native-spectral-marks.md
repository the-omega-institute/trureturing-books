# Spectral marks for calibrated native readouts

## Four comparisons with a retained mark {#ou-native-mark-four-tests}

Keep the balanced terminal clock and reveal the shared signed ordinate. Allow the signed Hurwitz recipe to depend on this mark before the comparison is chosen. At phase $\theta=\Gamma D$, let $\delta_p(\theta)$ be the smallest maximum absolute dark-probability error on four comparisons of the histories $00,10,01,11$. In order take $10:00$, $01:00$, $10:01$, $11:00$. For $v=1-2p$ and $c=\cos\theta$ the target real overlaps are
$$
(vc,vc,v^2,v^2(2c^2-1)).
$$
For consecutive values $l<u$ of the sorted grid $\{\cos(k\pi/6)\}$ and $l\le c\le u$,
$$
\delta_0(\theta)\ \ge\ \frac{(c-l)(u-c)}{2(2+2|c|+|l+u|)}.
$$
At $c=1/4$ this gives $1/96$. At every grid point the repeated rotation on the native plane is exact. Thus the zero set is exact, and two slots are minimal since mixing the two signs matches any single real overlap.

For one private draw use the real inner product on a purified carrier. Write the four outputs as $x,y,Rx,Ry$ with unit vectors and $R^{12}=I$. Put $A=(R+R^*)/2$, $B=(R-R^*)/2$, $a=\langle x,y\rangle$, $b=\langle x,Ax\rangle$. Half the difference of the third and fourth overlaps is $f=\langle y,Bx\rangle$. Since $(A-lI)(A-uI)\succeq0$ and $B^*B=I-A^2$,
$$
2f=2\langle y-ax,Bx\rangle\le 1-a^2+1-(l+u)b+lu.
$$
Consequently $f+ca+(l+u)b/2\le1+(c^2+lu)/2$ also after mixing. The noiseless target exceeds this bound by $(c-l)(u-c)/2$. Each overlap error is twice the probability error, proving the claim.

### Averaging the conditional error {#ou-native-mark-mean}

Take the signed Poisson law with $TD\to\infty$, including the full spectrum, and any $p=o(1)$. With $\ell=\log(1/D)$,
$$
\lim_{D\downarrow0}\frac{\mathbb E_T\delta_p(\Gamma D)}{D\ell}
=\frac1{2\pi Z}\int_0^\infty\frac{\delta_0(t)}{t^2}\,dt\ \in(0,\infty).
$$

Indeed the feasible four-vectors form a compact convex hull of preparations on finitely many endpoint pairs. Distance in maximum norm is continuous and $\delta_p\to\delta_0$ uniformly by the target formulas. Independently flipping the two endpoint signs with probability $p$ multiplies each simulated overlap by the same visibility factor as its target. Hence $\delta_p\le\delta_0\le\min(1,t^2)$ by the identity recipe at zero noise. The grid gap gives strict positivity on an interval.

Counting positive ordinates with multiplicity, Riemann–von Mangoldt gives $(D/\ell)\sum_{\gamma>0}\delta_{\gamma D}^{\rm Dirac}\to dt/(2\pi)$ on compact subintervals of $(0,\infty)$. Integrate $\delta_p(t)/(t^2+D^2/4)$ against this measure up to $TD$ and divide by $Z_T\to Z$. The part below $\eta<1$ has limsup $O(\eta)$ by counting up to $\eta/D$. Above $K>1$, partial summation of $\sum_{\gamma>K/D}\gamma^{-2}$ gives limsup $O(1/K)$. This proves the limit. On a fixed interval about $\arccos(1/4)$ the error exceeds $1/100$ for sufficiently small $D$, so the mass of marks with this error is of order $D\ell$ by counting and the mean bound.

The order of observation matters. Erasing the mark first permits exact agreement on these tests for small $D$ by the large-cutoff five-slot result followed by the same independent signs. Keeping it exposes a discrepancy even when the preparation knows the mark.
