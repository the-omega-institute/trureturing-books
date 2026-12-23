# C.14 Calibrating the First Two Positive Ordinates with Eight Prime Powers {#sec-ou-appc-eight-prime-power-certificate}

[@ex-ou-first-two-ordinates-prime-certificate] calibrates the first two positive ordinates with three windows of half-bandwidth $68/25$; its prime sum uses nine prime powers, the largest being $13$. Its last row also shows that lowering the half-bandwidth of the second localization window to $2.56$ while keeping the polynomial makes the localization sum negative. This section changes the polynomials and carries out the same certification at half-bandwidth $64/25<\log13$, where the prime sum contains only $2,3,4,5,7,8,9,11$. [C.14.3](#ou-five-prime-power-certificate) then replaces the kernel by a product of several widths and lowers the half-bandwidth to $41/20<\log8$, where only five prime powers remain. [C.14.4](#ou-four-prime-power-certificate) builds the localization windows from a sampling series instead and lowers the half-bandwidth to $15/8<\log7$, where only $2,3,4,5$ remain. [C.14.5](#ou-first-two-ordinates-band-lower-bound) proves that neither localization window can have half-bandwidth below $\log5$: a window whose Fourier support stays inside $(-\log5,\log5)$, with only $2,3,4$ in its prime sum, cannot certify either box; the same proof goes beyond $\log5$ and shows that the second localization window needs half-bandwidth above $3731/2000$ and the first above $8831/5000$; conversely, localization windows built from a polynomial on the Fourier side reach half-bandwidth $747/400$ for the second box and $17683/10000$ for the first. [C.14.6](#ou-first-two-ordinates-box-width-ladder) widens the boxes: for boxes of half-width $10^{-4}$ the prime sum needs only $2,3,4$, for half-width $10^{-2}$ only $2,3$, and for boxes of length about $1$ only $2$; with an empty prime sum a different set of windows still proves that each of $(0,18]$ and $(18,22.7]$ contains exactly one ordinate. The notation $S(H)$, $D$, $\widehat H$, the two open boxes $(L_j,U_j)$ and the Guinand–Weil formula are those of that example, and so is the dependence on [@thm-ou-ch03-imported-rh].

## C.14.1 Windows, Support and the Counting Floor {#ou-eight-prime-power-windows}

`ARGUED` Let $r_{j,1},\dots,r_{j,26}$ ($j=1,2$) be the $52$ exact decimal rationals listed in the verification program, and define

$$
\begin{aligned}
H_j(u)&=P_j(u^2)\operatorname{sinc}(8u/375)^{120},\qquad j=1,2,\\
P_j(y)&=(y-L_j^2)(U_j^2-y)\prod_{k=1}^{26}(y-r_{j,k})^2,\\
H_C(u)&=\sum_{j=-23}^{23}\operatorname{sinc}(8(u-j)/25)^8 .
\end{aligned}
$$

The degree of $P_j$ in $y$ is $54$. On the positive half-line $H_j$ is nonpositive outside its open box and vanishes at the box endpoints, because every other factor is a square or an even power. This does not depend on the values of the $r_{j,k}$. All three windows are even entire functions, real on the real axis, and decay at least like $|u|^{-8}$ in every fixed horizontal strip, so they satisfy the test-function conditions of Lemma 5 cited in that example. [Design roots and the complete verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/first-two-ordinates-eight-prime-power-certificate.py)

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

Both localization sums are positive, and the counting sum is below $3m$. So with all three half-bandwidths equal to $64/25<\log13$, the interval $(0,21.1]$ still contains exactly two zeros counted with analytic multiplicity, one in each open box. The certificate uses no numerical value of any zero: the design roots only serve to suppress the contribution outside the boxes, and the proof treats them as polynomial coefficients. Running the linked program with Python and python-flint 0.9.0 reproduces the enclosures. [Verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/first-two-ordinates-eight-prime-power-certificate.py) · [python-flint 0.9.0](https://pypi.org/project/python-flint/0.9.0/)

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

Every $M_i$ is even, so the sign conditions are those of C.14.1: on the positive half-line $H_j$ is non-positive outside the open box and vanishes at its endpoints. The Fourier transform of the product is the convolution of the transforms of the factors, the supports add up, and the result lies in $[-\sum_ic_iM_i,\sum_ic_iM_i]$; for the counting window $6\cdot41/120=41/20$. Hence all three $\widehat H$ are supported in $[-41/20,41/20]$, and since $\log7<41/20<\log8$ the prime sum contains only $n=2,3,4,5,7$. The degree of $P_j$ in $y$ is $456$ and the exponents of the kernel add up to $916$, so $H_j$ decays like $|u|^{-4}$ in every fixed horizontal strip, and $H_C$ like $|u|^{-6}$. Lemma 5 only requires a decay exponent greater than $1$, so the three windows are still admissible test functions. [Design roots, kernel widths and the complete verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-five-prime-power-certificate.py)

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

Both localization sums are positive, and the counting sum is below $3m$. So the same certification holds with all three half-bandwidths equal to $41/20<\log8$. At run time the program checks that the prime powers entering the prime sum are exactly $2,3,4,5,7$. A second design in the same program shows that the single-width family of C.14.1 can itself go below $\log11$: with $\operatorname{sinc}(239u/40000)^{400}$ and $92$ double design roots the half-bandwidth is $239/100$, the prime sum contains $2,3,4,5,7,8,9$, and the three test sums satisfy $S(H_1)\in[1.92917,1.92919]\times10^{797}$, $S(H_2)\in[3.63267,3.63468]\times10^{793}$ and $S(H_C)\in[10.68112759,10.68112761]$, with counting threshold $3m>11.41380674$. [Verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-five-prime-power-certificate.py)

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

The series in square brackets equals $\sin(su)\,T(su)$ with $T(x)=\sum_{|k|\le J_j}(-1)^ka_{j,|k|}/(x-k\pi)$. It decays like $|u|^{-1}$ in every fixed horizontal strip, so $H_j$ decays like $|u|^{-4}$ and $H_C$ like $|u|^{-6}$, and the three windows are admissible test functions for Lemma 5. [Coefficients and the complete verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-four-prime-power-certificate.py)

The four weights of the counting window are positive and its exponent is even, so it is non-negative on the whole real axis. Its floor on $[0,21.1]$ is taken directly from ball arithmetic this time: the interval is cut into $21100$ equal pieces and a lower bound is taken on each, which gives $H_C(u)\ge m$ with $m>1.00156425$ and $3m>3.00469276$.

`CERT` The verification program uses $256$-bit Arb/Acb ball arithmetic. The trapezoid sums have step $h=1/64$ and are truncated on the positive half-line at $R=4000$ (first localization window and counting window) and $R=8000$ (second localization window). The error control is that of C.14.3: the prime terms are absorbed into the trapezoid sum and carry no aliasing error, the gamma term is shifted to $|\operatorname{Im}z|=1/4$, and the aliasing factor is $1/(e^{32\pi}-1)$. The envelope beyond $R$ comes from $T$: for $|x|\ge X_0>J_j\pi$ each term is expanded as a geometric series in $k\pi/x$, which gives $|xT(x)|\le C_T$ with $C_T$ computed from the first $30$ even moments of the coefficients and a remainder. Hence $|H_j(u)|\le C_T^2s^{-2}c^{-6}u^{-4}$ on the real axis, with one more bounded factor on the strip edges.

| Test sum | Enclosure |
| --- | --- |
| $S(H_1)$ | $[9.96606,9.96627]\times10^{-18}$ |
| $S(H_2)$ | $[1.20265,1.21728]\times10^{-20}$ |
| $S(H_C)$ | $[2.06018603,2.06018604]$ |

Both localization sums are positive, and the counting sum is below $3m$. So the same certification holds with all three half-bandwidths equal to $15/8<\log7$. At run time the program checks that the prime powers entering the prime sum are exactly $2,3,4,5$. The coefficients are normalized to largest absolute value $1$; since $(u^2-L_j^2)(U_j^2-u^2)$ is at most $1.6\times10^{-14}$ on the box, the localization sums are correspondingly small. The certificate still uses no numerical value of any zero. [Verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-four-prime-power-certificate.py)

`NUM` As a cross-check that is independent of the certificate, the same program can also sum the three windows directly over the first $20000$ positive ordinates supplied by Arb. The partial sums are about $9.96615\times10^{-18}$, $1.20952\times10^{-20}$ and $2.060186035$, all inside the enclosures above. On the second box the term of $\gamma_2$ is about $3.850\times10^{-20}$ and the other ordinates contribute about $-2.641\times10^{-20}$ in total, a ratio of about $1.46$ in absolute value.

## C.14.5 Upper and Lower Bounds for the Half-Bandwidth {#ou-first-two-ordinates-band-lower-bound}

`ARGUED / CERT` The half-bandwidth cannot be arbitrarily small. Let $B<\log5$, let $j$ be $1$ or $2$, and let $H$ be an even window satisfying all conditions of the $j$-th localization window: it meets the test-function hypotheses of Lemma 5, is real-valued on the real axis, has Fourier support in $[-B,B]$, is non-positive on the positive half-line outside the open box $(L_j,U_j)$, and vanishes at its endpoints. Then $S(H)\le0$. Hence both localization windows need half-bandwidth at least $\log5$: a window whose Fourier support stays inside $(-\log5,\log5)$, so that its prime sum contains only $2,3,4$, cannot certify either of the two ordinates. The conclusion depends on the width of the box, since [C.14.6](#ou-first-two-ordinates-box-width-ladder) widens the boxes to half-width $10^{-4}$ and then $8/5<\log5$ suffices. The proof uses only the prime side of Lemma 5 and no position of any zero.

The argument is the same for both boxes. Write $(L,U)=(L_j,U_j)$, $q(u)=(u^2-L^2)(U^2-u^2)$, $w=U-L$ and $p=-q(i/2)$. Then $K=H/q$ is an even entire function of exponential type at most $B$ that is non-negative outside $\pm(L,U)$. Put $c=\max\bigl(0,-\min_{[L,U]}K\bigr)$. Take a real even entire function $\psi_0$ of exponential type $4/5$ that is at least $1$ on the box and decays like $|u|^{-6}$ on the real axis; the replay program gives it by $14$ rational coefficients, one set for each box. Then $\widetilde K=K+c\,\psi_0^2$ is non-negative on the whole real axis and has exponential type at most $\max(B,8/5)<\log5$. By Akhiezer's factorization theorem (literature result, not formalized in this book), $\widetilde K=|F|^2$ with $F$ a square-integrable entire function of half that type. Split $F$ into two parts $G$ and $J$ that are real on the real axis, and each of these into its even and odd part. This gives $\widetilde K=G_e^2+G_o^2+J_e^2+J_o^2$: the cross terms form an odd function while $\widetilde K$ is even, so they vanish. On the real axis the decay of the four parts is controlled by $\widetilde K$, and by the Phragmén–Lindelöf principle (literature result, not formalized in this book) they decay in the same way in horizontal strips. Hence every $qG_\bullet^2$ is again a test function for Lemma 5, with Fourier support inside $(-\log5,\log5)$.

Let $F$ be real on the real axis, even or odd, with $qF^2$ such a test function. Lemma 5 gives

$$
\mathcal Q(F):=-S(qF^2)=p\,F(i/2)^2+\frac1{4\pi}\int_{\mathbb R}W(r)F(r)^2\,dr,\qquad W=-qV,
$$

where $V(r)=D(r)-2\sum_{n=2,3,4}\Lambda(n)n^{-1/2}\cos(r\log n)$ and $D(r)=\operatorname{Re}\dfrac{\Gamma'}{\Gamma}\bigl(\tfrac14+\tfrac{ir}2\bigr)-\log\pi$ is the gamma term of the formula. Only these three prime powers appear, precisely because the support lies inside $(-\log5,\log5)$. Since $H=q\widetilde K-c\,q\psi_0^2$, linearity gives

$$
S(H)=-\mathcal Q_\Sigma+c\,\mathcal Q(\psi_0),\qquad
\mathcal Q_\Sigma=\mathcal Q(G_e)+\mathcal Q(G_o)+\mathcal Q(J_e)+\mathcal Q(J_o).
$$

The key point is that $\mathcal Q$ is non-negative on such functions and controls point values in the box: there are constants $\mu_0,\mu_1$ with $\mathcal Q_\Sigma\ge0$ and, inside the box, $G^2+J^2\le\mu_0\mathcal Q_\Sigma$ and $G'^2+J'^2\le\mu_1\mathcal Q_\Sigma$. The reason is that $V$ is positive for $|r|\ge256$, where $W(r)/4\pi$ is at least a positive multiple of $r^4$. Replacing that range by its lower bound leaves a quadratic form that is bounded on the Paley–Wiener space and does not couple the even and odd sectors. In the orthonormal basis given by spherical Bessel functions the program takes the first $185$ basis functions of each sector, proves in ball arithmetic that the section matrix is positive definite, controls the remainder by explicit tail bounds, and computes $\mu_0,\mu_1$ from these. It follows that $|\widetilde K'|\le2\sqrt{\mu_0\mu_1}\,\mathcal Q_\Sigma$ inside the box. If $c>0$, then $K$ takes the value $-c$ at some point of the box whose distance to the nearer endpoint is at most $w/2$, while $K\ge0$ at the endpoints. With $\Phi_1=\sup_{[L,U]}|(\psi_0^2)'|$ the mean value theorem gives $c\le\tfrac w2\bigl(2\sqrt{\mu_0\mu_1}\,\mathcal Q_\Sigma+c\,\Phi_1\bigr)$. When $\tfrac w2\Phi_1<1$, solving for $c$ and substituting gives

$$
S(H)\le-\mathcal Q_\Sigma\left[1-\frac{w\sqrt{\mu_0\mu_1}\,\max(\mathcal Q(\psi_0),0)}{1-\tfrac w2\Phi_1}\right].
$$

So $S(H)\le0$ as soon as

$$
w\sqrt{\mu_0\mu_1}\,\max(\mathcal Q(\psi_0),0)<1-\tfrac w2\Phi_1.
$$

All numerical inputs come from exact rationals and ball-arithmetic constants. For the second box the program obtains $\mu_0<6.52\times10^{6}$, $\mu_1<2.31\times10^{6}$, $\Phi_1<4.77\times10^{6}$ and $\mathcal Q(\psi_0)<9.03\times10^{-4}$, so the left side of the inequality is below $2.10\times10^{-5}$ and the right side above $0.9856$. For the first box it obtains $\mu_0<1.07\times10^{10}$, $\mu_1<2.59\times10^{9}$, $\Phi_1<2.06\times10^{5}$ and $\mathcal Q(\psi_0)<2.92\times10^{-6}$, with the left side below $9.17\times10^{-5}$ and the right side above $0.9993$. On the second box, when the box is widened to $(21.01,21.03)$ or the term $p\,F(i/2)^2$ is dropped, the program rejects the input at the step that proves the section matrix positive definite, which shows that the certificate does depend on the width of the box and on this term. [Full proof](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-log5-obstruction.md) · [Replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-log5-obstruction-certificate.py)

The argument uses $B<\log5$ where the prime sum contains only $2,3,4$. As written above, the exponential type of $\psi_0$ also stays strictly below $\tfrac12\log5$, so the type of $\widetilde K$ does not reach $\log5$ and the boundary term at $n=5$ need not be discussed; the next paragraph shows that this term is zero in any case. A second route avoids the prime side and uses the spacing of the zero ordinates together with Bernstein's inequality; it reaches the same conclusion only for the second box and only for $B\le1121/1000$. [Proof by the zero-spacing route](https://github.com/the-omega-institute/trureturing-experiments/blob/6353fa00efb2e4e9ee60f5d7141c8c44ba0048f7/experiments/ch39-omega-research/replay/first-two-ordinates-band-lower-bound.md) · [Replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/6353fa00efb2e4e9ee60f5d7141c8c44ba0048f7/experiments/ch39-omega-research/replay/first-two-ordinates-band-lower-bound-certificate.py)

`ARGUED / CERT` The same proof goes beyond $\log5$. Let $B_0$ be $3731/2000$ for the second box and $8831/5000$ for the first. Both numbers lie between $\log5$ and $\log7$, and $\Lambda(6)=0$, so the prime sum gains only the term $n=5$. Replace the sum in $V$ by the sum over $n=2,3,4,5$ and take the exponential type $\tau_0$ of $\psi_0$ with $2\tau_0\le B_0$ ($9/10$ for the second box, $17/20$ for the first); the other steps are unchanged. Since $\widehat{qF^2}$ is continuous, it vanishes at the end points of its support, so no term appears when the support reaches some $\log n$ exactly, and the hypothesis can be stated as $B\le B_0$ with the end point included. The conclusion: for the second box no localization window has half-bandwidth at most $3731/2000=1.8655$, and for the first box none has half-bandwidth at most $8831/5000=1.7662$. In the inequality decided by the program, the left sides are below $0.675$ and $0.485$, and both right sides exceed $0.9999998$. With $B_0=\log5$ the same program reproduces the statement above and adds the end point $B=\log5$. The theorems on entire functions quoted in the proof (the Paley–Wiener theorem, the Akhiezer factorization, the Phragmén–Lindelöf principle on a half-plane, the bound for Chebyshev coefficients on a Bernstein ellipse) are literature results, not formalized in this book. [Full proof](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-band-obstruction.md) · [Runs with the new parameters](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-band-obstruction-supplement.md) · [Replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-band-obstruction-certificate.py)

`CERT` The other side can be tightened as well. Take $\tau=B/2$, $q(u)=(u^2-L_j^2)(U_j^2-u^2)$ and

$$
H(u)=q(u)\,G(\tau u)^2,\qquad G(v)=\int_{-1}^{1}g(x)e^{ivx}\,dx ,
$$

where $g$ is a real even polynomial of degree $602$, divisible by $(1-x^2)^2$, with the rational coefficients listed by the verification program. The double zeros of $g$ at $\pm1$ make $G$ decay like $\lvert v\rvert^{-3}$ in every horizontal strip, so $H$ is an even entire function that satisfies the conditions of the Guinand–Weil formula. $\widehat H$ is the convolution of two polynomial pieces and is supported in $[-B,B]$. On the positive half-line $H$ is non-positive outside the open box and vanishes at its end points. Every term of the formula therefore becomes a finite sum of exact rational coefficients times a sequence of integral moments, with no truncation. The second box takes $B=747/400=1.8675$ and the first $B=17683/10000=1.7683$; both lie between $\log5$ and $\log7$, so the prime sum contains only $2,3,4,5$. In $3000$-bit ball arithmetic the program obtains $S(H)\in[1.5242209277,1.5242209278]\times10^{-24}$ and $S(H)\in[8.8147188146,8.8147188147]\times10^{-21}$. Both are positive, so each open box contains at least one ordinate. Together with the counting window of group A in C.14.6, of half-bandwidth $8/5$, which allows at most two ordinates with multiplicity in $(0,21.1]$, each box contains exactly one, and all three windows have half-bandwidth at most $747/400$. Dropping the term $n=5$, or moving a box to a place without an ordinate, makes the program reject. The certificate uses no numerical value of any zero. [Full proof](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-fourier-locator.md) · [Coefficients and the complete verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-fourier-locator-certificate.py)

`NUM` For a window of the form $H=qF^2$, with $F$ a real entire function of exponential type $B/2$ and $F^2$ even, the inequality $S(H)>0$ is equivalent to

$$
\lambda(F)=\frac{q(\gamma_2)F(\gamma_2)^2}{\sum_{k\ne2}|q(\gamma_k)|F(\gamma_k)^2}>1 ,
$$

with the sum over the other positive ordinates; for the first box replace $\gamma_2$ by $\gamma_1$. In the $K$-dimensional space spanned by polynomials $g$ of the kind above, the maximum of $\lambda$ can be computed directly from the design matrix on the prime side, which uses only the numerical value of $\gamma_j$.

| Box | $B$ | $K=150$ | $K=200$ | $K=300$ |
| --- | --- | --- | --- | --- |
| second | $1.8674$ |  |  | $0.99248$ |
| second | $1.8675$ | $0.99527$ | $0.99838$ | $1.00003$ |
| second | $1.868$ | $1.03365$ | $1.03687$ |  |
| first | $1.768$ |  | $0.97608$ |  |
| first | $1.7682$ |  |  | $0.99306$ |
| first | $1.7683$ |  |  | $1.00067$ |

How to read the table: each row is one box and one half-bandwidth, and the last three columns give the maximum of $\lambda$ with $K$ basis functions; a value above $1$ means that the space contains a localization window with $S(H)>0$. As $K$ grows from $150$ to $300$, the increments in the row of the second box at $B=1.8675$ shrink ($0.99966$ at $K=250$). By these values the threshold within this family is about $1.86750$ for the second localization window and about $1.76829$ for the first, both less than $10^{-4}$ below the half-bandwidths of the two certificates above. For odd $F$ the maximum with $K=100$ at these two half-bandwidths is below $0.02$, and for the sampling-series family at $8/5<\log5$ the ratio is seven orders of magnitude below $1$. These numbers are not a proof: the finite-dimensional space gives only a lower estimate of the supremum, the integral moments carry no error bound, and the ordinates enter as numerical approximations. [Design program](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-fourier-locator-design.py) · [Program for the sampling-series family](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/first-two-ordinates-extremal-ratio.py)

No rigorous statement is known between $3731/2000$ and $747/400$ for the second box, nor between $8831/5000$ and $17683/10000$ for the first; see [@prob-ou-first-two-ordinates-smaller-band].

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

In every set both localization sums are positive, the counting sum is below $3m$, and both boxes lie inside the counting interval, so each set proves that $(0,21.1]$ contains exactly two ordinates with multiplicity, one in each box. With only the term $n=2$ left in the formula, the first two ordinates are each confined to an interval of length at most $1.1$; adding $n=3$ confines them to $\pm10^{-2}$, and adding $n=4$ to $\pm10^{-4}$. At run time the program checks that the prime powers entering the prime sum are exactly those in the table. The certificates use no numerical value of any zero. [Coefficients and full verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-box-width-ladder-certificate.py)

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
