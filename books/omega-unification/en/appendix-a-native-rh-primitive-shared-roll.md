# Shared-Roll Readouts for Native Primitive Words

## Fourth-order primitive radius and terminal backtracks {#ou-rh-thin-native-primitive-finite-span}

For the stated thin RH profile, set $x=x_0$ and retain the exact clock and exact constant-speed proper time. For every sufficiently short positive span the full raw panel is minimized by the two four-leg classes with three cheap traversals after the expensive leg. These two classes have the same optimum. The split backtrack class has radius greater by at least $0.1021x^4$ for short spans. The global radius has the expansion
$$
E_{\mathrm p}(x)=0.635578860959065284836\ldots\,x^2
  +0.74496165360548144264\ldots\,x^4+o(x^4).
$$

### The length comparison at a shared clock

Write $t$ for the cheap squared chord divided by the squared direct chord. Its cheap overlap is $1-2x^2t$. The exact clock determines the expensive overlap as $(1-2x^2)/(1-2x^2t)^3$. Thus the normalized expensive squared chord is $w_d+x^2b+O(x^4)$ with $w_d=1-3t$ and $b=6t-12t^2$. Use the leading data $(w_a,v_a)=(t,2t)$ and $(w_d,v_d)=(1-3t,1-2t)$, where $v$ is the fraction of the longitudinal height gain. Define
$$
\ell(w,v)=\sqrt{\mu^2w+Bv^2},\qquad
S(w,v)=\frac{Bv}{\ell(w,v)},\qquad
F(w,v)=\frac{(B+\mu/2)v^2-\mu w/2}{\ell(w,v)}.
$$
The normalized leading length of the full word is $L_0(t)=2(3\ell_a+\ell_d)$, with the subscripts indicating the cheap and expensive data. Write $U=\sqrt{t(1-4t)}$. The stated profile has endpoint-normal height tilt $(1/6+o(1))x^2$ and terminal height $2x-x^3+o(x^3)$.

For an arc whose squared angle is $4x^2w+x^4(4w_2+4w^2/3)+o(x^4)$, let its height increment be $2xv+x^3h_3+o(x^3)$ and its endpoint heights divided by $x$ tend to $H_0,H_1$. Its cubic body-length coefficient is
$$
\frac{\mu^2(w_2+w^2/3)}{\ell(w,v)}
+S(w,v)h_3+F(w,v)\frac{H_0^2+H_0H_1+H_1^2}{3}.
$$
Indeed the squared normal-arc body speed has quadratic height term $h^2[-\mu/2+(B+\mu/2)h_s^2]$ beside $\mu^2+Bh_s^2$. In the sine interpolation the cubic correction to the height has zero endpoint difference after its linear part is removed. Its derivative integrates to zero against the constant leading speed derivative. The remaining quadratic term averages the squared linear height, giving the last term.

With the height tilt set to zero, moving a short arc from the initial to the terminal side changes its cubic length coefficient by
$$
A=-4t S_a+4(1-2t)F_a.
$$
The corresponding reversal of position of the expensive arc, from the terminal to the initial side, changes it by
$$
D=4t S_d-8t F_d.
$$
Measured from three initial cheap traversals, the planar offsets are $3A+D$ for three terminal traversals, $2A$ for one initial and two terminal traversals, and $A+D$ for its reverse. These expressions include both the longitudinal correction of the planar height projection and the different average squared heights.

A physical rotation of the midpoint about the endpoint plane changes the cubic height increment by at most $U/3$. For repeated cheap traversals the exact leading mounting benefit is $U|3S_a-S_d|/3$. For the split route it is bounded above by $U(S_a+S_d)/3$. The latter follows by adding the absolute coefficients of the two short-arc projections, since the reflected midpoint has the same transverse norm. At $t=t_*$, outward evaluation gives $A=-0.09283394\ldots$, $D=-0.00660623\ldots$, and
$$
-A-D-U(S_a+S_d)/3>0.0849,qquad
-2A-U(S_a+S_d)/3>0.1711 .
$$
Hence either split orientation is strictly longer than the terminal repeat for the same clock and cheap-side parameter. The initial repeat is also strictly longer, since its mounting benefit equals the terminal repeat's. The strict comparisons hold uniformly near $t_*$.

