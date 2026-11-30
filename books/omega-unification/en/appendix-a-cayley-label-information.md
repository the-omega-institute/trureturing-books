# Minimum mutual information for finite Cayley labels

A direct run draws a signed angle $\theta_i$ with its Li weight. Condition on the chosen conjugate pairs of zeros and let $w_i$ be the resulting normalized probabilities. Both legs use these same probabilities. The first takes angle $\theta_I/2$ and the second $\theta_J/2$. The instrument observes their sum. Given a total variation error budget $\varepsilon\in[0,1]$, how much mutual information must the two label choices retain? Logarithms are natural and information is measured in nats. [The Cayley phase experiments in Chapter 3](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations)

## One conjugate pair {#ou-cayley-two-label-information}

`ARGUED` The two signs are equally likely. Opposite signs produce a sum of zero, and matching signs reproduce the direct angle. Write $d$ for the probability of a mismatch. The uniform marginals force both diagonal cells in the joint law to have mass $(1-d)/2$ and both off-diagonal cells to have mass $d/2$. The total variation distance between the sum and direct laws is exactly $d$. The minimum mutual information at budget $\varepsilon$ is therefore $M(\varepsilon)=\log2-h(\min\{\varepsilon,1/2\})$, where $h(t)=-t\log t-(1-t)\log(1-t)$ and $0\log0=0$. Draw the first sign and flip it with probability $\min\{\varepsilon,1/2\}$ to attain the minimum.

## The first two conjugate pairs {#ou-cayley-four-label-information}

`MODEL` Let $a>b$ be the positive Cayley angles for the first two positive ordinates $\gamma_1,\gamma_2$, with angle $2\arctan(1/(2\gamma))$. In the order $a,-a,b,-b$, the two simple conjugate pairs have conditional Li weights $w=(p,p,q,q)$, where $p:q=(1/4+\gamma_1^2)^{-1}:(1/4+\gamma_2^2)^{-1}$ and $2p+2q=1$. The tabulated ordinates $\gamma_1\approx14.13472514$ and $\gamma_2\approx21.02203964$ give $a\approx0.07071826$, $b\approx0.04756016$ radians, $p\approx0.34425780$ and $q\approx0.15574220$. [LMFDB table of zeros](https://www.lmfdb.org/zeros/zeta/)

The midpoints of distinct labels belong to $0,\pm(a-b)/2,\pm(a+b)/2$. Since $b<a<2b$, their smallest distance to the set of direct angles is $g=(a-b)/2\approx0.01157905$ radians. Let the instrument return one bit indicating whether the measured sum has circular distance greater than $g/2$ from the direct set. An absolute readout error strictly below $g/2\approx0.00578953$ radians makes this bit exactly the indicator of $I\ne J$. Write $d$ for its probability. The mass retained at each direct angle $\theta_i$ is the diagonal joint probability $\pi_{ii}\le w_i$. The missing mass $d$ all moves outside the direct set, so the total variation distance between the true sum and direct laws is also $d$.

`ARGUED` The following curve gives the minimum mutual information at each allowed mismatch rate. For $0<z\le1$ let $r=p/q$, take the positive root $x$ below, and choose $s,t>0$ by

$$
(1+z)x^2+2z(1-r)x-r(1+z)=0,\qquad
t^2=\frac{q}{1+z+2zx},\qquad s=xt.
$$

Set $u=(s,s,t,t)$. Form a table $\pi_z$ with diagonal masses $u_i^2$ and off-diagonal masses $zu_i u_j$. Its two types of row sum to $(1+z)s^2+2zst=p$ and $(1+z)t^2+2zst=q$, and the column sums agree. Its mismatch probability $d_z$ and the minimum mutual information $M_z$ at that budget are

$$
d_z=1-2(s^2+t^2),\qquad
M_z=2\sum_i w_i\log(u_i/w_i)+d_z\log z .
$$

Take any table $\pi$ with the prescribed marginals, mismatch probability $d$ and mutual information $I(\pi)$. Substitution into the relative entropy gives $I(\pi)-M_z=D(\pi\Vert\pi_z)+(d-d_z)\log z$. For $d\le d_z$ the right-hand side is nonnegative and $\pi_z$ attains equality. As $z$ ranges from zero to one, $d_z$ extends continuously from zero to the independent mismatch probability $1-2(p^2+q^2)\approx0.71446187$, covering every budget in between. At zero error both labels must agree, giving mutual information $-\sum_i w_i\log w_i\approx1.31343040$. At or above the independent mismatch probability, independent draws attain zero mutual information. For example, $z=0.1$ gives a mismatch budget of about $0.21858700$ and a minimum of about $0.56116317$ nats. These values use the four specified labels and their conditional weights.
