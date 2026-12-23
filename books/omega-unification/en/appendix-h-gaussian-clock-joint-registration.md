# Joint Registration of the Gaussian Overlap Clock

Use the finite-cutoff estimates and single-channel phase and gain recovery for the Gaussian zero tail. [Reading the overlap clock from Gaussian zero tails](appendix-h-gaussian-clock-readout.md)

## Joint registration from several Gaussian cutoffs

Suppose several compensated signed zero-tail channels are available with the same \(d\), \(h\), and \(g\). In channel \(j\), choose \(H_j=z_j/d\) and \(v_j=d^2/z_j\), so \(v_jH_j=d\) and \(v_jH_j^2=z_j\). Let \(z\le z_j\le2z\), with the base channel in the finite-cutoff range and \(z\ge1000\). Each channel may have its own shared relative coefficient perturbation of norm at most \(0.01\). At a nominal coordinate \(x\), the actual scaled argument is \(h+gx+\eta_{j,x}\), with a separately allowed \(|\eta_{j,x}|\le1/[500(z_j+1)]\). The normalized amplitude error is at most \(0.001\) per reading using the normalization of its channel.

A fixed set of \(O(\log z)\) real scalar readings across these channels estimates the same registered intercept and gain with
$$
 |\widehat h-h|<0.054/z,\qquad |\widehat g-g|<0.046/z .
$$
The registered parameter ranges are \(h\in[-0.01,1.02]\), \(g\in[0.99,1.01]\). This acquisition uses variable cutoffs while preserving the same scaled argument \(h+gx\).

Use one base channel at \(z\), then channels at \(z+\nu\) for \(\nu=1,2,4,\ldots\), ending with a value clipped to \(z\). For every channel, take the standard three signed readings at nominal center \(x=0\) and offsets \(\pm\pi/(2z_j)\). At the center the scaled argument is \(h\). The previous quadrature bound, with additive error included, gives \(Q_j\) within \(0.027\) radians of the phase \(z_jh+\arctan h\), modulo \(2\pi\). This sharper bound at zero follows from \(|(1-ih)^{-1}|\ge(1+1.02^2)^{-1/2}\) and the same envelope, timing and coefficient bounds. The interval replay checks the constant.

For every \(\nu\), the argument of \(Q_{z+\nu}\overline{Q_z}\) agrees with \(\nu h\) modulo \(2\pi\) up to error \(0.054\). The common \(\arctan h\) term cancels. At \(\nu=1\) take the lift nearest \(0.505\), the midpoint of the intercept prior. The correct lift is within \(0.515+0.054<\pi\). Divide by \(\nu\) and clip to the prior to obtain \(|\widehat h_\nu-h|<0.054/\nu\). Predict the next phase using this estimate. Because the next frequency gap grows by at most a factor of two, its correct lift is within \(3\cdot0.054<\pi\) of the prediction. At the final gap \(\nu=z\) this gives the intercept bound.

Use the gain baselines in the base channel, with this intercept estimate in their arctangent correction. Each baseline has phase error at most \(0.09+|\widehat h-h|<0.091\). The same lifting and inversion argument applies with \(0.091\) in place of \(0.16\), giving gain error \(0.091/[2(1-2/z)(z-2)]<0.046/z\).

With the same timing model, take \(\tau_*=1/[500(2z+1)]\). Two constant shifts of the intercept by \(\pm\tau_*\) can be exactly cancelled by opposite scaled timing shifts in every channel. The analogous pair of gains \(1\pm\tau_*\) can be cancelled by \(\mp\tau_*x\). Hence both coordinate errors have a \(1/z\) lower bound in order. The deterministic transcript argument with amplitude error \(0.001\) also applies across the channels, since every unperturbed normalized reply lies in \([-1,1]\). Packing intercepts at spacing \(0.11/z\) shows that the logarithmic order of the reading count is necessary for the stated accuracy.

### The range of carrier parameters needed for this accuracy

For any \(1\le B\le z\), stop the doubling of the carrier gap at \(\nu=B\). The intercept estimate uses \(O(\log(2+B))\) readings and its error is less than \(0.054/B\). For example, \(B=z/50\) already gives intercept error below \(2.7/z<\pi/z\). The gain procedure at the base channel then uses phase error at most \(0.09+2.7/z<0.093\), giving gain error less than \(0.047/z\).

An amplitude error of \(0.001\) limits the benefit of an arbitrarily narrow range of carrier parameters. Fix \(g=1\), no coefficient or timing perturbation, and \(h_0=1/2\). For a carrier-period shift \(\Delta=2\pi k/z\) with \(0<\Delta\le1/4\), compare the unperturbed traces at \(h_0\) and \(h_0+\Delta\) in any channel \(z_j\in[z,z+B]\). The signed difference is at most \((B+1.002)\Delta\) uniformly in the nominal time. Indeed the carrier phase difference has modulus \(|e^{i(z_j-z)\Delta}-1|\le B\Delta\), and the unperturbed envelope has derivative magnitude below \(1.002\) by its first-moment bound. When \((B+1.002)\Delta\le0.002\), the mean of the two unperturbed traces gives identical reports within the amplitude error bound, even for a rule that selects the channels and times adaptively.

In particular, if \(B=o(z)\), take the largest carrier-period multiple below \(0.002/(B+1.002)\). The rounding error is negligible and the worst-case intercept error is at least \((1+o(1))0.001/(B+1.002)\). When \(1\le B=o(z)\), this matches the upper bound in its dependence on \(B\) with the stated fixed noise budget. A range of order \(z\) is necessary for uniform intercept accuracy below half a base carrier period. The same deterministic transcript bound, using intercept spacing \(0.11/B\), also gives \(\Omega(\log B)\) readings for error below \(0.054/B\) as \(B	o\infty\).

### Comparing two overlap clocks with common registration

For two runs with a common \(b,g\), write \(h_i=b+gc_i\) and allow each run its own bounded coefficient, timing and amplitude errors. Use the joint procedure on each run. Estimate \(c_1-c_0\) by \((\widehat h_1-\widehat h_0)/\widehat g_0\), with \(\widehat g_0\) clipped into \([0.99,1.01]\). The common \(b\) cancels. Since \(|c_1-c_0|\le1\), the error is at most
$$
 \frac{2(0.054)+0.046}{0.99z}<\frac{0.156}{z}.
$$
In the matched one-turn and two-turn comparison, multiplying the normalized difference by the registered gap \(K\log\rho\) gives the same relative accuracy for the overlap-clock difference. The relation \(h=b+gc\) gives a separate calibration interval for the individual \(c_i\). [Exact overlap-clock gap](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-literal-seam-turns)

### Exact registration classes for a shared affine timing error

Restrict the timing error to an affine function \(u+wx\), the same in every channel, with \(|u|+|w|\le\tau_*\). Take exact amplitudes and full records on an open interval. Then the effective registration is precisely \((h+u,g+w)\). Two choices of nominal registration and affine error give identical records exactly when their effective registrations and their within-channel signed coefficient sequences agree.

Indeed the affine timing law changes the argument to \((h+u)+(g+w)x\). Apply continuous identifiability to the positive gain \(g+w\). The preceding analytic proof uses only positivity of the gains and the bound \(2d\left|(h+u)-(h'+u')\right|<\pi/2\) for this range, so it still applies. Conversely, agreement of the effective registrations and coefficients gives the same argument and amplitude at each position. For any observed effective registration \((\widetilde h,\widetilde g)\), the individual nominal possibilities are its intersection with the prior rectangle of
$$
 |h-\widetilde h|+|g-\widetilde g|\le\tau_* .
$$
Two nominal registrations in the rectangle can share a record under some allowed affine timing errors exactly when their distance \(|h-h'|+|g-g'|\) is at most \(2\tau_*\). The forward implication is the triangle inequality. For the converse choose their midpoint as the effective registration and use the corresponding opposite affine corrections.

### Reusing the base carrier after recovery in a narrow band

With \(B=z/50\), the preliminary estimate from the carrier gaps has error below \(2.7/z\). The base triplet already gives the phase \(zh+\arctan h\) modulo \(2\pi\) with error below \(0.027\). Predict it using the preliminary estimate. Because the derivative of \(s\mapsto zs+\arctan s\) is at most \(z+1\), the lift associated with the actual intercept is within \(2.7(1+1/z)+0.027<\pi\) of the prediction. Choose that nearest lift, clip to the image of the prior, and invert. The derivative is at least \(z\), so the refined estimate has error below \(0.027/z\). This refinement needs no additional readings.

With this refined intercept, the gain baselines have phase error at most \(0.09+0.027/z\). They give a gain error below \(0.0453/z\). For two runs with common \(b,g\), the same cancellation of \(b\) now gives error at most \((2\cdot0.027+0.0453)/(0.99z)<0.101/z\) on \(c_1-c_0\).

### A quantitative bandwidth obstruction with coefficient perturbations

For fixed relative budget \(0.01\) per record and additive amplitude error \(0.001\), the bandwidth \(B=0.0031z\) cannot resolve one base carrier period uniformly, even with every continuous trace from the whole band. This holds for sufficiently large \(z\) in the critical-window regime. It uses the model in which each channel may have its own shared signed coefficient perturbation.

