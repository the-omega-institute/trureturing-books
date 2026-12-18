# Finite Observations for the RH Synchronization Coefficients

## The observation window for the synchronization coefficients

`ARGUED` Let $J_B(K)=C_B/B$ be the renormalized synchronization coefficient and let $m_2(K;B)$ be the coordinate-clock curvature. Consider two positive cosine kernels of the same mass $M$ with the same cusp terms and the same subtraction defining $J_B$. Write $\Delta$ for the second value minus the first. When $\Delta K(t)=O(t^2)$ at zero, subtraction of the common cusp terms gives
$$
\Delta m_2=-\frac{B^3}{M}\int_0^\infty e^{-Bt}\Delta K(t)\,dt,\qquad
\Delta J_B=-\int_0^\infty W_B(t)\Delta K(t)\,dt,
$$
where
$$
W_B(t)=\frac2\pi\int_0^\infty \sqrt{B^2+u^2}\,e^{-t\sqrt{B^2+u^2}}\,du
      =\frac{B^2}{\pi}\bigl(\mathcal K_0(Bt)+\mathcal K_2(Bt)\bigr).
$$
Here $\mathcal K_j(z)=\int_0^\infty e^{-z\cosh v}\cosh(jv)\,dv$ is the modified Bessel function of the second kind. The formula for $\Delta J_B$ follows by substituting the Laplace formula for the difference of the two $H$ functions. Fubini applies because $|\Delta K(t)|=O(t^2)$ near zero, $|\Delta K|\le2M$, and the weight is $O_B(t^{-2})$ near zero and integrable at infinity. For the latter two bounds use $\sqrt{B^2+u^2}\le B+u$ and $\sqrt{B^2+u^2}\ge u$, and integrate the weight on $[1,\infty)$ first. Substitution $u=B\sinh v$ gives the Bessel formula.

