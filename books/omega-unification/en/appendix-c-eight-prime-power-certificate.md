# C.14 Calibrating the First Two Positive Ordinates with Eight Prime Powers {#sec-ou-appc-eight-prime-power-certificate}

[@ex-ou-first-two-ordinates-prime-certificate] calibrates the first two positive ordinates with three windows of half-bandwidth $68/25$; its prime sum uses nine prime powers, the largest being $13$. Its last row also shows that lowering the half-bandwidth of the second localization window to $2.56$ while keeping the polynomial makes the localization sum negative. This section changes the polynomials and carries out the same certification at half-bandwidth $64/25<\log13$, where the prime sum contains only $2,3,4,5,7,8,9,11$. [C.14.3](#ou-five-prime-power-certificate) then replaces the kernel by a product of several widths and lowers the half-bandwidth to $41/20<\log8$, where only five prime powers remain. [C.14.4](#ou-four-prime-power-certificate) builds the localization windows from a sampling series instead and lowers the half-bandwidth to $15/8<\log7$, where only $2,3,4,5$ remain. [C.14.5](#ou-first-two-ordinates-band-lower-bound) proves that for these two boxes no such certification is possible when the half-bandwidth is at most $1121/1000$, so the support of their second localization window must reach beyond $\log3$. [C.14.6](#ou-first-two-ordinates-box-width-ladder) widens the boxes: for boxes of half-width $10^{-4}$ the prime sum needs only $2,3,4$, for half-width $10^{-2}$ only $2,3$, and for boxes of length about $1$ only $2$; with an empty prime sum a different set of windows still proves that each of $(0,18]$ and $(18,22.7]$ contains exactly one ordinate. The notation $S(H)$, $D$, $\widehat H$, the two open boxes $(L_j,U_j)$ and the Guinand–Weil formula are those of that example, and so is the dependence on [@thm-ou-ch03-imported-rh].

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

The localization sums are of order $10^{173}$ with error radius about $10^{166}$; the counting sum stays about $1.0$ below $3m$.

## C.14.3 Five Prime Powers: Half-Bandwidth $41/20$ {#ou-five-prime-power-certificate}

The localization windows of C.14.1 use a sinc power of a single width, so all high-order zeros of the window sit at the integer multiples of $\pi/c$. Replacing the kernel by a product of sinc powers of several widths spreads these zeros out, and the half-bandwidth can be lowered to $41/20<\log8$.

`ARGUED` Take the seven exact rationals $c_1,\dots,c_7$ listed in the verification program and the even exponents $(M_1,\dots,M_7)=(600,160,80,40,20,10,6)$; they satisfy $\sum_ic_iM_i=41/20$. Take also the exact decimal rationals $r_{j,1},\dots,r_{j,227}$ ($j=1,2$) listed there, and define

$$
\begin{aligned}
H_j(u)&=P_j(u^2)\prod_{i=1}^{7}\operatorname{sinc}(c_iu)^{M_i},\qquad j=1,2,\\
P_j(y)&=(y-L_j^2)(U_j^2-y)\prod_{k=1}^{227}(y-r_{j,k})^2,\\
H_C(u)&=\sum_{j=-23}^{23}\operatorname{sinc}(41(u-j)/120)^6 .
\end{aligned}
$$

Every $M_i$ is even, so the sign conditions are those of C.14.1: on the positive half-line $H_j$ is non-positive outside the open box and vanishes at its endpoints. The Fourier transform of the product is the convolution of the transforms of the factors, the supports add up, and the result lies in $[-\sum_ic_iM_i,\sum_ic_iM_i]$; for the counting window $6\cdot41/120=41/20$. Hence all three $\widehat H$ are supported in $[-41/20,41/20]$, and since $\log7<41/20<\log8$ the prime sum contains only $n=2,3,4,5,7$. The degree of $P_j$ in $y$ is $456$ and the exponents of the kernel add up to $916$, so $H_j$ decays like $|u|^{-4}$ in every fixed horizontal strip, and $H_C$ like $|u|^{-6}$. Lemma 5 only requires a decay exponent greater than $1$, so the three windows are still admissible test functions. [Design roots, kernel widths and the complete verification program](../assets/first-two-ordinates-five-prime-power-certificate.py)

The counting floor follows the derivation of C.14.1 with the exponent $8$ replaced by $6$. Let $c=41/120$. Since $6c^2/(6-(2.5c)^2)<0.133$, we have $\operatorname{sinc}(cx)^6\ge e^{-0.133x^2}$ for $|x|\le2.5$, and therefore

$$
H_C(u)\ge m=e^{-0.133/4}\bigl(1+2e^{-0.133}+2e^{-4(0.133)}\bigr),\qquad 3m>11.39220555 .
$$

`CERT` The verification program uses $1200$-bit Arb/Acb ball arithmetic. The localization windows use the trapezoid sum with step $h=1/56$, truncated on the positive half-line at $R=24000$; the counting window uses $h=1/80$ and $R=200$. The error control differs from C.14.2 in two places. The prime terms are absorbed into the same trapezoid sum: the Fourier support of $H(u)\cos(u\log n)$ lies in $[-(41/20+\log n),41/20+\log n]$, which is inside $(-2\pi/h,2\pi/h)$, so by Poisson summation the untruncated trapezoid sum equals the integral and there is no aliasing error. The gamma term is still shifted to $|\operatorname{Im}z|=1/4$, and the aliasing factor of the localization windows is $1/(e^{28\pi}-1)$. The integrals along the strip edges are bounded directly in ball arithmetic on each unit interval of $[0,R]$; beyond $R$, both the edge integrals and the discarded grid points are first bounded on finitely many intervals and then by the integral of a decreasing power, with $D$ estimated by $|D(z)|\le12+|\operatorname{Re}z|$.

| Test sum | Enclosure |
| --- | --- |
| $S(H_1)$ | $[3.00772,3.00781]\times10^{2837}$ |
| $S(H_2)$ | $[1.28426,1.38092]\times10^{2834}$ |
| $S(H_C)$ | $[10.71838726,10.71839053]$ |

Both localization sums are positive, and the counting sum is below $3m$. So the same certification holds with all three half-bandwidths equal to $41/20<\log8$. At run time the program checks that the prime powers entering the prime sum are exactly $2,3,4,5,7$. A second design in the same program shows that the single-width family of C.14.1 can itself go below $\log11$: with $\operatorname{sinc}(239u/40000)^{400}$ and $92$ double design roots the half-bandwidth is $239/100$, the prime sum contains $2,3,4,5,7,8,9$, and the three test sums satisfy $S(H_1)\in[1.92917,1.92919]\times10^{797}$, $S(H_2)\in[3.63267,3.63468]\times10^{793}$ and $S(H_C)\in[10.68112759,10.68112761]$, with counting threshold $3m>11.41380674$. [Verification program](../assets/first-two-ordinates-five-prime-power-certificate.py)

The margin on the second box is already small: the error radius of $S(H_2)$ is about $4\%$ of its center.

## C.14.4 Four Prime Powers: Half-Bandwidth $15/8$ {#ou-four-prime-power-certificate}

The localization windows of C.14.3 put the adjustable quantities into the roots of a polynomial and leave only the decay to the kernel. Here the roles are exchanged: the kernel is a single narrow cubed sinc, the adjustable quantities are the coefficients of a finite sampling series, and the half-bandwidth comes down to $15/8<\log7$.

`ARGUED` Take $s=233/250$, $c=11/6000$, $J_1=60$, $J_2=200$, the exact decimal rationals $a_{j,k}$ ($j=1,2$, $0\le k\le J_j$) listed in the verification program, four positive rationals $w_1,\dots,w_4$ listed there, and the centers $(t_1,\dots,t_4)=(5/2,7,25/2,37/2)$. Define

$$
\begin{aligned}
F_j(u)&=\operatorname{sinc}(cu)^3\Bigl[a_{j,0}\operatorname{sinc}(su)+\sum_{k=1}^{J_j}a_{j,k}\bigl(\operatorname{sinc}(su-k\pi)+\operatorname{sinc}(su+k\pi)\bigr)\Bigr],\\
H_j(u)&=(u^2-L_j^2)(U_j^2-u^2)\,F_j(u)^2,\qquad j=1,2,\\
H_C(u)&=\sum_{i=1}^{4}w_i\bigl[\operatorname{sinc}(5(u-t_i)/16)^6+\operatorname{sinc}(5(u+t_i)/16)^6\bigr].
\end{aligned}
$$

$F_j$ is an even entire function that is real on the real axis, so on the positive half-line $H_j$ is non-positive outside the open box and vanishes at its endpoints. This does not depend on the values of the coefficients. Each $\operatorname{sinc}(su\mp k\pi)$ is a translate of $\operatorname{sinc}(su)$ and keeps its Fourier support in $[-s,s]$; after multiplication by $\operatorname{sinc}(cu)^3$ the support lies in $[-(s+3c),s+3c]=[-15/16,15/16]$. Squaring doubles the support and multiplication by a polynomial does not enlarge it, so $\widehat H_j$ is supported in $[-15/8,15/8]$; for the counting window $6\cdot5/16=15/8$. Since $\log5<15/8<\log7$, the prime sum contains only $n=2,3,4,5$.

The series in square brackets equals $\sin(su)\,T(su)$ with $T(x)=\sum_{|k|\le J_j}(-1)^ka_{j,|k|}/(x-k\pi)$. It decays like $|u|^{-1}$ in every fixed horizontal strip, so $H_j$ decays like $|u|^{-4}$ and $H_C$ like $|u|^{-6}$, and the three windows are admissible test functions for Lemma 5. [Coefficients and the complete verification program](../assets/first-two-ordinates-four-prime-power-certificate.py)

The four weights of the counting window are positive and its exponent is even, so it is non-negative on the whole real axis. Its floor on $[0,21.1]$ is taken directly from ball arithmetic this time: the interval is cut into $21100$ equal pieces and a lower bound is taken on each, which gives $H_C(u)\ge m$ with $m>1.00156425$ and $3m>3.00469276$.

`CERT` The verification program uses $256$-bit Arb/Acb ball arithmetic. The trapezoid sums have step $h=1/64$ and are truncated on the positive half-line at $R=4000$ (first localization window and counting window) and $R=8000$ (second localization window). The error control is that of C.14.3: the prime terms are absorbed into the trapezoid sum and carry no aliasing error, the gamma term is shifted to $|\operatorname{Im}z|=1/4$, and the aliasing factor is $1/(e^{32\pi}-1)$. The envelope beyond $R$ comes from $T$: for $|x|\ge X_0>J_j\pi$ each term is expanded as a geometric series in $k\pi/x$, which gives $|xT(x)|\le C_T$ with $C_T$ computed from the first $30$ even moments of the coefficients and a remainder. Hence $|H_j(u)|\le C_T^2s^{-2}c^{-6}u^{-4}$ on the real axis, with one more bounded factor on the strip edges.

| Test sum | Enclosure |
| --- | --- |
| $S(H_1)$ | $[9.96606,9.96627]\times10^{-18}$ |
| $S(H_2)$ | $[1.20265,1.21728]\times10^{-20}$ |
| $S(H_C)$ | $[2.06018603,2.06018604]$ |

Both localization sums are positive, and the counting sum is below $3m$. So the same certification holds with all three half-bandwidths equal to $15/8<\log7$. At run time the program checks that the prime powers entering the prime sum are exactly $2,3,4,5$. The coefficients are normalized to largest absolute value $1$; since $(u^2-L_j^2)(U_j^2-u^2)$ is at most $1.6\times10^{-14}$ on the box, the localization sums are correspondingly small. The certificate still uses no numerical value of any zero. [Verification program](../assets/first-two-ordinates-four-prime-power-certificate.py)

`NUM` As a cross-check that is independent of the certificate, the same program can also sum the three windows directly over the first $20000$ positive ordinates supplied by Arb. The partial sums are about $9.96615\times10^{-18}$, $1.20952\times10^{-20}$ and $2.060186035$, all inside the enclosures above. On the second box the term of $\gamma_2$ is about $3.850\times10^{-20}$ and the other ordinates contribute about $-2.641\times10^{-20}$ in total, a ratio of about $1.46$ in absolute value.

## C.14.5 A Lower Bound for the Half-Bandwidth {#ou-first-two-ordinates-band-lower-bound}

`ARGUED / CERT` The half-bandwidth cannot be arbitrarily small. Let $B\le1121/1000$ and let $H$ be an even window satisfying all conditions of the second localization window: it meets the test-function hypotheses of Lemma 5, is real-valued on the real axis, has Fourier support in $[-B,B]$, is non-positive on the positive half-line outside the open box $(L_2,U_2)$, and vanishes at its endpoints. Then $S(H)\le0$, so this half-bandwidth cannot certify the second ordinate on this box. Since $1121/1000>\log3$, the Fourier support of a second localization window for this box must reach beyond $\log3$: neither of the prime terms with $n=2$ and $n=3$ can be removed by the support condition.

Write $q(u)=(u^2-L_2^2)(U_2^2-u^2)$ and $w=U_2-L_2$. Then $K=H/q$ is an even entire function of exponential type at most $B$ that is non-negative outside the two boxes $\pm(L_2,U_2)$. Once $\pm\gamma_2$ are removed, the zero ordinates leave one gap between $-\gamma_1$ and $\gamma_1$ and one between $\gamma_1$ and $\gamma_3$. To fill them, take $a_1=6517/2000$, $a_2=43483/5000$, $b=12233/625$, $\varepsilon=7/2500$ and

$$
\Theta(u)=u^2(u^2-a_1^2)^2(u^2-a_2^2)^2(u^2-b^2)^2\operatorname{sinc}(\varepsilon u)^{10} .
$$

$\Theta$ is non-negative on the real axis, of exponential type $10\varepsilon$, zero at $0,\pm a_1,\pm a_2,\pm b$, and at most $\varepsilon^{-10}u^4$ for $|u|\ge b$. Put $K_\Theta=K\Theta$ and $B_\Theta=B+10\varepsilon$. By the decay hypothesis of Lemma 5, $K_\Theta$ is bounded and integrable on the real axis; its exponential type is at most $B_\Theta$, and it is non-negative outside the two boxes. Put $\eta=\sup_{\mathbb R}|K_\Theta|$. By Bernstein's inequality $|K_\Theta'|\le B_\Theta\eta$, and $K_\Theta$ is non-negative at the box endpoints while every point of a box is within $w/2$ of the nearer endpoint, so $K_\Theta\ge-\tfrac{w}{2}B_\Theta\eta$ inside the boxes. Let $m_2$ be the midpoint of the box, $c_0=1.000001$, and $\varphi(u)=c_0[\operatorname{sinc}(B_\Theta(u-m_2)/4)^4+\operatorname{sinc}(B_\Theta(u+m_2)/4)^4]$. It is non-negative, of exponential type $B_\Theta$, and at least $1$ on the two boxes, so $\widetilde K=K_\Theta+\tfrac{w}{2}B_\Theta\eta\varphi$ is non-negative on the whole real axis. By Akhiezer's factorization theorem (literature result, not formalized in this book), $\widetilde K=|F|^2$ with $F$ a square-integrable entire function of exponential type at most $B_\Theta/2$.

Let $\Lambda$ consist of all zero ordinates other than $\pm\gamma_2$ together with $0,\pm a_1,\pm a_2,\pm b$, let $\delta$ be an upper bound for the gaps between neighbouring points, and let $w_\lambda\le\delta$ be the lengths of the Voronoi cells. Wirtinger's inequality on the two halves of each cell, followed by $\|F'\|_2\le(B_\Theta/2)\|F\|_2$, gives $(1-\delta B_\Theta/2\pi)^2\|F\|_2^2\le\sum_{\lambda\in\Lambda}w_\lambda|F(\lambda)|^2$. Moreover $|F(x)|^2\le(B_\Theta/2\pi)\|F\|_2^2$. Write $A'=(B_\Theta/2\pi)(1-\delta B_\Theta/2\pi)^{-2}$ and $\Phi=\sum_{\lambda\in\Lambda}w_\lambda\varphi(\lambda)$. Since $K_\Theta\ge-\tfrac{w}{2}B_\Theta\eta$ and $\tfrac{w}{2}B_\Theta<1$, we have $\eta=\sup K_\Theta\le\sup\widetilde K\le A'\sum_{\lambda\in\Lambda}w_\lambda\widetilde K(\lambda)$. At the seven added points $K_\Theta=0$, and all other points lie outside the boxes, where $K_\Theta\ge0$. With $w_\lambda\le\delta$ and evenness this gives

$$
\eta\,\bigl(1-A'\tfrac{w}{2}B_\Theta\Phi\bigr)\le2A'\delta\sum_{k\ne2}K(\gamma_k)\Theta(\gamma_k).
$$

On the other hand $\gamma_2$ lies in the box and every other positive ordinate lies outside it, where $q<0$ and $K\ge0$. Let $q_{\max}$ be the maximum of $q$ on the box, $\Theta_{\min}$ the minimum of $\Theta$ on the box, and $\rho$ an upper bound for $\Theta/|q|$ at the other positive ordinates. Then $K(\gamma_2)\le\eta/\Theta_{\min}$, and $|q(\gamma_k)|K(\gamma_k)\ge K(\gamma_k)\Theta(\gamma_k)/\rho$ for $k\ne2$, so $S(H)\le q_{\max}\eta/\Theta_{\min}-\rho^{-1}\sum_{k\ne2}K(\gamma_k)\Theta(\gamma_k)$. Hence $S(H)\le0$ as soon as

$$
q_{\max}\cdot2A'\delta\rho\le\Theta_{\min}\,\bigl(1-A'\tfrac{w}{2}B_\Theta\Phi\bigr).
$$

The numerical inputs are as follows. By the certificate of C.14.2 the interval $(0,21.1]$ contains only $\gamma_1,\gamma_2$, so every other positive ordinate lies in the union of the first box and $[21.1,\infty)$, and $\rho$ is taken as an upper bound for $\Theta/|q|$ on this union: ball arithmetic on pieces of width $1/20$ over $[21.1,4000]$, and beyond $4000$ the bounds $\Theta\le u^{14}(\varepsilon u)^{-10}$ and $|q|\ge u^4(1-U_2^2/u^2)^2$, give $\rho<3.3802\times10^{25}$. Further $\Theta_{\min}>3.7957\times10^{16}$ and $q_{\max}<1.6\times10^{-14}$. The four lowest gaps of $\Lambda$ on the positive half-line are at most $3.2585$, $5.4381$, $5.43813$ and $5.43808$. Hardy's $Z$ function has $228060$ sign changes, decided in ball arithmetic, at the grid points of step $1/4$ in $[21.1,160000]$, and the last lies above height $159990$. Each sign change gives a short interval containing a zero ordinate; the gap between neighbouring ordinates is at most the right end of the later interval minus the left end of the earlier one, and where this difference exceeds $\delta$ the intervals are refined by bisection. After refinement the gap from $b$ to $\gamma_3$ is below $5.43806$ and all gaps higher up are below $5.43293$. Beyond that the gaps are controlled by the zero-counting bound $|N(T)-F(T)|<0.137\log T+0.443\log\log T+1.588$ ($F(T)=\tfrac{T}{2\pi}\log\tfrac{T}{2\pi}-\tfrac{T}{2\pi}+\tfrac78$; Rosser 1941, literature result, not formalized in this book; used here only for $T\ge159990$): every interval of length $27191/5000$ whose left endpoint is at least $159990$ contains a zero ordinate. So one may take $\delta=27191/5000$. The points of a cell $C_\lambda$ lie within $\delta/2$ of $\lambda$, so $w_\lambda\varphi(\lambda)\le\int_{C_\lambda}\varphi^\ast$ with $\varphi^\ast(x)=\sup_{|y-x|\le\delta/2}\varphi(y)$. Now $\varphi$ is at most the sum of the two unimodal functions $c_0\min\{1,(4/(B_\Theta|u\mp m_2|))^4\}$, and taking this supremum raises the integral of each of them by $c_0\delta$, so $\Phi\le2c_0(\delta+32/(3B_\Theta))<29.45$. At $B=1121/1000$ one has $\delta B_\Theta/2\pi<0.99448$ and $A'<5998$, the left side of the inequality is below $3.5082\times10^{16}$ and the right side is above $3.7934\times10^{16}$. [Verification program](../assets/first-two-ordinates-band-lower-bound-certificate.py)

The argument needs $\delta B_\Theta<2\pi$. Two things limit $\delta$. The low gaps can be filled by giving $\Theta$ more zeros, but each added pair raises the degree of $\Theta$ by four and with it $\rho/\Theta_{\min}$, while the inequality has only a margin of size $q_{\max}^{-1}$. With a single point added between $\gamma_1$ and $\gamma_3$, as here, $\delta$ is at least $(\gamma_3-\gamma_1)/2>5.438$, so $B_\Theta$ stays below $1.156$. The high gaps are controlled by the zero-counting bound, which at height $10^5$ does not yet yield this $\delta$.

`NUM` A gap remains between this bound and the $15/8$ of C.14.4, and floating-point computation suggests that the true threshold lies close to $15/8$. For a window of the form $H=qF^2$, with $F$ a real entire function of exponential type $B/2$ and $F^2$ even, the inequality $S(H)>0$ is equivalent to

$$
\lambda(F)=\frac{q(\gamma_2)F(\gamma_2)^2}{\sum_{k\ne2}|q(\gamma_k)|F(\gamma_k)^2}>1 ,
$$

the sum running over the other positive ordinates. In the finite-dimensional space $F(u)=\operatorname{sinc}(cu)^3\sum_{|k|\le400}a_k\operatorname{sinc}(su-k\pi)$ ($c=1/8000$, $s+3c=B/2$, $a_{-k}=a_k$), with the denominator cut at the first $25000$ ordinates, the maximum of $\lambda$ is as follows; with $a_{-k}=-a_k$ instead, the maximum is smaller by more than an order of magnitude in every row.

| Box | $B$ | Maximum of $\lambda$ |
| --- | --- | --- |
| second | $8/5$ | $4.45\times10^{-8}$ |
| second | $1867/1000$ | $0.941$ |
| second | $467/250$ | $1.015$ |
| first | $353/200$ | $0.761$ |
| first | $177/100$ | $1.114$ |

How to read the table: each row is one box and one half-bandwidth; a value above $1$ in the third column means that the space contains a localization window with $S(H)>0$, a value below $1$ means that it does not; for the rows of the first box, $\gamma_2$ is replaced by $\gamma_1$ in the displayed ratio. By these values the threshold for the second localization window lies between $1.867$ and $1.868$ and that for the first between $1.765$ and $1.77$, and at $8/5<\log5$ the ratio is seven orders of magnitude below $1$. These numbers are not a proof: the finite-dimensional space gives a lower estimate of the supremum, cutting the denominator gives an upper estimate, and the ordinates enter as numerical approximations. [Verification program](../assets/first-two-ordinates-extremal-ratio.py)

For these two boxes there is no rigorous statement between $1121/1000$ and $15/8$; see [@prob-ou-first-two-ordinates-smaller-band].

## C.14.6 Wider Boxes: Three, Two, One and No Prime Powers {#ou-first-two-ordinates-box-width-ladder}

The preceding subsections certify the same two open boxes, each of half-width $3\times10^{-9}$. How much half-bandwidth is needed depends on how wide the boxes are.

`ARGUED` For an open box $(L,U)$ put $m=(L^2+U^2)/2$ and $d=(U^2-L^2)/2$, so that $(u^2-L^2)(U^2-u^2)=d^2-(u^2-m)^2$. Let $F$ be an entire function of exponential type at most $B/2$ that is real on the real axis, with $F^2$ even, such that $H=(u^2-L^2)(U^2-u^2)F^2$ satisfies the test-function conditions of Lemma 5; these conditions concern only the decay of $F$ and do not involve $L,U$. Summing over the positive ordinates with multiplicity,

$$
S(H)=d^2\sum_{\gamma>0}F(\gamma)^2-\sum_{\gamma>0}(\gamma^2-m)^2F(\gamma)^2 .
$$

Hence $S(H)>0$ is equivalent to

$$
\frac{\sum_{\gamma>0}(\gamma^2-m)^2F(\gamma)^2}{\sum_{\gamma>0}F(\gamma)^2}<d^2 .
$$

The left side depends on the box only through $m$. Let $\mu_B(m)$ be its infimum over this class of $F$. A localization window of this shape exists when $d^2>\mu_B(m)$ and does not exist when $d^2<\mu_B(m)$. The class grows with $B$, so $\mu_B(m)$ is non-increasing in $B$. A larger $d$ therefore needs less half-bandwidth: precision of localization can be traded for bandwidth. The left side is a weighted mean of the numbers $(\gamma^2-m)^2$, so $\mu_B(m)$ is at least the squared distance from $m$ to the nearest $\gamma^2$; this only says that the box must contain an ordinate.

`CERT` The sets of windows A, B and C below keep the shape of C.14.4. The localization windows take $c=11/6000$, $s=B/2-3c$, $J_1=60$ and $J_2=100$; the counting window is a non-negative combination of translates of $\operatorname{sinc}(Bu/M)^M$ with step $1/2$, where $M=6$. All coefficients are exact rationals listed in the verification program. The sign conditions, the Fourier supports and the decay are argued as in C.14.4.

| Set | Half-bandwidth $B$ | Prime sum | First box | Second box | Counting interval |
| --- | --- | --- | --- | --- | --- |
| A | $8/5<\log5$ | $2,3,4$ | $(14.1346,14.1348)$ | $(21.0219,21.0221)$ | $(0,21.1]$ |
| B | $11/8<\log4$ | $2,3$ | $(14.12,14.14)$ | $(21.01,21.03)$ | $(0,21.1]$ |
| C | $549/500<\log3$ | $2$ | $(13.5,14.5)$ | $(20,21.1)$ | $(0,21.1]$ |

The verification program uses $256$-bit Arb/Acb ball arithmetic with the error control of C.14.4. The trapezoid sums have step $1/32$, except for the second localization window of set A, which uses $1/64$; they are truncated on the positive half-line at $R=4000$, and at $R=8000$ for the second localization windows. Here $m$ is a floor of $H_C$ on the counting interval, taken piece by piece on cells of width $1/1000$.

| Set | $S(H_1)$ | $S(H_2)$ | $S(H_C)$ | Lower bound for $3m$ |
| --- | --- | --- | --- | --- |
| A | $[1.62495,1.62535]\times10^{-8}$ | $[9.55927,9.55964]\times10^{-11}$ | $[2.07740252,2.07740253]$ | $3.00431426$ |
| B | $[2.18929,2.18930]\times10^{-4}$ | $[3.18292,3.18315]\times10^{-6}$ | $[2.11266435,2.11266436]$ | $3.00501878$ |
| C | $[1.47651,1.47653]$ | $[1.10154,1.10200]\times10^{-2}$ | $[2.27051039,2.27051040]$ | $3.00507869$ |

In every set both localization sums are positive, the counting sum is below $3m$, and both boxes lie inside the counting interval, so each set proves that $(0,21.1]$ contains exactly two ordinates with multiplicity, one in each box. With only the term $n=2$ left in the formula, the first two ordinates are each confined to an interval of length at most $1.1$; adding $n=3$ confines them to $\pm10^{-2}$, and adding $n=4$ to $\pm10^{-4}$. At run time the program checks that the prime powers entering the prime sum are exactly those in the table. The certificates use no numerical value of any zero. [Coefficients and full verification program](../assets/first-two-ordinates-box-width-ladder-certificate.py)

`ARGUED / CERT` In set D the prime sum is empty: all four windows have half-bandwidth at most $693/1000<\log2$, and the right side of the formula consists of $H(i/2)$ and the gamma term alone. This set uses a single localization window; the second ordinate is trapped by counting. Let $N(X)$ be the number of ordinates in $(0,X]$, counted with multiplicity.

- **Upper count.** If an even window $H$ is non-negative on the real axis and at least $m>0$ on $[0,X]$, then $S(H)\ge m\,N(X)$. Hence $S(H)<(n+1)m$ gives $N(X)\le n$. The window has the shape of the counting window above, with $M=4$.
- **Lower count.** Take $H_L(u)=(X^2-u^2)\,w\,[g(u-t)+g(u+t)]$ with $g(u)=\operatorname{sinc}(c_1u)^4\operatorname{sinc}(c_2u)^2$, $w>0$ and $4c_1+2c_2=B$. Since $g\ge0$, $H_L$ is non-positive on $[X,\infty)$, so $S(H_L)\le N(X)\,M_L$, where $M_L=\max_{[0,X]}H_L\ge H_L(X)=0$. Hence $S(H_L)>M_L$ gives $N(X)\ge2$. $H_L$ is an even entire function, real on the real axis, with Fourier support inside $[-B,B]$; it decays like $|u|^{-4}$ in every fixed horizontal strip and satisfies the test-function conditions of Lemma 5.

| Window | Data | Certified inequality | Conclusion |
| --- | --- | --- | --- |
| Localization window $H_1$ | box $(12,15.5)$, $B=69/100$, $J_1=60$ | $S(H_1)\in[98.7868,98.8592]$ | at least one ordinate in $(12,15.5)$ |
| Upper-count window | $X=18$, $B=693/1000$ | $S(H)\in[1.898612849,1.898613012]$, $2m>2.00361687$ | $N(18)\le1$ |
| Upper-count window | $X=22.7$, $B=693/1000$ | $S(H)\in[2.944524574,2.944524701]$, $3m>3.00532727$ | $N(22.7)\le2$ |
| Lower-count window $H_L$ | $X=22.7$, $t=65/4$, $c_2=1/500$, $B=693/1000$ | $S(H_L)\in[1.028852635,1.028880186]$, $M_L<1.00011173$ | $N(22.7)\ge2$ |

How to read the table: each row is one window, the third column holds the values certified by the program in ball arithmetic, and the fourth column is the conclusion drawn from them. All four trapezoid sums have step $1/32$ and are truncated at $R=4000$; $m$ and $M_L$ are taken piece by piece on cells of width $1/1000$. The four rows together give: $(0,18]$ contains exactly one ordinate with multiplicity, and it lies in $(12,15.5)$; $(18,22.7]$ contains exactly one with multiplicity. So without any prime the first two ordinates can be separated and each confined to an interval, and both are simple; the price is that the intervals have lengths $3.5$ and $4.7$. The lower bound of C.14.5 concerns boxes of half-width $3\times10^{-9}$ and is not in conflict with this. For how narrow the two intervals can be made with an empty prime sum, and for the infimum of the half-bandwidth at given boxes, see [@prob-ou-first-two-ordinates-smaller-band].
