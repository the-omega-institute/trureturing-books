# Calibrating a Clock from Splits and Angular Speed

[Additivity of the orthogonal clock](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

## Calibration from finitely many splits {#ou-clock-discrete-splits}

`ARGUED` Fix $L>0$ and an integer $M\ge2$, and put $d=L/M$. Let $F_k$ be the clock readings on the grid $kd$, $0\le k\le M$, with $F_0=0$. If all splits with $i+j\le M$ have error at most $\varepsilon$, the sharp guarantee for the best uniform grid fit is $\varepsilon(1-2/(2M-1))$. The pairwise bound uses $\gcd(i,j)$ in units of $d$. Distinct positive indices have $i+j\le2M-1$, so the largest admissible bound is at $(M-1,M)$. It is attained by $F_0=0$, $F_k=\varepsilon$ for $0<k<M$ and $F_M=3\varepsilon$.

For tests using one unit leg, suppose $|F_{k+1}-F_k-F_1|\le\varepsilon$ for every $1\le k<M$, and write $e_k=F_{k+1}-F_k-F_1$. Then $jF_i-iF_j=(j-i)\sum_{k<i}e_k-i\sum_{i\le k<j}e_k$. Choosing opposite extremal signs on the two blocks attains the bound for each pair, with $F_1=\varepsilon$ giving nondecreasing readings. The resulting worst possible best grid fit has error

$$
\varepsilon\max_{1\le i<M}\frac{(M-i)(2i-1)}{M+i}.
$$

The maximum in the larger index occurs at $j=M$. The remaining index lies on either side of $\sqrt{2M^2+M}-M$, subject to the grid bounds. For $\varepsilon>0$, the error divided by $\varepsilon M$ tends to $6-4\sqrt2$. [Sharp grid fits and interpolation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291363765)

## The constant-speed clock on a finite band {#ou-clock-constant-speed-band}

`ARGUED` At constant angular speed $v>0$, the elapsed time in logarithmic coordinate is $f(x)=\arccos(e^{-x})/v$. Its uniform composition defect on $x+y\le L$ is exactly $\varepsilon_L=2f(L/2)-f(L)$ by strict concavity. For this concave reading the pairwise fitting objective increases with the larger coordinate $y$, so its largest value uses $y=L$. The optimal slope is $K=f'(x_*)$, where $x_*$ uniquely solves $(L+x_*)f'(x_*)=f(x_*)+f(L)$. The residual takes opposite extremal values at $x_*$ and $L$.

Set $s=\sqrt2-1$. As $L\downarrow0$, the optimum satisfies $x_*/L\to s^2$, and its uniform error is

$$
E_L=\frac{\sqrt{2L}}v\left[\frac{s}{2}+\frac{s^2}{12}L+O(L^2)\right].
$$

Substituting $x=tL$ and expanding $\arccos(e^{-x})$ gives the leading objective $(\sqrt t-t)/(1+t)$, whose maximum at $t=s^2$ stays nondegenerate. The first correction there is $s^2/12$. Since $\varepsilon_L\sim s\sqrt{2L}/v$, the ratio $E_L/\varepsilon_L$ tends to one half. [Attaining slope and asymptotic coefficients](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291074910)