Use intercepts \(h_0=1/2\), \(h_1=1/2+\Delta\), \(\Delta=2\pi/z\), and \(g=1\). In a channel with parameter \(z_j\in[z,z+B]\), let \(r=d(\gamma-H_j)>0\), and use its raw measure \(\mu_j\), normalized measures \(\nu_{p,j}\), and masses \(Z_{p,j}\). Translating by \(h_1\) produces the phase difference \(\delta_j(r)=e^{-i(z_j+r)\Delta}-1\). Uniformly in the band,
$$
 |\delta_j(r)|\le A+r\Delta,\qquad A=2\sin(0.0031\pi).
$$
In the difference of the two positive-frequency envelopes, apply the perturbation
$$
 v_j(r)=-\delta_j(r)\frac{Z_{2,j}}{Z_{1,j}}
 \exp\!\left(\min(r,R)+\frac{\min(r,R)^2}{2z_j}\right),\qquad R=1.6 .
$$
As in the full-line separation argument, split this difference perturbation evenly between the records, carrying the corresponding phase in the first record. This gives each record half its norm, with real signed outputs from conjugate pairing.

The strict-tail count gives \(\mu_j\to dr\) on fixed bounded intervals and uniform exponential moment bounds over the band. These follow from the smooth density \(1+\log(1+r/z_j)/\ell_j\) and the Stieltjes error bound using \(d B(H_j)/\ell_j\to0\). The masses \(Z_{1,j}\to1\) and \(Z_{2,j}\to1/2\) are uniform as well. With the exponential cap in \(v_j\), integration against \(d\nu_{2,j}\) for the squared norm gives
$$
 \limsup_{z\to\infty}\sup_j\|v_j\|^2
 \le\frac{A^2}{2}\left(R+e^{2R}\int_R^\infty e^{-2r}\,dr\right)
 =A^2(R/2+1/4).
$$
One can pass to the limit uniformly by first truncating the integrals, then using the same count bound on the exponentially decaying remainders. The half-norm budget is met because \(A\sqrt{R/2+1/4}<0.02\).

The correction is exact for \(r\le R\). For \(r>R\), the absolute envelope error is bounded by the integral against \(d\mu_j/Z_{1,j}\) of
$$
 (A+r\Delta)\left(e^{-r-r^2/(2z_j)}-e^{R+R^2/(2z_j)}e^{-2r-r^2/z_j}\right).
$$
The second factor is nonnegative there. Its limiting integral with factor \(A\) is \(A e^{-R}/2<0.002\). Hence the two normalized real traces differ by less than \(0.002\) uniformly on the real line in every channel, for all sufficiently large \(z\). Their midpoint is a common report within the amplitude budget. This supplies an indistinguishability witness for gain one and exact timing, with intercept difference \(2\pi/z\).

### A narrower carrier range with adaptive sampling

In the same critical-window regime, for all sufficiently large \(z\), a carrier range \(B=0.0084z\) suffices for the errors \(0.027/z\) on \(h\) and \(0.0453/z\) on \(g\). The number of signed readings is still \(O(\log z)\). The measurements here may adapt their times to earlier readings. The coefficient, timing and amplitude budgets remain \(0.01\), \(1/[500(z_j+1)]\) and \(0.001\), respectively.

Use the single-cutoff procedure to obtain \(|h_p-h|<0.07\) and \(|g_p-g|<0.081/z\), clipping the gain to its prior. Pick \(x_0=-\operatorname{clip}(h_p/g_p,0,0.99)\) for all the carriers and let \(s=h+gx_0\). The three cases of the clipping rule give
$$
 |s|\le \max(0.01,\,1.02-0.99^2,\,0.07+0.99\cdot0.081/z)<0.071.
$$
Each channel has the normalized signed trace \(-\operatorname{Re}(e^{iz_j u}A_j(u))\). The strict count and exponential tail bounds give \(\phi_j(u)=(1-iu)^{-1}+o(1)\) for its unperturbed envelope, uniformly on compact argument intervals and uniformly over this carrier range. Indeed the normalized raw measure converges to Lebesgue measure on compact intervals and has uniform exponential tail bounds as above. The coefficient perturbation changes the envelope by at most \(0.01\). The derivative of the perturbed trace in the scaled argument is bounded by \(1.01(z_j+1)\) from the moment bounds.

Take the three quadrature readings at \(x_0\) and \(x_0\pm\pi/(2z_jg_p)\). In the frozen-envelope formula the offset phase is \(\pi g/(2g_p)=\pi/2+O(1/z)\). The envelope motion over these offsets is \(O(1/z)\). If \(q_j\) is the resulting complex statistic's argument, its error relative to \(\psi_j=z_js+\arctan s\) is below \(0.0145\) modulo \(2\pi\) for large \(z\). This uses the minimum modulus \(a_*=(1+0.071^2)^{-1/2}\) and
$$
 \arcsin\left(\frac{0.01+\sqrt2(0.001+1.01/500)}{a_*}\right)<0.0145.
$$

Choose \(\theta_j\in[-\pi/2,\pi/2]\) with \(q_j+\theta_j\equiv\pi/2\pmod\pi\) and put \(\sigma_j=\sin(q_j+\theta_j)\in\{-1,1\}\). Take one further reading \(y_j\) at \(x_0+\theta_j/(z_jg_p)\). Since \(z_jg(\theta_j/(z_jg_p))=\theta_j+O(1/z)\), the reading obeys
$$
 \left|\sigma_j y_j-a(s)\sin(\psi_j-q_j)\right|
 \le 0.01+0.001+1.01/500+o(1),\qquad a(s)=(1+s^2)^{-1/2}.
$$
This sign follows from \(-\sigma_j\cos(q_j+\theta_j+e)=\sin e\). The new points lie in the observation interval. Replacing \(a(s)\) by one increases the error bound by at most \((1-a_*)\sin(0.0145)\). Clip \(\sigma_jy_j\) to \([-\sin(0.0145),\sin(0.0145)]\) and apply \(\arcsin\). Its derivative is at most \(1/\cos(0.0145)\) there. Adding this correction to \(q_j\) gives phase error below \(0.0131\) for all sufficiently large \(z\), since the ratio of the modified error bound to \(\cos(0.0145)\) is strictly below \(0.0131\) in the limit.

Use the base carrier \(z\) and carriers \(z_j=z+\nu\), with gaps \(\nu=1,2,4,\ldots\) clipped at \(B\). All the offsets above have magnitude at most \(\pi/(2z\cdot0.99)<0.01\) for \(z\ge1000\), so the points stay in \([-1,1]\). The phase differences cancel \(\arctan s\) and estimate each \(\nu s\) within \(0.0262\) modulo \(2\pi\). At \(\nu=1\) choose the lift nearest zero using \(|s|<0.071\). For later gaps choose the lift nearest the previous prediction, since its error is at most \(3\cdot0.0262<\pi\). The last estimate of \(s\) has error below \(0.0262/B\). Reuse the refined phase at the base carrier and center \(x_0\). Its correct lift is within \((z+1)0.0262/B+0.0131<\pi\) of the predicted phase. After clipping to the image of the allowed \(s\) interval, inverting \(zs+\arctan s\) gives error below \(0.0131/z\) on \(s\).

Subtract \(g_p x_0\), giving a prediction of \(h\) with error below \((0.0131+0.99\cdot0.081)/z\). Use the original base triplet at zero to refine this prediction. Its phase error is below \(0.027\) and the true lift lies within \((1+1/z)(0.0131+0.99\cdot0.081)+0.027<\pi\) of the prediction. Inverting the clipped phase gives error below \(0.027/z\) on \(h\). The original gain refinement then gives \(0.0453/z\).

### Indistinguishability with the carrier period centered in the available range

In this regime, if \(B=0.0075z\), two different intercepts can give identical reports throughout the carrier range \([z,z+B]\), including with all nominal times available. Work with the channel-specific coefficient and scaled timing budgets above. Set \(h_0=1/2\), \(h_1=h_0+\Delta\), \(g=1\) and \(\Delta=2\pi/(z+B/2)\). For carrier \(z_j\), define \(a_j=z_j\Delta-2\pi\) and \(\tau_j=1/[500(z_j+1)]\). Use opposite constant timing shifts \(t_{0,j}=-t_{1,j}\), where \(t_{1,j}=-\operatorname{clip}(a_j/(2z_j),-\tau_j,\tau_j)\). The effective displacement \(\Delta_j=\Delta+2t_{1,j}\) satisfies
$$
 |z_j\Delta_j-2\pi|=\max(0,|a_j|-2z_j\tau_j),\qquad
 |a_j|\le\frac{0.0075\pi}{1+0.0075/2}.
$$
Also \(|\Delta_j|=O(1/z)\) uniformly. Thus for large \(z\),
$$
 |e^{-i(z_j+r)\Delta_j}-1|\le 0.01948+r|\Delta_j|.
$$
In fact \(2z_j\tau_j\to0.004\) uniformly, and twice the sine of half the remaining carrier phase bound is less than \(0.01948\).

Apply the earlier capped perturbation to this effective displacement with \(A=0.01948\) and \(R=1.6\). The squared relative difference norm has uniform limiting upper bound \(A^2(R/2+1/4)\). The residual uniform amplitude bound has limiting upper bound \(Ae^{-R}/2\). The strict inequalities \(A\sqrt{R/2+1/4}<0.02\) and \(Ae^{-R}/2<0.002\) give each record a relative coefficient norm below \(0.01\) after the equal split, and a common reported amplitude inside the per-reading noise budget by taking the midpoint. Nominal intercepts differ by \(\Delta\), so the worst-case error is at least \(\pi/((1+0.0075/2)z)\). This rules out the target \(0.027/z\) at this range even for adaptive protocols with arbitrarily many readings.

