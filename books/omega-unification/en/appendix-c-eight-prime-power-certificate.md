# C.14 Calibrating the First Two Positive Ordinates with Eight Prime Powers {#sec-ou-appc-eight-prime-power-certificate}

[@ex-ou-first-two-ordinates-prime-certificate] calibrates the first two positive ordinates with three windows of half-bandwidth $68/25$; its prime sum uses nine prime powers, the largest being $13$. Its last row also shows that lowering the half-bandwidth of the second localization window to $2.56$ while keeping the polynomial makes the localization sum negative. This section changes the polynomials and carries out the same certification at half-bandwidth $64/25<\log13$, where the prime sum contains only $2,3,4,5,7,8,9,11$. The notation $S(H)$, $D$, $\widehat H$, the two open boxes $(L_j,U_j)$ and the Guinand–Weil formula are those of that example, and so is the dependence on [@thm-ou-ch03-imported-rh].

## C.14.1 Windows, Support and the Counting Floor {#ou-eight-prime-power-windows}

`ARGUED` Let $r_{j,1},\dots,r_{j,26}$ ($j=1,2$) be the $52$ exact decimal rationals listed in the verification program, and define

$$
\begin{aligned}
H_j(u)&=P_j(u^2)\operatorname{sinc}(8u/375)^{120},\qquad j=1,2,\\
P_j(y)&=(y-L_j^2)(U_j^2-y)\prod_{k=1}^{26}(y-r_{j,k})^2,\\
H_C(u)&=\sum_{j=-23}^{23}\operatorname{sinc}(8(u-j)/25)^8 .
\end{aligned}
$$

The degree of $P_j$ in $y$ is $54$. On the positive half-line $H_j$ is nonpositive outside its open box and vanishes at the box endpoints, because every other factor is a square or an even power. This does not depend on the values of the $r_{j,k}$. All three windows are even entire functions, real on the real axis, and decay at least like $|u|^{-8}$ in every fixed horizontal strip, so they satisfy the test-function conditions of Lemma 5 cited in that example. [Design roots and the complete verification program](../assets/first-two-ordinates-eight-prime-power-certificate.py)

The Fourier transform of $\operatorname{sinc}(cu)^M$ is supported in $[-Mc,Mc]$. Both families have $Mc=64/25$, since $120\cdot8/375=8\cdot8/25=64/25$. Multiplying by a polynomial differentiates the transform, and a translation multiplies it by a trigonometric polynomial; neither enlarges the support. Hence all three $\widehat H$ are supported in $[-64/25,64/25]$. Because $\log11<64/25<\log13$, the prime sum contains only $n=2,3,4,5,7,8,9,11$.

The counting window is nonnegative on the whole real axis, and its floor is obtained as in that example. If $0\le u\le21.1$, take the integer nearest to $u$ and the two integers on each side; the five displacements have absolute value at most $2.5$. Put $c=8/25$. From $\operatorname{sinc}(x)\ge1-x^2/6$, $\log(1-r)\ge-r/(1-r)$ and $8c^2/(6-(2.5c)^2)<0.153$ we get $\operatorname{sinc}(cx)^8\ge e^{-0.153x^2}$ for $|x|\le2.5$. Pairing the displacements and using $\cosh\ge1$ gives

$$
H_C(u)\ge m=e^{-0.153/4}\bigl(1+2e^{-0.153}+2e^{-4(0.153)}\bigr),\qquad 3m>10.97446505 .
$$

## C.14.2 The Interval Certificate {#ou-eight-prime-power-interval-certificate}

`CERT` The verification program evaluates the finite sums in $1000$-bit Arb/Acb ball arithmetic. The integral uses the trapezoid rule with step $h=1/80$ and half weight at the origin, truncated on the positive half-line at $R=2048$ (localization) and $R=80$ (counting). The error is controlled as in that example: on $|\operatorname{Im}z|\le1/4$ the bounds $|D(z)|\le12+|\operatorname{Re}z|$ and $|\operatorname{sinc}(cz)|\le e^{c/4}\min(1,1/(c|\operatorname{Re}z|))$ estimate the integrals along the strip edges, Poisson summation after the contour shift contributes the factor $1/(e^{40\pi}-1)$, and the discarded grid points are controlled by the integral of a decreasing power function. Each factor of the localization polynomial is estimated separately on the strip edges by $|z^2-a|\le(\operatorname{Re}z)^2+1/16+|a|$.

| Test sum | Enclosure |
| --- | --- |
| $S(H_1)$ | $[8.72834,8.72836]\times10^{173}$ |
| $S(H_2)$ | $[4.20929,4.20940]\times10^{170}$ |
| $S(H_C)$ | $[9.96995992,9.96996093]$ |

Both localization sums are positive, and the counting sum is below $3m$. So with all three half-bandwidths equal to $64/25<\log13$, the interval $(0,21.1]$ still contains exactly two zeros counted with analytic multiplicity, one in each open box. The certificate uses no numerical value of any zero: the design roots only serve to suppress the contribution outside the boxes, and the proof treats them as polynomial coefficients. Running the linked program with Python and python-flint 0.9.0 reproduces the enclosures. [Verification program](../assets/first-two-ordinates-eight-prime-power-certificate.py) · [python-flint 0.9.0](https://pypi.org/project/python-flint/0.9.0/)

The localization sums are of order $10^{173}$ with error radius about $10^{166}$; the counting sum stays about $1.0$ below $3m$. How far the half-bandwidth can be lowered is not settled; see [@prob-ou-first-two-ordinates-smaller-band].