::: {.theorem #thm-ou-native-synchronization-weight-tail title="Exact tail of the synchronization weight" lean="D5/S3/Analytic/Bessel/SynchronizationWeightTail.synchronizationWeight_tail"}
For every $B>0$ and $R>0$, the weight $W_B$ defined by the speed integral above is integrable on $(R,\infty)$ and satisfies
$$
\int_R^\infty W_B(t)\,dt=\frac{2B}{\pi}\mathcal K_1(BR).
$$
:::

Integrating the speed-lag kernel in $t$ cancels $\sqrt{B^2+u^2}$. The remaining exponential is bounded by $e^{-Ru}$ for $u>0$, which proves joint integrability and justifies changing the order. The substitution $u=B\sinh v$ then gives $\mathcal K_1$. The identity applies to the weight for any positive speed cap. Applying it to $\Delta J_B$ uses the common-subtraction formula above.

For fixed $B>0$, the fixed-order limit at order one gives $\mathcal K_1(BR)\sim\sqrt{\pi/(2BR)}\,e^{-BR}$ as $R\to\infty$.

::: {.theorem #thm-ou-native-fixed-bessel-leading title="Leading coefficient of the modified Bessel integral" lean="D5/S3/Analytic/Bessel/FixedOrderAsymptotic.fixed_order_besselK_leading"}
For every fixed real order $\nu$, the integral $\mathcal K_\nu(z)=\int_0^\infty e^{-z\cosh v}\cosh(\nu v)\,dv$ satisfies
$$
\lim_{z\to+\infty}\sqrt z\,e^z\mathcal K_\nu(z)=\sqrt{\pi/2}.
$$
:::

With $v=y/\sqrt z$, the rescaled kernel tends to $e^{-y^2/2}$. For $z\ge1$ and $y>0$, the inequalities $\cosh v\ge1+v^2/2$ and $|\nu|y\le y^2/4+\nu^2$ give the integrable bound $e^{\nu^2-y^2/4}$. Dominated convergence gives the half-line Gaussian integral. [DLMF §10.40(i), Eq. 10.40.2](https://dlmf.nist.gov/10.40.E2)

Two kernels that agree for $|t|\le R$ and satisfy $\|\Delta K\|_\infty\le D$ obey
$$
|\Delta m_2|\le \frac{B^2D}{M}e^{-BR},\qquad
|\Delta J_B|\le \frac{2BD}{\pi}\mathcal K_1(BR).
$$
One may always take $D=2M$ for positive kernels. If the observations instead differ by at most $\epsilon$ on this interval and satisfy $|\Delta K(t)|\le Lt^2$ there, the second bound gains at most $(4/\pi)\sqrt{2L\epsilon}$ and the first gains at most $B^2\epsilon/M$. For the second estimate extend $\min(\epsilon,Lt^2)$ to the half-line as a majorant for the contribution on $[0,R]$. Its integral against $W_B$ is bounded by $(2/\pi)\int_0^\infty\min(\epsilon,2L/(B^2+u^2))du$.

### Sharp rates and identical finite observations

Both decay rates in $R$ are sharp in the class of positive cosine laws, even in any fixed uniform neighborhood of the actual arithmetic kernel. Choose a nonzero even function $\phi\ge0$ with smooth compact support in $(-1/2,1/2)$ and put
$$
\phi_R(t)=\phi(t-R-1)+\phi(t+R+1).
$$
Its inverse Fourier density is real, even and Schwartz. Denote the corresponding signed measure by $\nu_R$ using the convention $\phi_R(t)=\int e^{itx}\,d\nu_R(x)$. The inverse Fourier density is the inverse transform of $\phi$ multiplied by $2\cos((R+1)x)$, so its total variation is bounded uniformly in $R$. Its total mass is $\phi_R(0)=0$. Thus its positive and negative parts each have the same mass $a_R$.

Let $\mu$ be the symmetric spectral measure of the actual corrected kernel, with total mass $M$. Remove $\delta a_R$ from one fixed pair of opposite atoms of $\mu$ and add $\delta\nu_R^+$ or $\delta\nu_R^-$ to obtain two positive measures. Fix $\delta>0$ sufficiently small to ensure both measures are positive for all $R$ and both transforms lie in the chosen neighborhood. They retain mass $M$ and the original cusp terms since each individual perturbation has finite second moment. The sharp-cutoff finite part changes by an absolutely convergent spectral moment since both perturbations also have finite first moment. Their cosine kernels differ by exactly $\delta\phi_R$, so every Gram matrix using sample times of span at most $R$ is identical for the two laws.

With the second kernel chosen to give $\Delta K=\delta\phi_R$, the two coefficient differences satisfy
$$
\begin{aligned}
\Delta m_2
  &=-\frac{\delta B^3}{M}\, e^{-B(R+1)}
       \int_{\mathbb R}e^{-By}\phi(y)\,dy,\\
\Delta J_B
  &\sim-\delta\sqrt{\frac{2 B^3}{\pi R}}\,e^{-B(R+1)}
       \int_{\mathbb R}e^{-By}\phi(y)\,dy .
\end{aligned}
$$
For the second equivalent, put $t=R+1+y$. For fixed $B>0$ and $|y|\le1/2$, the arguments $Bt$ all exceed any fixed threshold as $R\to\infty$. The normalized $\mathcal K_0(Bt)$ and $\mathcal K_2(Bt)$ therefore approach their common limit uniformly in $y$. Also $\sqrt{R/t}$ tends to one uniformly in $y$. Together these give the stated prefactor with $R$ in its denominator. The examples compare nearby positive spectral laws that share finite observations. Identifying the arithmetic law uses the complete prime formula.

The constants multiplying $D$ are also optimal when the uniform distance may vary. Choose instead even smooth cutoffs supported in $|t|>R$ with maximum one and tending pointwise to one there. Use each cutoff in the same Fourier inversion and the same atom replacement, choosing a sufficiently small positive coefficient for each pair. Divide the two changes by the uniform kernel distance and apply dominated convergence to the positive lag weights. Both constants are attained in the limit.

### Unequal clock curvature for the same finite window

::: {.theorem #thm-ou-native-cosine-window-weighted-gap title="A weighted gap beyond a finite cosine window" lean="D5/S3/Analytic/Fourier/CosineWindowWeightedGap.cosine_window_near_weighted_gap"}
Fix a finite positive measure $\mu_0$, a probability measure $\rho$, and $w>0$. For every $R\ge 0$ and $\epsilon>0$, there are two positive measures $\mu_+$ and $\mu_-$ of the same mass as $\mu_0+w\rho$. Their cosine kernels are each within $\epsilon$ of the background kernel at every lag and agree for $|t|\le R$. Both measures have the form $\mu_0+u\rho+\eta_\pm$ with the same $0\le u\le w$ and positive additions $\eta_\pm$ of finite absolute moments of every nonnegative integer order.

In the angular-frequency convention, the kernel of $\mu_+$ minus that of $\mu_-$ is a positive multiple of a nonnegative smooth bump centered at $R+1$ plus its reflection, with outer radius $1/2$. For this same pair, every continuous weight on $\mathbb R$ that is strictly positive on $(R+1/2,R+3/2)$ gives a strictly positive integral of the kernel difference over positive lags.
:::

If $\rho$ has finite support, the removed part also has finite absolute moments of every order. The weight $e^{-Bt}$ detects a difference for every $B>0$. With the common subtraction and the curvature formula above, the curvature of $\mu_+$ is strictly smaller than that of $\mu_-$. Identifying the actual arithmetic kernel uses the complete prime formula.

Reweighting within the actual zero support has its own hypotheses and proof. [Finite observations on the actual zero support](appendix-a-native-rh-actual-zero-support.md)