### A stronger obstruction on the nominal observation window

On the given window \([-1,1]\), the same indistinguishability conclusion holds for \(B=0.0077z\) for all sufficiently large \(z\). Use the same centered shift and clipped timing rule with this new \(B\), and set \(D_j(r)=e^{-i(z_j+r)\Delta_j}-1\). Uniformly in the band,
$$
 |D_j(0)|<0.0201,\qquad |D_j(r)-D_j(0)|\le r|\Delta_j|.
$$
The first bound follows from \(0.0077\pi/(1+0.0077/2)-0.004<0.0201\) and \(2z_j\tau_j\to0.004\).

Use the quadratic polynomial
$$
 P(r)=c_0+c_1(1-2r)+c_2(1-4r+2r^2),\quad
 (c_0,c_1,c_2)=(0.9011,-0.4139,-0.07386).
$$
The allowed perturbations are complex at positive ordinates with their conjugates at the negative ordinates. Explicitly, use relative coefficients \(u_{0,j}(r)=e^{i(z_j+r)\Delta_j}v_j(r)/2\) and \(u_{1,j}(r)=-v_j(r)/2\) in the two records, as seen by factoring out the phase of the second record. In the relative-coefficient representation the physical positive-ordinate perturbation is \((A_{H_j}/S_{H_j})e^{-v_j^{\rm G}\gamma^2/2}u_{i,j}(r)\), where \(v_j^{\rm G}=d^2/z_j\) is the Gaussian parameter. Its negative-ordinate coefficient is the conjugate. The output is real and each relative norm is half the difference norm. In the positive-frequency envelope difference use the relative perturbation \(v_j(r)=-D_j(0)P(r)\) against \(d\nu_{2,j}\) and split it between the two records as before. The displayed basis is orthonormal under \(2e^{-2r}dr\), by integrating monomials. Convergence of moments gives a limiting upper bound \(0.0201\sqrt{c_0^2+c_1^2+c_2^2}<0.02\) on the relative difference norm, uniformly in the band.

The residual demodulated difference, up to a carrier factor of modulus one and an error tending uniformly to zero on compact intervals, is \(D_j(0)E(s)\) at scaled argument \(s\), where
$$
 E(s)=\frac1{1-is}-\frac{2}{2-is}\left(c_0+c_1\frac{-is}{2-is}+c_2\left(\frac{-is}{2-is}\right)^2\right).
$$
Indeed \(\nu_{1,j}\) and \(\nu_{2,j}\) converge to \(e^{-r}dr\) and \(2e^{-2r}dr\), with uniform exponential moment bounds. Use the Lipschitz estimate on \(D_j\) to remove its \(r\)-dependence at a cost \(O(1/z)\) in the unperturbed term, then integrate the three polynomial terms against \(2e^{-2r+irs}dr\). The raw cumulative mass on \((0,r]\) is bounded by \(C(1+r^2)\) uniformly in the band. This follows by integrating \(1+\log(1+r/z_j)/\ell_j\le1+r/(z_j\ell_j)\) and adding the two strict-count errors, bounded by \(2\pi d(2B(H_j)+r/z_j)/\ell_j\). Integration against the Gaussian tail weights therefore gives uniformly vanishing tails for all the polynomial moments used here. In particular the earlier finite-cutoff estimate \(\int r\,d\nu_{1,j}<1.002\) holds in every channel. The scaled arguments for nominal \(x\in[-1,1]\) belong to a fixed compact interval, so the convergence suffices throughout the observations.

For \(y=s^2\), multiply \(0.09949^2-|E(s)|^2\) by \((1+y)(4+y)^3\). The result in ascending powers of \(y\) is
$$
 0.0074912064-0.0731609808y+0.1854471116y^2+0.0986375589y^3+0.0098982601y^4.
$$
The constant, linear and quadratic terms form a quadratic with positive leading coefficient and negative discriminant. The remaining terms are nonnegative for \(y\ge0\). Thus \(|E(s)|<0.09949\) for all real \(s\) and \(0.0201\cdot0.09949<0.002\). This yields a common report at every nominal point and hence worst-case error at least \(\pi/((1+0.0077/2)z)\). This proof uses uniform convergence on the fixed observation window.

### An explicit finite-cutoff range

Both endpoints of the bracket hold for \(z\ge10^8\) and \(0<d\le10^{-8}\). The sufficient endpoint still uses the same adaptive rule, and the obstruction uses the same polynomial and timing shifts.

Put \(\mu_j((0,r])=r+J_j(r)\) in the raw normalization above. The count estimate gives
$$
 |J_j(r)|\le r^2/(32z_j)+10d(1+r/z_j).
$$
Indeed \(\ell_j>16\), \(B(H_j)/\ell_j<3/4\), and the smooth density differs from one by at most \(r/(z_j\ell_j)\). For \(p=1,2\), \(|s|\le2\), and a nonnegative integer \(k\), compare the raw integral of \(r^k e^{irs-pr-pr^2/(2z_j)}\) against \(\mu_j\) with the integral of \(r^k e^{irs-pr}\) against \(dr\). The boundary term at zero vanishes since the count is strict. After integration by parts, the bound for their difference is
$$
 \int_0^\infty e^{-pr}
 \left[\left(\frac{r^2}{32z_j}+10d(1+r/z_j)\right)
       \left(k r^{k-1}+(p+2)r^k+\frac{p}{z_j}r^{k+1}\right)
       +\frac{p r^{k+2}}{2z_j}\right]\,dr ,
$$
with the first derivative term zero when \(k=0\). The last term bounds the Gaussian-weight replacement. Integrating the monomials and using \(1/z_j\le1/1000\) in the derivative and in the factor multiplying \(d\) bounds this by \(E_1=1.2/z+31d\) for \(p=1,k=0\) and \(E_2=7/z+46d\) for \(p=2,0\le k\le4\). The mass errors obey these same bounds by taking \(s=k=0\). Division by the actual mass therefore bounds the corresponding probability-measure errors by \(3E_1\) and \(6E_2\), respectively. For the second bound, the limiting normalized \(k\)-th absolute moment is \(k!/2^k\le1.5\).

For the adaptive upper bound, the quadrature and the near-zero reading each incur at most \(2/z\) from envelope motion and from using \(g_p\) for the phase shift. The bound follows by adding \(1.01^2\pi/(2\cdot0.99z)\) and \(1.01\cdot0.081\pi/(2\cdot0.99z)\). The uniform error replacing the unperturbed envelope is at most \(3E_1\). In the argument and inverse-sine estimates above, adding \(3E_1+2/z\) to the error numerators still gives \(0.0145\) and \(0.0131\). All lifting steps continue to hold.

For the fixed-window obstruction, the finite timing discrepancy adds at most \(0.004/(z+1)\) to the limiting phase bound, so \(|D_j(0)|<0.0201\) still holds. In the unperturbed difference the replacement of \(D_j(r)\) by \(D_j(0)\) costs less than \(6.4/z\) by the first moment bound. The sum of absolute coefficients of \(P\) in powers of \(r\) is less than \(1.685\). Thus the finite difference norm is bounded by \(0.0201\sqrt{c_0^2+c_1^2+c_2^2+18E_2}<0.02\). The finite residual on the whole nominal window is bounded by
$$
 0.0201\cdot0.09949+6.4/z+0.0201(3E_1+11E_2)
 \ \le\ 0.0019999496\ <\ 0.002.
$$
The constants are checked by outward interval arithmetic. Consequently the same two records fit a common transcript at finite cutoff.

### Tighter finite carrier bounds

The same adaptive procedure with \(B=0.00835z\) gives errors below \(0.027/z\) on \(h\) and \(0.0453/z\) on \(g\) for \(z\ge10^7\) and \(0<d\le10^{-8}\). In the finite phase calculation above, \(3E_1+2/z\) now gives the refined bound \(0.01306\) radians. The base lift discrepancy is at most \((1+10^{-7})2(0.01306)/0.00835+0.01306<\pi\). The first lift, intermediate lifts, and final refinements use the same inequalities.

For the fixed-window obstruction, the revised polynomial has coefficients \((0.901118,-0.413871,-0.073822)\) in the same orthonormal basis. Its monomial coefficient norm is \(1.684099\) and its limiting squared norm is \(0.988752542249\). The revised residual \(E\) satisfies \(|E(s)|<0.099437\). To check this bound, let \(y=s^2\) and \(Q(y)=(0.099437^2-|E(s)|^2)(1+y)(4+y)^3=\sum_{k=0}^4 q_k y^k\). With \(\rho=0.1784\), write
$$
 Q(y)=q_2 y^2+b y+c+q_3(y-\rho)^2(y+2\rho)
                   +q_4(y-\rho)^2(y^2+2\rho y+3\rho^2),
$$
where \(b=q_1+3q_3\rho^2+4q_4\rho^3\) and \(c=q_0-2q_3\rho^3-3q_4\rho^4\). Exact arithmetic gives \(q_2,q_3,q_4>0\) and \(b^2-4q_2c<-0.00001108\). Hence \(Q>0\) for \(y\ge0\).

