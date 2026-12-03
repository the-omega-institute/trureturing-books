# 4.5 Calibrating four center-even mass multipliers at low momentum {#sec-ou-ch04-center-even-low-momentum}

**MODEL.** Fix any one of the fourteen cut-9 spectra, the mass unit $\kappa$, and the light, center-odd and scalar contributions to the three one-loop inverse couplings. Subtract those contributions. Give the neutral vectors and the charge $q=2,4,6$ Dirac towers independent positive mass multipliers $M_0,M_2,M_4,M_6$, so their physical masses are $\kappa M_q h_{qj}$. [Angular kernels](https://github.com/the-omega-institute/trureturing-experiments/blob/aea658e273013491c73199bd8d1d92c277a87801/experiments/ch39-omega-research/replay/ch39-gauge-smooth-multiplier.md) · [Fourteen spectra](https://github.com/the-omega-institute/trureturing-experiments/blob/459a7463240914b03cbe4034f36418fe1e482cfe/experiments/ch39-omega-research/replay/ch39-gauge-split-center-obstruction.md)

**CERT.** Five Taylor coefficients at $Q=0$ uniquely determine the four multipliers. Take the $Q^2$ coefficients of the weak and hypercharge responses and the $Q^2,Q^4,Q^6$ coefficients of the color response.

**ARGUED.** Distinct masses can agree on the $Q^2$ and $Q^4$ coefficients at $Q=0$ in all three channels.

**ARGUED.** For $z=Q^2$ and mass $m$, the coefficient of $z^k$ in the angular logarithm is $(-1)^{k-1}m^{-2k}\int K(v)(1-v^2)^k\,dv/(4^k k)$. Subtraction at the fixed scale $M_Z$ changes the constant term. Among the four unknown towers only the neutral vector contributes to the weak channel, with coefficient $-7$, so the weak linear term fixes $M_0$. Subtract the resulting vector response. The three Dirac beta rows in hypercharge, weak, color order are $(4/15,0,2/3),(16/15,0,2/3),(4/5,0,0)$. After division by known factors, color therefore measures the sum of the moments of towers 2 and 4. Hypercharge minus $2/5$ of color measures the sum for towers 4 and 6. [Charge coefficients](https://github.com/the-omega-institute/trureturing-experiments/blob/459a7463240914b03cbe4034f36418fe1e482cfe/experiments/ch39-omega-research/replay/ch39-native-center-parity-crossing.py)

**ARGUED.** Each Dirac tower retains sixteen masses. Write $X_q$ for its mean inverse squared mass, and $r_q,t_q$ for its second and third moments of inverse squared mass divided by $X_q^2,X_q^3$. These shape factors use only the native heights. The first color coefficient fixes $S=X_2+X_4$. With $y=X_2/S$, its next two coefficients give the normalized moments

$$
 f_2(y)=r_2y^2+r_4(1-y)^2,\qquad f_3(y)=t_2y^3+t_4(1-y)^3 .
$$

**ARGUED.** Put $a=r_4/(r_2+r_4)$, $m=(y+y')/2$ and $d=(y-y')/2$. Let $G_k$ be the divided difference of $f_k$, taking the derivative on the diagonal. Then

$$
G_3-\frac{3[(t_2-t_4)(m+a)+2t_4]}{2(r_2+r_4)}G_2
= c+(t_2-t_4)d^2,\qquad c=3[t_2a^2-t_4(1-a)^2].
$$

If $t_2<t_4$, the factor multiplying $G_2$ lies between $0$ and $3t_4/(r_2+r_4)$.

**CERT.** Arb interval evaluation gives $t_2<t_4$ and $-c/(1+3t_4/(r_2+r_4))>0.0204$ for all fourteen spectra. The identity gives $\max_{k=2,3}|f_k(y)-f_k(y')|\ge 0.0204|y-y'|$ for every $y,y'\in[0,1]$. This stability bound applies to the normalized moments with known $S$. [Divided differences and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296559688)

**ARGUED.** Once $y$ is known, $S$ gives $X_2$ and $X_4$. The linear hypercharge reading supplies $X_6$, and $M_q=\sqrt{\overline{h_{qj}^{-2}}/X_q}/\kappa$.

**ARGUED.** To construct two distinct assignments, keep $M_0$ fixed and choose units so their midpoint has $X_4=1$. At that midpoint take $X_2=r_4/r_2$ and $X_6=r_4/r_6$. Shift the means by $\pm(-\delta,\delta,-\delta)$ in charge order $(2,4,6)$, with $0<\delta<\min(1,r_4/r_2,r_4/r_6)$. The sums for both observed pairs are preserved. Their second moments agree because $r_2X_2=r_4X_4=r_6X_6$ at the midpoint. All three responses have identical $Q^2,Q^4$ coefficients. A separately measured subtraction constant supplies additional data.

**CERT.** Using Arb enclosures for the sixteen retained native heights per charge at zero #11661 and taking $\delta=1/20$, the two mean triples are approximately $(1.02282239,1.05,0.83881488)$ and $(1.12282239,0.95,0.93881488)$. A single additional color $Q^6$ coefficient separates the assignments, with normalized values $f_3\in(1.50460832,1.50460835)$ and $(1.49799271,1.49799275)$, respectively. [Native spectrum inputs](https://github.com/the-omega-institute/trureturing-experiments/blob/459a7463240914b03cbe4034f36418fe1e482cfe/experiments/ch39-omega-research/replay/ch39-gauge-split-center-obstruction.py)

## 4.5.1 Identifying an unknown spectrum among the fourteen candidates {#sec-ou-ch04-unknown-center-even-spectrum}

**MODEL.** Now suppose the zero index is unknown and belongs to the same fourteen-element list. Use a calibrated momentum coordinate, a known native mass unit, and light, center-odd and scalar backgrounds that can be measured or separated independently of the index.

**ARGUED.** Write $A_2,A_3$ for the remaining weak and color inverse-coupling responses. The combination $A_3-\tfrac32 A_2$ cancels the neutral vector at every momentum because its weak and color weights are in the ratio $2:3$. Its Dirac terms weight the charge 2 and 4 towers equally.

**CERT.** The first four positive-order Taylor coefficients of this single observable, the coefficients of $Q^2,Q^4,Q^6,Q^8$ at $Q=0$, identify the spectrum and both tower multipliers.

**ARGUED.** For candidate $n$, average $h^{-2k}$ within each of the charge 2 and charge 4 towers and divide by the $k$th power of that tower's mean $h^{-2}$. Call the results $a_{n,k}$ and $b_{n,k}$, respectively. Divide the projected $Q^{2k}$ coefficient by the product of the signed Dirac angular factor $(-1)^{k-1}\int_0^1 K_F(v)(1-v^2)^k\,dv/(4^k k)$ and $-16(2/3)/(2\pi)$. The inverse-coupling prefactor is $-1/(2\pi)$, the beta weight per level is $2/3$, and the factor of $16$ converts each tower sum to a mean. The resulting first-order reading is $S=X_2+X_4$. Dividing the remaining readings by $S^k$ gives a point on the curve

$$
 F_n(y)=(f_{n,2}(y),f_{n,3}(y),f_{n,4}(y)),\qquad
 f_{n,k}(y)=a_{n,k}y^k+b_{n,k}(1-y)^k,\quad 0\le y\le1.
$$

**CERT.** For all 91 distinct candidate pairs and every $y,y'\in[0,1]$, $\|F_n(y)-F_{n'}(y')\|_\infty>10^{-9}$. For each spectrum $H_n=f_{n,3}-19 f_{n,2}/4$ has derivative below $-0.06$. The interval test uses $H_n$ to restrict the second fraction, then tests the three moment differences on the surviving intervals. Thus errors strictly below $5\times10^{-10}$ in each normalized coordinate, including the error from estimating $S$, permit at most one index.

**ARGUED.** Once the index is known, the preceding inverse determines $y$. The weak and hypercharge linear terms then determine the other two tower multipliers.

**CERT.** The projected data through $Q^6$ can coincide. For indices 11661 and 13291, the two equations equating $f_2$ and $f_3$ have a common solution with fractions in $(0.35607,0.35613)$ and $(0.39255,0.39265)$, respectively. The interval check shows that a preconditioned fixed-point map sends a rectangle strictly into its interior, certifying existence. At those fractions the fourth normalized moments differ by more than $0.054$.

**ARGUED.** Choosing the same positive $S$ in both cases matches the linear term as well. This ambiguity concerns the single projected observable $A_3-\tfrac32 A_2$. [Separation and intersection certificates](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296649198)

**Testing for a common mass multiplier with the first source response (ARGUED).** Fix a candidate spectrum. Let $N_q>0$ and $H_q(s)>0$ be the native and canonically normalized physical mass-squared blocks for charges $q=2,4,6$. Assume that the source preserves these blocks and that $H_q'(0)=aN_q$ with the same real $a\ne0$ for all three. Subtract the other fields from the one-loop hypercharge absorption spectrum and normalize to the high-energy plateau at each source setting. Use a common timelike momentum-squared scale $u$ and fixed current weights, so that the normalized spectrum $R_s(u)$ averages the eigenvalue contributions with $\tau X=(\operatorname{Tr}X_2+4\operatorname{Tr}X_4+3\operatorname{Tr}X_6)/128$. For a mass squared $x$, the cut starts at $u=4x$. Integrating the normalized Dirac angular weight $\tfrac32(1-v^2)$ from $0$ to $y=\sqrt{1-4x/u}$ gives $r_x=(3y-y^3)/2$. Using $du/u^2=y\,dy/(2x)$ for the first integral and integrating by parts with $u\,dr_x=6x\,dy$ for the second gives

$$
F(s)=5\int_0^\infty R_s(u)\frac{du}{u^2}=\tau H(s)^{-1},\qquad
G(s)=\frac16\int_0^\infty[1-R_s(u)]\,du=\tau H(s).
$$

Evaluate the moments and their derivatives at $s=0$ and write $H=H(0)$. In the formal expansion with $\eta^3=0$, take $V=\eta aH^{-1}N$. The finite jet identity $(I+V)(I-V+V^2)=I+V^3=I$ gives the inverse of $H+\eta aN=H(I+V)$ in the order $(I-V+V^2)H^{-1}$. Its linear coefficient is $-aH^{-1}NH^{-1}$. Since $G'=a\tau N$, cyclicity of the trace gives $F'/G'=-\tau(NH^{-2})/\tau N$. Set $A=\tau N$ and $B=GN/A$. Expanding $(B-H)B^{-1}(B-H)=B-2H+HB^{-1}H$ gives

$$
\mathcal D=A\tau N^{-1}-2GF-G^2\frac{F'}{G'}
=G\,\tau\!\left[H^{-1}(B-H)B^{-1}(B-H)H^{-1}\right].
$$

The right side is $G\tau(C^*C)$ with $C=B^{-1/2}(B-H)H^{-1}$. Each block weight is positive, so $\mathcal D$ vanishes exactly when $H=B$. The three towers then share the mass multiplier $\sqrt{G/A}/\kappa$, with the test allowing arbitrary Hermitian mixing within each charge block. [Omega Math §7.1.1](https://github.com/the-omega-institute/trureturing-books/blob/694e63039ff19f00b568bc1b463f8d8a4c27ad63/books/omega-math/zh/ch07-second-order-jet-calculus.md#L31)

For a two-level example, take $\tau=\operatorname{Tr}/2$, $H=\operatorname{diag}(1,5)$, $N=\left(\begin{smallmatrix}3&2\\2&3\end{smallmatrix}\right)$, and $H(s)=H+sN$ near zero. Both matrices have eigenvalues $1,5$, so $F=\tau N^{-1}=3/5$ and $G=A=3$. The source probes their relative orientation. From $\tau(NH^{-2})=3(1+1/25)/2=39/25$ we get $F'/G'=-13/25$ and hence $\mathcal D=72/25$. Applying the test to a physical spectrum still requires deriving the common source insertion and fixed current weights from the same action and bounding higher-loop contributions to the moments and their source derivatives.

**Global intersections, sharp modulus, and joint low-momentum separation (CERT / ARGUED).** Under the anchored native interior-sign convention, the one-sided $[0,10^{-12}]$ eigenvalue and center perturbation box, and the normalized maximum norm, all $91$ candidate pairs intersect in the single projection through $Q^6$ ($248$ intersections in total), while the unique closest pair through $Q^8$ is $(48067,58214)$ at distance in $(3.930,3.934)\times10^{-7}$. Within each spectrum the sharp $Q^6$ inverse modulus attains its unique minimum at spectrum $12610$ in $(0.02177568,0.02177584)$. Combining both projected channels with the ratio of their linear readings separates all $14$ spectra through $Q^6$ alone, with closest pair $(12336,22027)$ at distance in $(8.02,8.10)\times10^{-10}$. [#5736](https://github.com/the-omega-institute/trureturing-books/issues/5736#issuecomment-7342821117)
