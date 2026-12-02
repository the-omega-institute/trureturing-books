# H.2.2 A Randomized Hopf Readout with Positive Reflection Form

## The exact condition on a signed readout {#ou-native-hopf-randomized-positive-orientation}

`ARGUED` Use the native two-copy direction chain of [the signed Hopf comparison](appendix-h-native-reflection-and-elapsed-time.md#ou-native-hopf-orientation-reflection). The fixed-axis orientation is $S\in\{-1,0,1\}$, and $g=|S|-2/9$. Let a finite readout label $Y$ have emission probabilities $e_y(S)$, with one draw at each epoch and draws independent conditional on the state path. Each emission function has a unique expansion $e_y=\alpha_y+\beta_yS+\gamma_yg$.

The full cylinder algebra of $Y$ has ordinary link reflection positivity exactly when
$$
e_y(0)=\frac{e_y(1)+e_y(-1)}2
$$
for every label $y$. Indeed the conditional mean of $\mathbf1_{\{Y_1=y\}}-\mathbf1_{\{Y_0=y\}}$ at the first state of the positive half is $(P-I)e_y$. The transfer $P$ kills $S$, and the odd-by-odd component $S$ is orthogonal to the even component of $g$. The reflected form is $-11\gamma_y^2/288$. When all $\gamma_y$ vanish, the emission functions lie in $\operatorname{span}(1,S)$. The transfer sends that span into constants, so applying an emission multiplication after each transfer keeps all conditional likelihoods in the same positive subspace.

In particular take a bit $B\in\{-1,1\}$ with $\Pr(B=b\mid S)=(1+b\lambda S)/2$ and $0\le\lambda\le1$. At $\lambda=1$ it records the orientation exactly whenever $S=\pm1$ and uses a fair bit at $S=0$. Two conditionally independent bits from the same state give a different record. Their product has conditional mean $\lambda^2 S^2$, whose successive time difference has reflected form $-11\lambda^4/288$.

The same one-bit record can retain the exact relative dot product $D=v_-\cdot v_+$. Here $SD=0$, $P D=P S=0$, and $P(D^2-1/3)=(D^2-1/3)/4$. Every joint emission $\mathbf1_{\{D=d\}}(1+b\lambda S)/2$ lies in $\operatorname{span}(1,D,D^2,S)$. The transfer sends that space into $\operatorname{span}(1,D^2)$, and $D^2=d^2$ on the support of the emission. All conditional likelihoods therefore stay in the positive span, which has transfer eigenvalues $1,1/4,0$.

The bit can choose the fixed prime-window lag $s(2b)$ with an independent spectral draw at the calibrated finite cutoff $Q\ge4096$. Using the critical-line frequencies and acceptance weights of the prime-two score, its conditional mean is
$$
\frac{R_Q(2)+R_Q(-2)}2
+\lambda S\,\frac{R_Q(2)-R_Q(-2)}2 .
$$
The two nonzero orientation signs have mean gap at least $4c\lambda$ by the positive secant bound for $R_Q$. The spectral draw and reported score are an independent postprocessing of the one-bit observation, so the reflected form remains positive on the resulting record. [Finite-height prime-two score](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)