For \(z\ge10^7\), use \(B=0.0077z\) and the carrier discrepancy cap \(A=0.020098\). For \(z\ge10^8\), use \(B=0.007704z\) and \(A=0.02011\). The finite timing bound in each case gives \(|D_j(0)|<A\). In the two cases, the relative difference norms are below \(0.019984866\) and \(0.019996684\), respectively. The finite amplitude estimate \(A(0.099437+3E_1+11E_2)+6.4/z\) is below \(0.001999408\) and \(0.001999879\), respectively. Half of each budget suffices after taking the conjugate coefficient split and the midpoint report. These same indistinguishable records restrict to every smaller carrier range.

### A bound on compensation in the limiting complex envelope

Consider the limiting exponential measures and a constant carrier discrepancy of modulus \(A\). Rotate by a common phase so that \(A\ge0\), and let the corrected complex residual be
$$
 F(s)=\frac{A}{1-is}-\int_0^\infty v(r)e^{irs}\,2e^{-2r}\,dr .
$$
Assume \(\|v\|_{L^2(2e^{-2r}dr)}\le0.02\) and that the error \(0.002\) bounds \(|F(s)|\) on an interval containing \(\pm0.422\). The largest compensable \(A\) is between \(0.020113\) and \(0.02011463\). The lower value is realized by \(v=0.020113P\) with the revised polynomial. Its coefficient norm is below \(0.019999571\), and its residual is below \(0.001999976382\) for every real \(s\).

For the upper bound, put \(a=0.177\), \(\tau=0.422\), and apply the real functional
$$
 \frac12\operatorname{Re}\big((a-i)F(\tau)+(a+i)F(-\tau)\big).
$$
Its absolute value is at most \(0.002\sqrt{a^2+1}\). On the unperturbed term it gives \(A(a+\tau)/(1+\tau^2)\). Its action on the perturbation is the real part of the integral of \(v(r)K(r)\) against \(2e^{-2r}dr\), where \(K(r)=a\cos(\tau r)+\sin(\tau r)\). Consequently
$$
 A\,\frac{a+\tau}{1+\tau^2}
 \le 0.02\left(\frac{a^2+1}{2}+
              \frac{a^2-1+2a\tau}{2(1+\tau^2)}\right)^{1/2}
      +0.002\sqrt{a^2+1}.
$$
The square-root expression is the exact \(L^2\) norm of \(K\) by the double-angle identities. Division gives \(A<0.02011463\). This bounds the limiting complex-envelope compensation problem. The measured real traces with unknown registration and timing still have the finite carrier bounds proved above.

### Two real readings rule out the centered fixed-gain alias

Keep \(z\ge10^8\), \(0<d\le10^{-8}\), and \(0.007706z\le B\le z\). Two real readings rule out the specific pair of registrations with \(g=1\), \(h_0=1/2\), and \(h_1=h_0+\Delta\), where \(\Delta=2\pi/(z+B/2)\). Each record may have its own fixed coefficient perturbation and each reading its own timing and amplitude errors, as above.

Set \(b_*=0.007706\), \(\delta=\pi b_* /(1+b_*/2)\), and choose \(W=(2\pi+\delta)/\Delta\). This carrier lies in \([z,z+B]\) since \(W\Delta-2\pi\) increases from a negative value to \(\pi(B/z)/(1+B/(2z))\) on that interval. Let \(a=0.177\), \(t=0.422\), \(C_\pm=a\mp i\), \(C=\sqrt{1+a^2}\), and \(\bar h=(h_0+h_1)/2\). For target arguments \(s_\pm=\pm t\), take the nearest \(s\) with \(e^{iWs}=-iC_\pm/C\) and read at \(x=s-\bar h\). The move from either target is at most \(\pi/W\), so both readings are in the nominal window.

For record \(i\in\{0,1\}\), write \(\sigma_i=2i-1\), let \(\eta\) denote its timing shift at the reading, and let \(\Phi\) and \(p_i\) be its unperturbed envelope and coefficient correction at carrier \(W\). Since \(W\Delta/2=\pi+\delta/2\), the signed reading multiplied by \(C\), before amplitude error, is
$$
 \operatorname{Im}\!\left[C_\pm e^{i(\sigma_i\delta/2+W\eta)}
              (\Phi+p_i)(s+\sigma_i\Delta/2+\eta)\right].
$$
This expression increases with \(\eta\) over its entire allowed interval. Its derivative divided by \(W\) is bounded below by
$$
 u\cos(0.017)-|v|\sin(0.017)
     -C\left(0.01+3E_1+(6.3+1.012)/z\right)>0.48,
 \qquad u=\frac{a+t}{1+t^2},\quad v=\frac{at-1}{1+t^2}.