The exact length of the terminal repeat is increasing with $t$ in this neighborhood, since $L_0'(t_*)>0$. Its physical mounting may minimize the middle height, because the length derivative with respect to that height tends to $S_d-3S_a>0$. The two word classes with the repeated terminal arc realize the same local range of triangle shapes and the same mountings, by their simple clock charts and the strict seed brackets. Thus they attain exactly the same largest length-matched $t$. Any split or initial repeat matches at smaller $t$.

### The optimized raw panel

The surviving triangle has zero axial Spin. Its weighted transverse radius $R_n$ is increasing in $t$ near the optimum, with leading value $x^2U$. Write $g=R_c-R_n>0$, $z=|Z_c|$, and $\tau=w_n^2-w_c^2>0$ for the comparison with the continuous target. The optimized full raw radius is
$$
\mathcal P(g,z+\tau)=z+\tau+\sqrt{2g^2-(z+\tau)^2}.
$$
The doubled-coordinate and signed real-corner bounds give the lower estimate. For aligned rolls at the balanced angle, $z/g$ and $\tau/g$ both tend to zero, so the direction tends to a diagonal. The unit Spin norm identity gives $\Delta(vv^{\mathsf T})/\tau$ tending to the diagonal transverse-direction projector, with the sign taken from continuous minus native. The diagonal factor enumeration bounds the non-real-factor active even halves by $(1/2+o(1))\tau$. Other rows have strict leading slack or are real-factor rows with their exact offsets. This proves attainment for the full paired panel and for the full forward panel. Both $g$ and $\tau$ decrease as $R_n$ increases, and the displayed radius increases in either argument in this regime.

The leading global certificate excludes all other word classes at a threshold strictly above the optimum, so only the three retained classes can minimize at short positive spans. The derivative of the panel radius with respect to $R_n$ tends to $-\sqrt2$. After matching lengths, the split length clearance has coefficient at least $0.08495178025\ldots$. Multiplying by $\sqrt2 U'(t_*)/L_0'(t_*)$ gives a leading radius clearance above $0.10215x^4$ and hence the stated short-span bound.

### The absolute fourth-order coefficient

Let $J_n,J_c$ be the cubic length coefficients at $t=t_*$ for the best terminal repeat and the continuous target. Put $H=2-4t$, $k=k(2/3)$, and use a subscript $b$ for $(w,v)=(1/2,1/2)$. The arc expansion above gives
$$
\begin{aligned}
J_n={}&3\left[\frac{\mu^2t^2}{3\ell_a}+S_a(-b-4t)
   +\frac{F_a}{3}(H^2+2H+4)\right]\
 &+\frac{\mu^2(b+w_d^2/3)}{\ell_d}+S_d(b-1+4t)
   +\frac{F_d}{3}H^2-\frac{U}{3}|3S_a-S_d|,\\
J_c={}&\frac{2\mu^2}{3\ell_b}-S_b+\frac83F_b+\mu k .
\end{aligned}
$$
For the target, the two outer angle squares are $2x^2+(4/3)x^4+o(x^4)$ and the two opposite midpoint-height shifts cancel in the length coefficient. The middle segment contributes $\mu k x^3+o(x^3)$. Thus the optimized chord parameter is $t=t_*+x^2(J_c-J_n)/L_0'(t_*)+o(x^2)$.

For the native triangle, the exact squared Spin vector from the three-overlap Gram determinant has its first two terms $x^4 t(1-4t)+x^6(t+5t^2-16t^3)$. The scalar weighting does not change the transverse coefficient at order $x^4$. For the continuous target the balanced reference triangle has transverse Spin $x^2/(2-x^2)$ and the known repair increases it by $x^4/4+o(x^4)$. Hence $R_c=x^2/2+x^4/2+o(x^4)$, $z=(k/4+o(1))x^4$, and $\tau=(1/4-U^2+o(1))x^4$. Inserting these in the optimized radius gives the fourth-order coefficient
$$
\sqrt2\left[\frac12-\frac{t+5t^2-16t^3}{2U}
  -U'\frac{J_c-J_n}{L_0'}\right]+\frac{k}{4}+\frac14-U^2 ,
$$
with all quantities evaluated at $t_*$. The replay encloses this coefficient and checks the exact-length and raw-trace formulas at two short positive spans.