$$
Indeed \(C_\pm/(1-is_\pm)=u\pm iv\), the phase angle has magnitude below \(0.017\), the actual envelope argument is within \(6.3/z\) of its target, and \(|(\Phi+p_i)'|<1.012\). The last bound follows from the first moment of \(\nu_1\) and Cauchy–Schwarz with the second moment of \(\nu_2\).

The smallest difference between the second and first candidate records at either location is therefore attained at the respective shifts \(-\tau_W,+\tau_W\), with \(\tau_W=1/[500(W+1)]\). Both locations use the same extreme phase \(\gamma=\delta/2-W\tau_W>0\). Freeze the envelopes at \(s_\pm\). Averaging the two scaled differences, the unperturbed term becomes the two-point real functional applied to \(2\sin(\gamma)\Phi\). The frozen coefficient difference, after a common phase rotation, has norm at most \(0.02\) since the two corrections have norms at most \(0.01\). The total error from freezing the envelopes is at most \(13/z\).

The finite transform estimate changes the signal response by at most \(3CE_1\). The squared norm of \(K(r)=a\cos(tr)+\sin(tr)\) in the finite measure differs from its limiting value \(N^2\) by at most \(3C^2E_2\), since the oscillating term of \(K^2\) has amplitude \(C^2/2\). Thus the average scaled difference after allowing both amplitude errors is at least
$$
 2\sin(\delta/2-0.002)(u-3CE_1)
   -0.02\sqrt{N^2+3C^2E_2}-0.002C-13/z
   >4.38\cdot10^{-7}.
$$
Outward rounding verifies this bound at \(z=10^8,d=10^{-8}\), where the error terms are largest. At least one of the two reports separates the candidates. This establishes the real-observation threshold for the stated centered pair under independent timing errors. Uniform recovery over all registrations uses the wider sufficient carrier range above.

### The test for every translation of the centered pair

If \(B\ge0.007981z\), two real readings separate every pair satisfying \(h_1-h_0=2\pi/(z+B/2)\) and sharing an arbitrary allowed gain \(g\). The sampling locations depend on the candidate pair. The finite conditions on \(z,d\) and all error budgets stay as above.

Use \(b_*=0.007981\) in the choice of \(W\). Set \(s_1=0.031\), \(s_2=0.788\), \(C_1=0.5512+0.2987i\), and \(C_2=-0.21565-0.30444i\). At each \(s_j\), choose the nearest \(s\) with \(e^{iWs}=-iC_j/|C_j|\) and sample at \(x=(s-\bar h)/g\). Every midpoint \(\bar h\in[-0.01,1.02]\) and gain \(g\in[0.99,1.01]\) gives an argument window containing \([0.03,0.98]\). The phase adjustment is at most \(\pi/W<0.001\), so both readings are allowed.

Put \(U_j=C_j/(1-is_j)\), \(M=|C_1|+|C_2|\), and
$$
 N^2=|C_1|^2+|C_2|^2+
 2\operatorname{Re}\frac{C_1\overline C_2}{1-i(s_1-s_2)/2}.
$$
Here \(N^2\) is the limiting squared norm of the kernel \(\sum_j C_je^{is_jr}\) under \(2e^{-2r}dr\). The finite norm-square error comes from the cross term alone and is at most \(12|C_1C_2|E_2\), since \(|s_1-s_2|<2\). At each point the same timing derivative computation as above gives lower bound
$$
 \operatorname{Re}(U_j)\cos(0.017)-|\operatorname{Im}(U_j)|\sin(0.017)
  -|C_j|\left(0.01+3E_1+(6.3+1.012)/z\right)>0.0062.
$$
Thus each weighted reading is again minimized or maximized by the corresponding extreme timing offset. Sum the two weighted differences with these offsets and freeze the envelopes at \(s_j\). The cost is at most \(2(6.3)(1.012)M/z<13/z\). The difference of the phased corrections has norm at most \(0.02\), so Cauchy–Schwarz and the finite transform estimate give the following lower bound after allowing amplitude errors:
$$
 2\sin(\delta/2-0.002)
 \left(\sum_j\operatorname{Re}(U_j)-3ME_1\right)
 -0.02\sqrt{N^2+12|C_1C_2|E_2}-0.002M-13/z
 >9\cdot10^{-7}.
$$
All constants use outward-rounded intervals at \(z=10^8,d=10^{-8}\). A positive sum implies that some reading separates the candidates. The claim covers all translations and common gains of this prescribed spacing. Recovering an unknown registration among all different gains still uses the uniform sufficient bandwidth proved above.

### Uniform intercept recovery with known gain

At \(z\ge10^8\), \(0<d\le10^{-8}\), and with known common gain \(g\), carrier range \(B=0.008z\) suffices to recover the intercept with error below \(0.01306/z\). Use the same coefficient, reading, and timing error model. The rule uses logarithmically many phase readings and at most 4,188 additional real readings.

Put \(\epsilon=0.01306\). Use the adaptive common center \(x_0\) and the doubling carrier gaps up to \(B\). The earlier finite phase calculation applies at this range, since it uses only the phase error bound and doubling lifts up to the last gap. All registrations compatible with the readings have \(s=h+gx_0\) within \(2\epsilon/B\) of the same coarse estimate \(\hat s\). The base and top measured phases \(q_W\) also constrain \(Ws+\arctan s\) modulo \(2\pi\) within \(\epsilon\).

For two compatible intercepts \(h_1>h_0\), write \(\Delta=h_1-h_0=s_1-s_0\le4\epsilon/B\). At each endpoint \(W=z,z+B\), the phase difference \(W\Delta+\arctan s_1-\arctan s_0\) is within \(2\epsilon\) of \(2\pi m\), where \(m\in\{0,1\}\) because the difference is nonnegative and below \(4\pi-2\epsilon\). The integer is the same at both endpoints, since the phase difference changes by at most \(B\Delta\le4\epsilon\). If \(m=0\), monotonicity of the arctangent gives \(\Delta<2\epsilon/z\). If \(m=1\), let \(\delta_W=W\Delta-2\pi\). Then
$$
 |\delta_W|\le 2\epsilon+\Delta,\qquad
 \max(|\delta_z|,|\delta_{z+B}|)\ge\frac{\pi(B/z)}{1+B/(2z)}.
$$
The second inequality follows by minimizing the maximum of the absolute endpoint mismatches over \(\Delta>0\). The minimum occurs when the two endpoint mismatches are opposite and equal in magnitude.

At the endpoint with larger absolute mismatch, apply the last two-point real test with its two fixed weights and target arguments, using the sign of \(\delta_W\) in the weighted difference. The same timing derivative stays positive since \(|\delta_W|/2+W\tau_W<0.017\). For a positive mismatch, the smallest signed difference uses \(\eta_1=-\tau_W,\eta_0=+\tau_W\); for a negative mismatch, it uses \(\eta_1=+\tau_W,\eta_0=-\tau_W\). The resulting coefficient difference still has norm at most \(0.02\), and the phase signal is \(2\sin(|\delta_W|/2-W\tau_W)\). The bound \(W\Delta\le2\pi+2\epsilon\) keeps the total envelope-argument displacement below \(6.3/z\). Using the endpoint lower bound on \(|\delta_W|\) in the finite norm calculation gives a signed sum of the two exact aligned differences exceeding \(3.38\cdot10^{-5}\) after amplitude error.

The measurements can implement this test without knowing the pair. On the coarse feasible interval for \(s\), the base phase \(zs+\arctan s\) spans less than \(4\pi-2\epsilon\), so at most two lifts of the allowed base phase arc meet the interval. For each such lift intersect its inverse image with the coarse interval and the prior for \(h\), after translating by \(gx_0\). The interval for each lift has width at most \(2\epsilon/z\). If both lifts occur, their interval centers have an average \(\hat h_{\rm mid}\) within \(\epsilon/z\) of the midpoint of any feasible pair on different lifts.

For each of the two endpoint carriers \(W\) and each of the two translated test targets, first choose the aligned argument \(s\) as in the last section. Take readings at
$$
 x=\frac{s-\hat h_{\rm mid}}g+\frac{j(0.000025)}{gz},
 \qquad j=-523,\ldots,523.
$$
This mesh includes a point within \(0.0000125/z\) in scaled argument of the ideal reading location for any pair on different lifts. The points stay in the observation window since the target arguments lie in its uniform interior \([0.03,0.98]\), with adjustment less than \(0.001\). At the nearest mesh points use the same actual timing shifts as in the ideal test. The two traces have derivative in the scaled argument bounded by \(1.012(W+1)\). Thus the extra loss in the weighted sum is less than \(2.57\cdot10^{-5}\), still leaving positive separation. The doubled base lift is impossible for jointly compatible intercepts. If only one lift meets the coarse interval, the extra readings can be omitted. Taking the midpoint of the remaining compatible intercept set gives error below \(\epsilon/z\). The outward-rounded replay checks the margins, including the mesh loss.

### Joint recovery at a carrier range of 0.00805 times the base carrier

At \(z\ge10^8\) and \(0<d\le10^{-8}\), \(B=0.00805z\) suffices for intercept error below \(0.027/z\) and gain error below \(0.0453/z\), with both parameters unknown. As above, each carrier has its own fixed coefficient error and the timing and amplitude errors may vary on every reading. The adaptive rule uses logarithmically many phase readings and at most 15,004 additional real readings.

Use the last two weights \(C_j\) and arguments \(s_j\). Set \(U_j=C_j/(1-is_j)=u_j+iv_j\), with \(u_j>0\), and use the reference argument \(s_*=\sum_j u_js_j/\sum_j u_j\), which lies in \((0.05135,0.05136)\). Run the doubling-gap procedure at \(x_0\) up to \(B\) without the last base lift. It gives a common coarse estimate \(\hat s\) within \(2\epsilon/B\) of all compatible arguments at \(x_0\), where \(\epsilon=0.01306\). Let \(x_*=(s_*-\hat h)/g_p\), with \(\hat h=\hat s-g_px_0\) and \(g_p\) the clipped pilot gain. The pilot error is below \(0.081/z\). Every compatible scaled argument at \(x_*\) differs from \(s_*\) by less than \(2\epsilon/B+0.162/z<3.5/z\), and \(x_*\) lies strictly inside \((-0.99,0.99)\). This follows from the intercept prior and \(|\hat h-h|<2\epsilon/B+0.081/z\). Use the refined phase readings at \(x_*\) on the two endpoint carriers, with error below \(\epsilon\) as before.

Suppose two compatible registrations occupy different base lifts at \(x_*\). Order them by their scaled arguments there and write \(\Delta_*>0\) for their difference. The same phase-difference argument as in the known-gain test applies to these two arguments. In particular \(\Delta_*<7/z\), the lift difference is one at both endpoints, and at one endpoint the mismatch \(\delta=W\Delta_*-2\pi\) satisfies
$$
 \delta_{\min}\le|\delta|\le\delta_{\max},\qquad
 \delta_{\min}=\frac{\pi (B/z)}{1+B/(2z)},\qquad \delta_{\max}=2\epsilon+7/z .
$$
Write \(\bar h,\bar g\) for the parameter midpoints. The centered argument is \(s=\bar h+\bar g x\), and the local mismatch at any \(x\) is \(W(\Delta h+x\Delta g)-2\pi\). At an aligned reading near \(s_j\), its signed half differs from
$$
 q_j=\frac{|\delta|+n(s_j-s_*)}{2},\qquad n=\operatorname{sign}(\delta)W\Delta g/\bar g
$$
by less than \(0.56/z\). Indeed the mean argument at \(x_*\) differs from \(s_*\) by less than \(3.5/z\), the alignment moves \(s_j\) by at most \(\pi/W\), and \(|n|<0.166\) by the two pilot gain bounds. Choose the alignment \(e^{iWs}=-iC_j/|C_j|\) as above, and evaluate the difference of weighted reads with sign \(\operatorname{sign}(\delta)\). The individual envelope arguments differ from \(s_j\) by less than \(6.4/z\), using \(W\Delta_* \le 2\pi+2\epsilon\) and the slope bound. Freezing these arguments and replacing the half-mismatches by \(q_j\) costs less than \(16/z\) in the sum. Replacing the two unperturbed finite envelopes by \(1/(1-is_j)\) costs at most \(6ME_1\), where \(M=|C_1|+|C_2|\).

Allow each observation phase to move independently by at most \(\rho=0.002\) due to timing. Without these moves, the frozen unperturbed signed sum is \(2\sum_j u_j\sin q_j\). Its loss from timing is bounded by
$$
 2\rho\sum_j\max(u_j,|v_j\sin q_j|)+\rho^2\sum_j|U_j|.
$$
This follows from first-order Taylor estimates at \(q_j,-q_j\), using \(|u\cos q+v\sin q|+|u\cos q-v\sin q|=2\max(|u\cos q|,|v\sin q|)\) and the second derivative bound \(|U_j|\). For either record the coefficient contribution to the weighted sum is bounded by its relative norm \(0.01\) times the norm of its kernel. Set \(\Gamma=C_1\overline C_2/(1-i(s_1-s_2)/2)\), \(D=|C_1|^2+|C_2|^2\), and \(d_q=q_1-q_2\). The two squared kernel norms are at most
$$
 D+2\operatorname{Re}\big(\Gamma e^{i(\pm d_q-2\rho)}\big)
       +12|C_1C_2|E_2 .
$$
Indeed each relative phase lies in \(\pm d_q+[-2\rho,2\rho]\); \(\operatorname{Re}(\Gamma e^{i\theta})\) decreases on \(|\theta|\le0.067\), which contains both windows. The finite Fourier norm error is the stated last term. These bounds also apply when the sign of the mismatch interchanges the two profiles.

For the replay, bound the signal using \(\delta_{\min}\) in \(q_j\), since both \(u_j>0\) and the phases are within \((-0.075,0.075)\). Bound the timing loss over the whole mismatch interval. Subdivide \([-0.166,0.166]\) for \(n\) into 3,320 intervals of length \(0.0001\). Outward rounding in each interval shows that the signed signal exceeds the sum of the two coefficient bounds, the timing bound, \(0.002M\) for amplitude errors and the freezing and finite-transform losses by more than \(5.50\cdot10^{-5}\).

To use this test from data, recover the at most two lifted intervals for the scaled argument at \(x_*\) from its coarse localization and the base phase reading. Each lifted interval has width at most \(2\epsilon/z\). For a pair occupying different lifts, the average of the two interval centers, \(\hat s_{\rm mid}\), estimates the mean argument of the pair at \(x_*\) within \(\epsilon/z\). For both endpoints and both aligned targets \(s\), take the readings
$$
 x=x_*+\frac{s-\hat s_{\rm mid}}{g_p}
              +\frac{j(0.00004)}{g_pz},\qquad j=-1875,\ldots,1875.
$$
The ideal location \(x_*+(s-\bar s(x_*))/\bar g\) lies within this grid because its error in \(g_p x\) is bounded by \((\epsilon+0.74(0.081)/0.99)/z<0.075/z\). The nearest sample incurs at most \(0.00002/(g_pz)\) additional error in nominal time. The scaled derivative bound and \(g_i/g_p\le1.01/0.99\) give a further weighted loss below \(4.18\cdot10^{-5}\). All grid points stay in the nominal window by the same interior target bounds. Thus opposite base lifts cannot both be compatible. If there is only one lift, omit the grid. Recover the scaled argument at \(x_*\) from the surviving interval to error at most \(\epsilon/z\). Subtract \(g_px_*\) to locate the intercept to within \((\epsilon+0.081)/z\). The original base reading at zero then has a unique lift, recovering the intercept to error below \(0.027/z\). Apply the earlier gain refinement to get error below \(0.0453/z\).

### An alias near the edge of the registered interval

The obstruction extends to \(B=0.007891z\) for \(z\ge10^8\), \(0<d\le10^{-8}\). Use \(g=1\), common registration offset \(b=0.01\), and \(c_0=1-\Delta,c_1=1\), with \(\Delta=2\pi/(z+B/2)\). The intercepts are \(1.01-\Delta,1.01\). Under the same clipped constant timing shifts as before, the whole window for either record lies in \(I=[0.00999,2.01001]\). The maximum residual carrier angle is at most \(\pi (B/z)/(1+B/(2z))-0.004+0.004/z\). Taking its chord bounds \(|D_j(0)|\) by \(A=0.020692513\). The first moment bound still controls \(D_j(r)-D_j(0)\) in the unperturbed envelope by \(6.4/z\).

For this window use the complex polynomial \(P(r)=c_0'+c_1'(1-2r)+c_2'(1-4r+2r^2)\) with
$$
 (c_0',c_1',c_2')=(0.91092035+0.0405669i,\ -0.29117142-0.04437339i,\ -0.03224001-0.1207275i).
$$
Under \(2e^{-2r}dr\) its squared norm is \(0.9337858984856911\), and the sum of moduli of its monomial coefficients is below \(2.301\). The residual \(E(s)\) in the preceding polynomial test now obeys \(|E(s)|<0.09664\) on \(I\). To verify it, multiply \(0.09664^2-|E(s)|^2\) by \((1+s^2)(4+s^2)^3\). The resulting rational polynomial has degree eight. On each of 1,024 equal intervals in \(I\), its nine degree-eight Bernstein coefficients exceed \(9/100000\). This is an exact rational test, so positivity holds between subdivision points as well.

The same moment constants \(E_1,E_2\) hold on \(|s|\le2.02\). In the derivative integral change \(p+2\) to \(p+2.02\) and integrate the monomials. The same rational inequalities still hold. The monomial bound of \(P\) gives corrections at most \(14E_2\) to its transform and \(32E_2\) to its squared norm. The earlier conjugate split with \(v_j(r)=-D_j(0)P(r)\) therefore costs at most \(A\sqrt{0.9337858984856911+32E_2}<0.02\) in difference norm. The uniform residual bound is \(A(0.09664+3E_1+14E_2)+6.4/z<0.002\). The midpoint of the two admissible real traces can be reported at each carrier and time, including for an adaptive rule. The two intercepts differ by $\Delta$, so every estimate has worst-case error at least $\Delta/2>0.027/z$. This gives the finite joint-recovery bandwidth bracket \((0.007891z,0.00805z]\).

### A smaller carrier range with the linked registration prior

In the physical prior \(h=b+gc\), \(c\in[0,1]\), \(|b|\le0.01\), the bound improves to \(B=0.008z\) even with unknown gain. Keep the same finite range and error targets. Besides the phase readings, this choice can use 60,804 real readings.

Every permitted pair has \(\bar h-\bar g\le0.01\) and \(\bar h+\bar g\ge0.98\), so the common centered argument interval contains \([0.01,0.98]\). In the joint affine-phase test use the targets \(0.0101,0.7836\) and weights \(0.539285+0.31133i\), \(-0.222589-0.304647i\). The resulting \(s_*\) is in \((0.02425,0.02426)\). Since \(h-g\le0.01\), the pilot bounds still give \(x_*>-0.99\), and \(h\ge-0.01\) gives \(x_*<0.99\). The transported coarse radius is at most \(3.427/z\), so the phase and lift bounds continue to apply.

For these targets use \(0.761\) for the maximum distance from the reference argument, \(0.077\) for the half-phase bound, and \(0.069\) for the kernel's relative-phase window. The same finite calculation gives an aligned signed margin greater than \(1.18\cdot10^{-5}\) against the timing, coefficient and reporting errors. Use mesh step \(0.00001/(g_pz)\) and indices \(-7600\) through \(7600\). Its radius in \(g_px\) is \(0.076/z\), above the required \((\epsilon+0.761(0.081)/0.99)/z\). The probe settings remain in the physical window since the total displacement of the lower target is below \(0.0001\). After the nearest-grid loss, the certified margin still exceeds \(1.45\cdot10^{-6}\). Thus only one base lift remains, and the same intercept and gain refinements give errors below \(0.027/z\) and \(0.0453/z\). In this linked prior the finite joint-recovery bracket is \((0.007891z,0.008z]\). [Replays for both bandwidth endpoints](https://github.com/the-omega-institute/trureturing-experiments/tree/11e6b2b77ee474ddefb0d532af983fe1f3b1ecfc/experiments/ch39-omega-research/replay/native-prime-tail-readout)

### Interpolation reduces the number of real readings

The same finite bandwidth and error bounds allow much shorter grids. At \(B=0.008z\) the linked registration prior needs at most 236 additional real readings. The known-gain test at this bandwidth needs at most 20, and the joint rectangular-prior test at \(B=0.00805z\) at most 68. Each count is in addition to the logarithmic phase readings.

For a channel \(W\), write \(f(s)\) for the normalized signed trace with its fixed coefficient correction and without the per-reading errors. It satisfies \(|f''(s)|\le1.02(W+1)^2\). The unperturbed part has second derivative bounded by \(W^2+2.004W+3\), by the first-moment bound and the same strict-count moment estimate at \(p=1,k=2\). The coefficient contribution has second derivative bounded by \(0.01\sqrt{\int(W+r)^4\,d\nu_2}\le0.01(W+2)^2\), since each of the first four moments of \(\nu_2\) is less than two. Their sum gives the displayed bound for \(W\ge1000\).

For any ideal test time between neighboring nominal grid times, form the linearly interpolated report. In either candidate record the same convex combination of its two actual arguments equals the ideal argument plus an admissible timing error. The interpolated amplitude error still has magnitude at most \(0.001\). Taylor's theorem bounds the difference between the convex combination of the exact trace values and the trace at the convex combination of arguments by \(1.02(W+1)^2\Delta_s^2/8\), where \(\Delta_s\) is the separation of the two actual arguments. This also covers independent timing errors whose actual order is reversed.

With grid spacing \(k/(g_pz)\), the phase-scaled separation satisfies \((W+1)\Delta_s\le(1+B/z+1/z)(1.01/0.99)k+0.004\), using the same timing bound at both endpoints. Thus the additional loss in the two-record weighted sum is at most
$$
 \frac{1.02M}{4}
 \left((1+B/z+1/z)(1.01/0.99)k+0.004\right)^2.
$$
For known gain use ratio one in place of \(1.01/0.99\). The exact test still separates the hypotheses when this loss is smaller than its aligned margin. The replay checks the linked-prior case at \(k=0.00262\) and indices \(-29,\ldots,29\), leaving margin greater than \(4\cdot10^{-7}\). For the known-gain case take \(k=0.00655\) and indices \(-2,\ldots,2\). For the rectangular-prior joint case take \(k=0.0095\) and indices \(-8,\ldots,8\). All three grids have enough radius to cover the relevant midpoint errors. The readings used in each test are those at the two endpoint carriers and the two target arguments. Interpolated values are used only to exclude incompatible pairs, so the original intercept and gain refinements apply.

### Joint timing and coefficient bounds at narrower bandwidth

For the linked prior \(h=b+gc\) and \(z\ge10^8,\ 0<d\le10^{-8}\), the joint bandwidth bracket improves to \((0.007891z,0.007968z]\). The error bounds remain \(0.027/z\) for intercept and \(0.0453/z\) for gain. At \(B=0.008z\), 32 real readings beyond the logarithmic phase readings suffice.

Use the same targets \(p_1=0.0101,\ p_2=0.7836\), weights \(C_1,C_2\), and reference \(s_*\) as in the linked-prior test. Set \(U_j=C_j/(1-ip_j)\) and \(q_j=(|\delta|+n(p_j-s_*))/2\), with \(|n|<0.166\). For either record, put \(\varphi_j=\sigma q_j+\theta_j\) with \(\sigma=\pm1\) and \(|\theta_j|\le\rho=0.002\). Its signed contribution after the coefficient bound is at least
$$
 F_\sigma=\sigma\sum_j\operatorname{Im}(U_j e^{i\varphi_j})
 -0.01\left(D+2\operatorname{Re}(\Gamma e^{i(\varphi_1-\varphi_2)})
               +12|C_1C_2|E_2\right)^{1/2}.
$$
Here \(D=|C_1|^2+|C_2|^2\) and \(\Gamma=C_1\overline C_2/(1-i(p_1-p_2)/2)\). The square root bounds the finite kernel norm. It is itself the norm of the limiting kernel in \(L^2(2e^{-2r}dr)\) augmented by a fixed coordinate of squared magnitude \(12|C_1C_2|E_2\).

A common phase change preserves the norm, and the sum of the two real responses is strictly positive throughout the allowed phase box. Thus \(F_\sigma\) increases with \(|\delta|\), and we evaluate it at \(\delta_{\min}=\pi(B/z)/(1+B/(2z))\). In the first coordinate \(\operatorname{Re}(U_1e^{i\varphi_1})>0.01|C_1|\) throughout the box. The norm derivative has absolute value at most \(|C_1|\), since this is the norm of the derivative of the augmented kernel. It follows that the minimum uses \(\theta_1=-\sigma\rho\). In the second coordinate,
$$
 |\partial_{\theta_2}^2F_\sigma|\le H
 =|U_2|+0.01\left(|C_2|+\frac{|C_2|^2}{|C_1|-|C_2|}\right).
$$
The second derivative of a Hilbert norm is bounded in absolute value by the norm of the second derivative of its vector plus the squared norm of the first derivative divided by the norm of the vector. The reverse triangle inequality gives the denominator lower bound \(|C_1|-|C_2|\). Consequently the smaller value at \(\theta_2=\pm\rho\), less \(\rho^2H/2\), bounds \(F_\sigma\) from below throughout the interval. Add the two record bounds and deduct \(16/z+6ME_1+0.002M\) for freezing, finite-envelope comparison, and amplitude error. Outward rounding on 33,200 slope intervals verifies the aligned margins below.

For each carrier \(W\in\{z,z+B\}\) and target \(p_j\), choose the aligned \(s\) nearest \(p_j\) and center a nominal grid at \(x_*+(s-\hat s_{\rm mid})/g_p\). Give it half-width \(r_j/(g_pz)\), where \(r_1=0.01423,\ r_2=0.0754\), with \(J_j\) equal steps on each side. The ideal setting is inside the grid since its distance from that center, multiplied by \(g_pz\), is at most
$$
 \epsilon+\frac{0.081}{0.99}
 \left(|p_j-s_*|+\frac{\pi+2\epsilon/(B/z)+0.162}{z}\right)<r_j .
$$
This follows from the midpoint error \(\epsilon/z\), the pilot gain bound, and the coarse radius at \(x_*\). The replay checks \(|x_*|<0.99\) and checks that every grid point lies within the observation window using the centered argument interval \([0.01,0.98]\).

To bound interpolation, consider a record and two adjacent nominal arguments \(s_0,s_1\), with separation \(D_s=s_1-s_0\) and timing shifts \(\eta_0,\eta_1\). Write the ideal argument as \(s=(1-a)s_0+a s_1\). Compare the interpolated real trace with \((1-a)f(s+\eta_0)+a f(s+\eta_1)\). Expanding each endpoint around its corresponding shifted ideal argument, the linear terms sum to \(a(1-a)D_s[f'(s+\eta_1)-f'(s+\eta_0)]\). With \(L=1.02(W+1)^2\), Taylor's bound on the quadratic terms gives a total difference bounded by
$$
  L a(1-a)\big(D_s|\eta_1-\eta_0|+D_s^2/2\big).
$$
Take the product of the two interpolation weights at the two targets for each record. The resulting convex combination uses only admissible timing vectors at the ideal settings, with the same fixed coefficient perturbation. The aligned lower bound therefore holds for this convex combination. The interpolated amplitude errors stay within their original bounds. With \(d_j=(1+B/z+1/z)(1.01/0.99)r_j/J_j\), the two-record weighted interpolation loss is at most \(\sum_j 1.02|C_j|d_j(d_j+0.008)/4\).

| \(B/z\) | \(J_1,J_2\) | Additional real readings | Margin after interpolation greater than |
| --- | --- | ---: | ---: |
| 0.007968 | 84, 157 | 968 | \(9\times10^{-10}\) |
| 0.007970 | 15, 30 | 184 | \(8\times10^{-9}\) |
| 0.007974 | 7, 14 | 88 | \(2.66\times10^{-7}\) |
| 0.007980 | 4, 9 | 56 | \(4.85\times10^{-7}\) |
| 0.007990 | 3, 6 | 40 | \(2\times10^{-6}\) |
| 0.008000 | 2, 5 | 32 | \(2\times10^{-6}\) |

At least one carrier certifies a positive weighted difference for each pair on different base lifts. Equal grid reports would give equal interpolated reports at both ideal locations on that carrier, contradicting the margin. The surviving lift gives the same final intercept and gain refinements. [Archived replay](https://github.com/the-omega-institute/trureturing-experiments/pull/901/files)

### A degree-four alias at 0.007900 times the base carrier

The lower endpoint for the linked registration prior increases to \(0.007900z\) when \(z\ge10^8\) and \(0<d\le10^{-8}\). Use the same edge registrations \(h_0=1.01-\Delta,\ h_1=1.01\), with gain one, common \(b=0.01\), and \(\Delta=2\pi/(z+B/2)\). Keep the same clipped timing shifts on every channel. The window stays inside \(I=[0.00999,2.01001]\).

In the conjugate coefficient split use \(P(r)=\sum_{j=0}^4 c_jL_j(2r)\), where \(L_j(x)=\sum_{k=0}^j\binom{j}{k}(-x)^k/k!\). The coefficient list is
$$
\begin{aligned}
c_0&=0.911323758+0.041233881i,&
c_1&=-0.284143311-0.040516256i,\\
c_2&=-0.030428585-0.114873915i,&
c_3&=0.037778598-0.030531724i,\\
c_4&=0.017700644+0.008991986i.
\end{aligned}
$$
Orthogonality gives limiting squared norm \(\sum_j|c_j|^2\) under \(2e^{-2r}dr\). Integrating each monomial gives the residual
$$
 E(s)=\frac1{1-is}-\frac2{2-is}\sum_{j=0}^4 c_j
             \left(\frac{-is}{2-is}\right)^j.
$$
Outward Arb evaluation covers \(I\) with 3,943 intervals and proves \(|E|<0.09650\) throughout.

Use the integrated raw moment estimate above with \(p+2.02\) in place of \(p+2\). Write \(A_k\) for that bound at \(p=2\), with \(1/z_j,d\) replaced by \(10^{-8}\). Division by the actual mass bounds the error of the normalized \(k\)-th Fourier moment by
$$
 m_k=\frac{A_k+(k!/2^k)A_0}{1/2-A_0}.
$$
If \(a_k\) are the monomial coefficients of \(P\), the transform error is bounded by \(\sum_k|a_k|m_k\), and the squared norm error by \(\sum_{j,k}|a_ja_k|m_{j+k}\). The replay applies these bounds through degree eight. For the \(p=1\) envelope use three times its raw zeroth moment bound. With the same phase chord cap and strict-tail first moment estimate, the difference coefficient norm is below \(0.02\) by more than \(2.02\times10^{-6}\), and the normalized amplitude discrepancy is below \(0.002\) by more than \(3.54\times10^{-7}\). Both records can therefore report their pointwise midpoint, for every channel and time, including during adaptive acquisition. Their intercepts still differ by \(\Delta\), so worst-case intercept error \(0.027/z\) is impossible at this range. The joint bandwidth bracket is now \((0.007900z,0.007968z]\). [Replay of the sharpened bound](https://github.com/the-omega-institute/trureturing-experiments/pull/903/files)

### Timing the Hopf reading from the spectral registration

Suppose the spectral acquisition and the Hopf acquisition use the same affine clock \(t=h+gx\), with \(t\) in normalized physical time units for the registered trajectories. Let the elapsed times requested by the certified Hopf table lie in the image of \([-1,1]\) under the estimated clock and at distance greater than \(0.0723/z\) from launch and finish. To request elapsed time \(t_0\), choose \(x=(t_0-\widehat h)/\widehat g\). The joint Gaussian procedure gives \(|h-\widehat h|<0.027/z\) and \(|g-\widehat g|<0.0453/z\), so the physical timing error is less than \(0.0723/z\), since \(|x|\le1\).

On a unit-quaternion path of angular speed at most \(k\), the scalar Hopf height has Lipschitz constant at most \(2k\) in physical time. Differentiate \(qiq^{-1}\) on each leg, apply the norm bound to both terms, and integrate across the joins. At \(k=6.36,\ z\ge10^8\), the timing error therefore contributes less than \(9.2\times10^{-9}\) to each height report. If the height instrument has absolute error at most \(0.00004999\), the total error is less than \(0.00005\). Each report can then be used at the intended exact time in the existing certified table. The same estimate applies to the next setting selected from the first report. This gives a quantitative transfer from Gaussian spectral calibration to the two-reading Hopf test under a shared clock.

### Twenty-six real readings at \(B=0.008z\)

The pilot gain satisfies \(g_i/g_p\le1+0.081/(0.99z)<\kappa=1.000000001\) for every compatible record. In the grids above, use \(N_j\) equal subintervals on the whole width \(2r_j/(g_pz)\). Interpolation only needs coverage of the ideal time, so \(N_j\) may be odd.

Use local bounds for \(|f''|/(W+1)^2\) along the interpolation segments of a pair on opposite lifts. All these arguments are within \(7/z\) of their target \(p_j\), by \(6.4+2\kappa r_2+0.002<7\). The envelope derivative bounds and the second moment give
$$
 \frac{|f''(u)|}{(W+1)^2}
 \le\left|\operatorname{Re}\frac{e^{iWu}}{1-ip_j}\right|
       +0.010000001+3E_1+\frac{9.004}{z}+\frac{3}{z^2}.
$$
Here the coefficient term is at most \(0.01(W+2)^2/(W+1)^2\). On target 2 the real term is at most \(1/\sqrt{1+p_2^2}\). On target 1 the phase departure from alignment modulo \(\pi\) is at most
$$
 \alpha_1=\frac{\delta_{\max}+0.166|p_1-s_*|}{2}
              +\frac{0.56}{z}+2(1+0.008)\kappa r_1+0.002.
$$
Its real term is at most \((|\operatorname{Im}U_1|+|\operatorname{Re}U_1|\sin\alpha_1)/|C_1|\). The resulting curvature bounds are \(L_1=0.558\) and \(L_2=0.7972\). Applying the same mixed-timing interpolation, take \(N_1=3,N_2=8\) and let \(d_j=(1+0.008+1/z)\kappa\,2r_j/N_j\). The loss is at most \(\sum_j L_j|C_j|d_j(d_j+0.008)/4\). An independent outward-Arb calculation over 66,400 slope cells certifies a remaining margin above \(1.94\times10^{-6}\). The two carriers require a total of \(2(4+9)=26\) additional real readings. The intercept and gain refinements use the same surviving phase lift.

### Sixteen readings by comparing the two interpolation errors

The two traces at a carrier whose ideal lifts differ by one have similar second derivatives after reducing the carrier phases modulo \(2\pi\). Pair the Taylor remainders of the two records at each grid endpoint. This reduces the term proportional to the square of the grid width.

At target \(p_j\), compare two Taylor points at the same fraction of the nominal segment from the ideal setting to a given grid endpoint. Use each record's own timing shift at that endpoint. Their phase difference modulo \(2\pi\), in absolute value, is bounded by
$$
 A_j=\delta_{\max}+0.166|p_j-s_*|+\frac{1.12}{z}
 +(1+0.008)\frac{0.162}{0.99z}\,2r_j+0.004 .
$$
The first three terms give the ideal phase gap. The next term follows from the difference of the gains and the largest grid displacement, and the last term allows the two timing shifts. Write \(m_i=g_i/g_p\), so \(|m_1-m_0|<0.162/(0.99z)\) and \(m_i\le\kappa\). The signed leading curvature terms differ by at most \(A_j/\sqrt{1+p_j^2}\), by the chord bound on the two carrier phases. Each remaining term is bounded by the preceding curvature error \(\mathcal E=0.010000001+3E_1+9.004/z+3/z^2\). Consequently
$$
 \frac{|m_1^2 f_1''-m_0^2 f_0''|}{(W+1)^2}
 \le \kappa^2\left(\frac{A_j}{\sqrt{1+p_j^2}}+2\mathcal E\right)
       +\frac{2\kappa(0.162)L_j}{0.99z}
 <2\kappa^2 Q_j ,
$$
where \(Q_1=0.027,\ Q_2=0.073\). The last term accounts for the difference of the squared gain ratios. The bound holds along the entire pair of Taylor segments. Integrating the two remainders jointly gives a quadratic interpolation loss with \(Q_j\) in place of \(L_j\). The linear terms from the independent endpoint timing shifts still use \(L_j\).

With \(N_1=2\), \(N_2=4\), and \(d_j=(1+0.008+1/z)\kappa\,2r_j/N_j\), the weighted loss is at most \(\sum_j |C_j|(Q_j d_j^2+0.008 L_j d_j)/4\). The outward-rounded lower bound on the remaining separation exceeds \(1.14\times10^{-5}\). The two endpoint carriers use a total of \(2(3+5)=16\) real readings beyond the logarithmic phase readings at \(B=0.008z\), with the same intercept and gain accuracy. [Public replay](https://github.com/the-omega-institute/trureturing-experiments/pull/904/files)

### The alias extends to \(0.007901z\)

The same physical edge pair and timing construction yield a full-window alias at \(B=0.007901z\) with a degree-five coefficient correction. In the same Laguerre basis use the following exact coefficients.

| \(j\) | \(\operatorname{Re}c_j\) | \(\operatorname{Im}c_j\) |
| ---: | ---: | ---: |
| 0 | 0.911379874622 | 0.041390565244 |
| 1 | -0.283988166948 | -0.040166107309 |
| 2 | -0.030261345220 | -0.114419564875 |
| 3 | 0.037555322440 | -0.030233685239 |
| 4 | 0.017478895708 | 0.008954618970 |
| 5 | -0.000431014268 | 0.007988271321 |

The squared limiting norm is \(0.931370808955551283276380\). The residual is below \(0.096496\) across \([0.00999,2.01001]\), covered by 11,419 outward-rounded intervals. Extend the same normalized Fourier moment estimate through degree ten, and use \(2e/(1-e)\) for the envelope normalization error, where \(e\) is its raw zeroth moment bound. The difference coefficient norm is below \(0.02\) by more than \(2.43\times10^{-8}\), and the difference amplitude is below \(0.002\) by more than \(1.43\times10^{-7}\). The two records can therefore share all of their reports. The certified bracket becomes \((0.007901z,0.007968z]\).

### Fourteen reads using a common carrier phase interval

At \(B=0.008z\), 14 additional endpoint-grid readings suffice after the logarithmic pilot and phase reads. Keep the targets, aligned margin \(\mu\), and grid radii above. Put
$$
 \beta_j=(\delta_{\max}+0.166|p_j-s_*|)/2+0.56/z+0.002,
 \qquad \alpha_j=\beta_j+2(1+0.008)\kappa r_j.
$$
The short segment between the two timing-shifted ideal settings within each record has reduced phase in \([-\beta_j,\beta_j]\). All Taylor segments for either record, including the interval connecting their reduced phases, are inside \([-\alpha_j,\alpha_j]\). The leading second-derivative term is proportional to \(\operatorname{Im}(U_j e^{i\phi})/|C_j|\). On the short segment it is bounded by the smaller of
$$
 \frac{|\operatorname{Im}U_j|+|\operatorname{Re}U_j|\sin\beta_j}{|C_j|}
 \quad\text{and}\quad \frac1{\sqrt{1+p_j^2}}.
$$
The derivative of this leading term with respect to phase is bounded on the common Taylor interval by
$$
 V_j=\frac{|\operatorname{Re}U_j|+|\operatorname{Im}U_j|\sin\alpha_j}{|C_j|}.
$$
In the paired second-derivative bound replace \(A_j/\sqrt{1+p_j^2}\) by \(A_j V_j\), by the mean value theorem on that common interval. The finite-envelope error \(\mathcal E\) and the squared gain-ratio term remain in the bound. The replay gives \(Q_1=0.02436,\ Q_2=0.02609\) for the quadratic remainders and \(L_1=0.53265,\ L_2=0.7972\) for the linear timing terms, using only the short segment for the latter. With subinterval counts \(N_1=2,\ N_2=3\), the same interpolation loss formula leaves margin greater than \(7.9\times10^{-6}\). Across the two carriers this requires \(2(3+4)=14\) real readings, with the previous accuracy for intercept and gain.

For a lower bound on total reads, consider the physical rectangle \([-0.01,1]\times[0.99,1.01]\) in \((h,g)\), contained in the linked prior. At exact timing and zero coefficient error all normalized readings lie in \([-1,1]\). Round every report to the nearest multiple of \(1/500\); this costs at most \(0.001\) and gives 1,001 possible reports at every query. A rectangle packing with spacings \(0.054/z\) and \(0.0906/z\) requires a distinct transcript for every packed point to achieve both strict error bounds. Thus the number of total deterministic real readings is at least
$$
 \left\lceil\log_{1001}\left[
   \bigl(\lfloor1.01z/0.054\rfloor+1\bigr)
   \bigl(\lfloor0.02z/0.0906\rfloor+1\bigr)\right]\right\rceil.
$$
This is at least six at \(z=10^8\) and grows logarithmically in \(z\). [Joint replay archive](https://github.com/the-omega-institute/trureturing-experiments/pull/912)
