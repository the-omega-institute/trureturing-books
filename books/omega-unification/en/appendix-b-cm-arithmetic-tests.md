# CM Prime Errors, Explicit Formulas, and Weil Positivity

[The Hecke frontier](appendix-b-hecke-frontier.md#sec-ou-appb-cubic-hecke) induces a nontrivial order-three class character of $K=\mathbb Q(\sqrt{-23})$ to the two-dimensional standard representation $\rho$ of $S_3$. Here we retain its power traces $b_\rho(p,m)$ on inertia invariants and express the same zero-control obstruction through prime errors, a smoothed explicit formula, and a Weil quadratic form. This continues [the compact proof's arithmetic interface](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge). All new analysis is manual (`ARGUED`); it does not extend the established Dirichlet GRH to these irreducible CM factors.

Put $\mathcal X_5=\{1,\nu,\chi_5,\bar\nu\}$, with $\nu(2)=i$. Twists always use primitive characters; in particular, $1$ has conductor $1$. The auxiliary set is $\mathcal R_X=\{X<r\le2X:r\text{ prime},\ r\equiv7\pmod{40}\}$. Write $\eta_r=\chi_{-r}$, $\rho_r=\rho\otimes\eta_r$, and $\Delta_r(x)=\sum_{p^m\le x,\ p^m\equiv1\ (\mathrm{mod}\ 5)}(b_\rho(p,m)-b_{\rho_r}(p,m))\log p$. The preceding finite-height zero selection has not controlled $\Delta_r$ for the same parameter at all scales.

## Quadratic Averages Retain the Fixed Arithmetic Term {#sec-ou-appb-cm-quadratic-averages}

The following is a manual derivation (`ARGUED`). For $x,X\ge2$ and $r\in\mathcal R_X$, group all unramified odd powers by their underlying prime, putting

$$
\begin{aligned}
c_p(x)&=(\log p)\sum_{\substack{m\ge1\text{ odd}\\p^m\le x}}b_\rho(p,m)
                    \qquad(p\equiv1\pmod5),\\
U(x)&=\sum_{\substack{p\le x\\p\equiv1\ (\mathrm{mod}\ 5)}}c_p(x),\\
T_r(x)&=\sum_{\substack{p\le x\\p\equiv1\ (\mathrm{mod}\ 5)}}c_p(x)\eta_r(p),\\
C_r(x)&=(\log r)\sum_{\substack{j\ge1\\r^{4j}\le x}}b_\rho(r,4j),\\
\Delta_r(x)&=U(x)-T_r(x)+C_r(x).
\end{aligned}
$$

The last line is exact. For $p\nmid5\cdot23r$, the quadratic mask vanishes on even powers. An odd $m$ is invertible on the unit group modulo $5$, so $p^m\equiv1$ requires exactly $p\equiv1$, and $\eta_r(p)^m=\eta_r(p)$. All powers of $5$ are excluded. At $23$, the selected exponents are $4j$; the unramified quadratic twist equals $1$ on these powers, so the two inertia-invariant lines contribute equally. At $r$, the twisted representation has no inertia invariants, while $r\equiv2\pmod5$, leaving exactly $C_r$ from the original representation. The unramified even-power cancellation cannot be applied here. Since $|b_\rho|\le2$,

$$
|C_r(x)|\le\tfrac12\log x,\qquad
C_r(x)=0\quad\text{if }x<X^4.
$$

Set $c_p(x)=0$ at all other primes. The coefficients are independent of $r$ and supported on odd primes. Using $|c_p(x)|\le2\log x$ and the Chebyshev bounds $\pi(x)\ll x/\log x$ and $\sum_{p^m\le x}\log p\ll x$ gives

$$
\sum_p|c_p(x)|^2\ll x\log x,\qquad
\sum_p|c_p(x)|\ll x.
$$

Thus Heath–Brown's [real-character large sieve, Theorem 1, p. 237](https://doi.org/10.4064/aa-72-3-235-275) gives directly, for every fixed $\varepsilon>0$,

$$
\begin{aligned}
\sum_{r\in\mathcal R_X}|\Delta_r(x)-U(x)-C_r(x)|^2
 &=\sum_{r\in\mathcal R_X}|T_r(x)|^2\\
 &\ll_\varepsilon(X+x)(Xx)^\varepsilon x\log x.
\end{aligned}
$$

There is no restriction $x<X^2$ here: the sieved indices are already squarefree primes, so no character value must be extracted from the square part of a general integer. The outer sum can still be enlarged to all odd squarefree integers up to $2X$. This is a second moment about $U+C_r$, rather than about zero.

The mean also retains $U$. Only this next step uses [the external Dirichlet GRH cited in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md). For each supported $p$, quadratic reciprocity gives $\eta_r(p)=(-1)^{(p-1)/2}(r/p)$. Character orthogonality modulo $40$ expresses its prime sum through Dirichlet characters of conductor dividing $40p$. All are nonprincipal because $p\nmid40$. Under Dirichlet GRH, the standard truncated explicit formula gives $\sum_{n\le t}\Lambda(n)\chi(n)\ll\sqrt t\log^2(40pt)$. Removing higher prime powers and partially summing against $1/\log r$ on $X<r\le2X$ gives a prime sum $\ll\sqrt X\log^2(40pX)/\log X$. Divide by $\#\mathcal R_X\sim X/(16\log X)$ and use the absolute coefficient sum above to obtain, uniformly for sufficiently large $X$,

$$
\begin{aligned}
\frac1{\#\mathcal R_X}\sum_{r\in\mathcal R_X}\eta_r(p)
 &\ll X^{-1/2}\log^2(40pX),\\
\frac1{\#\mathcal R_X}\sum_{r\in\mathcal R_X}\Delta_r(x)
 &=U(x)+\frac1{\#\mathcal R_X}\sum_{r\in\mathcal R_X}C_r(x)
   +O\!\left(\frac{x}{\sqrt X}\log^2(40xX)\right).
\end{aligned}
$$

To test the intersection with zero avoidance, fix $A\ge1$ and $\nu>0$, and set $X=x^A$. Then $C_r(x)=0$. The second moment and Markov's inequality give

$$
\frac{\#\{r\in\mathcal R_X:|T_r(x)|>x^{1/2+\nu}\}}
     {\#\mathcal R_X}
\ll_{A,\varepsilon}
x^{(A+1)\varepsilon-2\nu}(\log x)^2=o(1)
\quad\left(0<\varepsilon<\frac{2\nu}{A+1}\right).
$$

The proportion of parameters with bad zeros at fixed $\sigma>1/2,T$ also tends to zero. Hence every sufficiently large scale has an $r$ with no bad zero and with $\Delta_r(x)=U(x)+O(x^{1/2+\nu})$. This controls the discrepancy only at that scale, and the selected $r$ may depend on $x$. The sieve's arbitrarily small power loss also cannot simply be replaced by a fixed logarithmic loss.

The remaining $U$ is precisely the arithmetic part of the new zero problem. Write the full untwisted progression sum as

$$
\begin{aligned}
\Psi_{\rho,5}(x)&=\sum_{\substack{p^m\le x,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
                         b_\rho(p,m)\log p,\\
\Psi_{\rho,5}(x)-U(x)
 &=\sum_{\substack{p^m\le x,\ m\ge2\text{ even}\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
                         b_\rho(p,m)\log p
 =O(\sqrt{x}\log x).
\end{aligned}
$$

The final absolute bound follows by counting powers for each $p\le\sqrt x$ and retains the powers of $23$. If one first proves $U(x)=O(\sqrt{x}\log^2x)$ for all sufficiently large $x$, partial summation already makes $\mathcal P_{\rho,5}(s)$ holomorphic on $\operatorname{Re}s>1/2$. Its earlier residue is $-\frac14\sum_\lambda m_\lambda(s_0)$, with every multiplicity having the same sign. Thus this input itself excludes right-half-strip zeros of all four untwisted factors, including $L(s,\rho)$. Quadratic averaging has not established this input. To contradict a pole of the difference, one still needs an error bound as $x\to\infty$ for the same selected $r$; selecting anew at each scale and external Dirichlet GRH do not supply it. [@thm-ou-appb-twist-polar-bridge] supplies selection for the Dirichlet family, while this dihedral extension still lacks the arithmetic control. A smoothed explicit formula makes this remaining arithmetic input precise.

## A Smoothed Explicit Formula for the Fixed Arithmetic Term {#sec-ou-appb-cm-smoothed-formula}
The obstruction above can be read directly from zeros. The following remains a manual derivation (`ARGUED`). Fix a real-valued $w\in C_c^\infty((1,2))$, let $x\ge2$, and define

$$
\begin{aligned}
W(s)&=\int_0^\infty w(u)u^{s-1}\,du,\\
\Psi_w(x)&=\sum_{\substack{p,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 b_\rho(p,m)\log p\,w(p^m/x),\\
E_{5,w}(x)&=\frac{\log5}{2}\sum_{j\ge1}w(5^{2j}/x),\\
E_{23,w}(x)&=\log23\sum_{j\ge1}w(23^{4j}/x).
\end{aligned}
$$

$W$ is entire and decays faster than any power of the imaginary part in each bounded vertical strip. The removed local term $E_{5,w}$ corresponds to $C_5/4$: only trivial $\lambda$ retains a factor at $5$, with trace $2$ on even powers. In contrast, $E_{23,w}$ is already included in $\Psi_w$ and must not be subtracted again; averaging the four primitive factors at $23$ retains precisely $4\mid m$. Since the weight is supported in $(1,2)$, each local sum has at most one term and is $O_w(1)$. Inserting the same weight $w(p^m/x)$ into $U$ changes $\Psi_w$ only by the even-power contribution already bounded by $O_w(\sqrt{x}\log x)$.

Use the fixed functions $L_\lambda=L(s,\rho\otimes\lambda)$ and their negative logarithmic derivatives $D_\lambda=-L'_\lambda/L_\lambda$ from [the preceding section](appendix-b-hecke-frontier.md). Their completion retains the full Gamma factor: $\Lambda_\lambda(s)=Q_\lambda^{s/2}\Gamma_{\mathbb C}(s)L_\lambda(s)$, where $Q_\lambda=23\cdot5^{2\mathbf1_{\lambda\ne1}}$. For these nontrivial primitive finite-order Hecke functions, classical continuation, the functional equation, and nonvanishing on $\operatorname{Re}s=1$ make $\Lambda_\lambda$ entire and nonzero at $0$. Thus each $L_\lambda$ has exactly a simple zero at $0$; the next pole of $\Gamma_{\mathbb C}$ is at $-1$. Mellin inversion and absolute convergence give

$$
\Psi_w(x)+E_{5,w}(x)
 =\frac1{8\pi i}\sum_{\lambda\in\mathcal X_5}
   \int_{(2)}D_\lambda(s)W(s)x^s\,ds.
$$

Here $\int_{(a)}$ runs upward from $a-i\infty$. Let $\mathcal Z_\lambda$ be the distinct zeros of $L_\lambda$ in the open critical strip, retaining multiplicity $m_\lambda(\varrho)$. Shift only the four $D_\lambda$ integrals, keeping $E_{5,w}$ explicit, to obtain

$$
\begin{aligned}
\Psi_w(x)&=-\frac14\sum_{\lambda\in\mathcal X_5}
 \sum_{\varrho\in\mathcal Z_\lambda}
 m_\lambda(\varrho)W(\varrho)x^\varrho
 -W(0)-E_{5,w}(x)+R_w(x),\\
R_w(x)&=\frac1{8\pi i}\sum_{\lambda\in\mathcal X_5}
 \int_{(-1/2)}D_\lambda(s)W(s)x^s\,ds
 =O_w(x^{-1/2}).
\end{aligned}
$$

Each zero has residue $-m_\lambda$; the four simple zeros at $0$ contribute $-W(0)$, and there is no pole main term from $s=1$. On the left line, the functional equation, Stirling's estimate, and the absolutely convergent logarithmic derivative at $\operatorname{Re}(1-s)=3/2$ give $D_\lambda(-1/2+it)\ll\log(2+|t|)$, proving the remainder bound. The classical zero count $O(H\log(H+2))$ and decay of $W$ give an absolutely convergent zero sum. The local bound of $O(\log(H+2))$ zeros in a unit height window allows truncation heights at distance $\gg1/\log(H+2)$ from all four zero sets; logarithmic derivatives there grow at most as a fixed power of the logarithm, so the horizontal integrals tend to zero. This also explains why shifting the contour of $\mathcal P_{\rho,5}$ directly after deleting local factors would require extra bookkeeping: $C_5$ has poles on the imaginary axis.

The missing arithmetic input now has a precise test-function target: **for each fixed** $w\in C_c^\infty((1,2))$, prove independently that

$$
|\Psi_w(x)|\ll_w\sqrt{x}\log^2(2x)\qquad(x\ge2).
$$

If this bound holds, the Mellin transform in the scale variable gives

$$
\int_0^\infty\Psi_w(x)x^{-s-1}\,dx
 =W(s)\mathcal P_{\rho,5}(s)\qquad(\operatorname{Re}s>1),
$$

and its left side is holomorphic on $\operatorname{Re}s>1/2$; the sum vanishes at small scales. For any hypothetical right-half-strip zero $s_0$, a sufficiently narrow nonnegative smooth bump inside $(1,2)$ makes $W(s_0)\ne0$. The same-sign multiplicity residue found above then survives the weight, contradicting holomorphy. Controlling just one weight that might satisfy $W(s_0)=0$, or only one selected scale with a weight changing with $x$, does not complete this step. Quadratic averaging and external Dirichlet GRH have not supplied the required arithmetic bound for fixed weights at all scales; this is the zero-control input still needed for the four irreducible CM factors. Replacing the test weight by a convolution square expresses the same obstruction as the following quadratic positivity target.

## Weil Quadratic Tests for the Four Fixed Twists {#sec-ou-appb-cm-weil-tests}

A Weil test turns critical-line localization into nonnegativity for every test function; the explicit formula itself does not prove that nonnegativity. The following is a manual derivation for this example (`ARGUED`); see Lagarias, [*Li coefficients for automorphic L-functions*, Section 3](https://arxiv.org/abs/math/0404394), for the general spectral pairing. Take any complex-valued $f\in C_c^\infty(\mathbb R)$, without assuming evenness, and put

$$
\begin{aligned}
\widetilde f(u)&=\overline{f(-u)},\qquad C=f*\widetilde f,\\
F(s)&=\int_{\mathbb R}f(u)e^{(s-1/2)u}\,du,\\
H(s)&=\int_{\mathbb R}C(u)e^{(s-1/2)u}\,du
     =F(s)\overline{F(1-\bar s)},\\
C(0)&=\|f\|_2^2,\qquad C(-u)=\overline{C(u)},\\
\widehat f(t)&=F(1/2+it),\qquad H(1/2+it)=|\widehat f(t)|^2.
\end{aligned}
$$

Convolution uses $du$; the Fourier transform has positive exponent, so Plancherel has factor $1/(2\pi)$. Retain the primitive completion $\Lambda_\lambda(s)=Q_\lambda^{s/2}\Gamma_{\mathbb C}(s)L_\lambda(s)$ and write $\psi_\Gamma=\Gamma'/\Gamma$, distinguishing it from the class character $\psi$. Each twist still has one even and one odd archimedean component, so its Gamma factor is unchanged. Define

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\frac14\sum_{\lambda\in\mathcal X_5}
 \sum_{\varrho\in\mathcal Z_\lambda}
 m_\lambda(\varrho)F(\varrho)\overline{F(1-\bar\varrho)},\\
\mathcal A(f)&=\left(\log23+\frac32\log5-2\log(2\pi)\right)\|f\|_2^2
 +\frac1\pi\int_{\mathbb R}|\widehat f(t)|^2
             \operatorname{Re}\psi_\Gamma(1/2+it)\,dt,\\
\mathcal P_5(C)&=\sum_{\substack{p,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 \frac{b_\rho(p,m)\log p}{p^{m/2}}
 \bigl(C(m\log p)+C(-m\log p)\bigr),\\
\mathcal E_5(C)&=\frac{\log5}{2}\sum_{j\ge1}5^{-j}
 \bigl(C(2j\log5)+C(-2j\log5)\bigr).
\end{aligned}
$$

The zero sum converges absolutely: $F$ decays rapidly in vertical directions throughout the closed critical strip, and the zero count is $O(T\log(T+2))$. Compact support makes both prime-power sums finite. The full identity is

$$
\mathcal W_{\rho,5}(f)=\mathcal A(f)-\mathcal P_5(C)-\mathcal E_5(C).
$$

The proof makes each normalization explicit. The completions satisfy $\Lambda_\lambda(s)=\varepsilon_\lambda\Lambda_{\bar\lambda}(1-s)$, with $|\varepsilon_\lambda|=1$. Shift $\Lambda'_\lambda H/\Lambda_\lambda$ from $\operatorname{Re}s=c>1$ to $1-c$, and return the left line to the right using the functional equation. This gives

$$
\mathcal W_{\rho,5}(f)=\frac1{8\pi i}\sum_{\lambda\in\mathcal X_5}
 \int_{(c)}\left(
 \frac{\Lambda'_\lambda(s)}{\Lambda_\lambda(s)}H(s)
 +\frac{\Lambda'_{\bar\lambda}(s)}{\Lambda_{\bar\lambda}(s)}H(1-s)
 \right)\,ds.
$$

Choose truncation heights avoiding all zeros as above; rapid decay removes the horizontal edges. Expand $\Lambda'/\Lambda=\tfrac12\log Q_\lambda-\log(2\pi)+\psi_\Gamma+L'_\lambda/L_\lambda$ and integrate termwise. The conductor average is $\frac14\sum_\lambda\log Q_\lambda=\log23+\frac32\log5$. Move the Gamma integrals to the central line and substitute $t\mapsto-t$ in the second term, giving the real part and $1/\pi$ in $\mathcal A$. Bilateral Laplace inversion in the Euler terms gives $p^{-m/2}C(\pm m\log p)$. The dual character $\bar\lambda$ must remain; averaging over all four characters gives the same real projection coefficient on both sides.

At $p\ne5$, character orthogonality gives $\mathbf1_{p^m\equiv1\ (\mathrm{mod}\ 5)}b_\rho(p,m)$. At $5$, only the trivial primitive twist has a local factor, and $b_\rho(5,m)=1+(-1)^m$, so the average coefficient is $1/2$ on even powers, giving the separate $\mathcal E_5$. At $23$, use the one-dimensional inertia-invariant line, with $b_\rho(23,m)=1$. Its contribution, already included in $\mathcal P_5$, is

$$
\mathcal E_{23}(C)=\log23\sum_{j\ge1}23^{-2j}
 \bigl(C(4j\log23)+C(-4j\log23)\bigr).
$$

Do not subtract $\mathcal E_{23}$ again. The completions are entire, so there is no pole main term. The trivial zeros of $L_\lambda$ at $0,-1,\ldots$ cancel the Gamma poles; the term $-W(0)$ in the preceding uncompleted formula is not added here. Root numbers are constant and have zero logarithmic derivative.

### Direct Positivity in a Short Interval {#sec-ou-appb-cm-short-support}

Positivity for arbitrary support remains open, but the complete quadratic form can be controlled directly in a concrete short interval. The following is a manual derivation (`ARGUED`), using neither RH, Dirichlet GRH, nor the desired CM zero localization. If $f\in C_c^\infty(\mathbb R)$ has support contained in an interval of length $0<L\le4\log2$, then

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\mathcal A(f)
 \ge\delta_0\|f\|_2^2,\\
\delta_0&=\log\!\left(\frac{9\cdot23\cdot5^{3/2}}{64\pi^2}\right)-2\gamma
 >\frac18.
\end{aligned}
$$

Here $\gamma$ is Euler's constant; $\delta_0$ is approximately $0.144101477$, and the rigorous bound does not depend on this decimal.

First check the arithmetic terms. The autocorrelation $C=f*\widetilde f$ vanishes for $|u|\ge L$, including the endpoints, since supports separated by their interval length can intersect only in a null set. Thus $\mathcal P_5$ can retain only prime powers $p^m<16$ with $p^m\equiv1\pmod5$; the only such prime power is $11$. But $(-23/11)=(-1/11)=-1$, so $11$ is inert in the quadratic resolvent, its $S_3$ Frobenius is a transposition, and the standard trace $b_\rho(11,1)=0$. The boundary $2^4=16$ also contributes nothing because $C(\pm L)=0$. The correction $\mathcal E_5$ starts at $5^2=25$, and the retained ramified term $\mathcal E_{23}$ starts at $23^4$, so both vanish. This proves that the complete identity on this support is indeed $\mathcal W_{\rho,5}=\mathcal A$, retaining all local factors.

The Gamma lower bound comes from energy outside the interval. Put

$$
\begin{aligned}
K(v)&=\frac{e^{-v/2}}{1-e^{-v}}
     =\frac1{2\sinh(v/2)}\qquad(v>0),\\
a_0&=\log23+\frac32\log5-2\log(2\pi)-2\gamma-4\log2.
\end{aligned}
$$

The classical digamma integral gives

$$
\begin{aligned}
\operatorname{Re}\psi_\Gamma(1/2+it)
 &=-\gamma-2\log2+
   \int_0^\infty K(v)(1-\cos(tv))\,dv,\\
\mathcal A(f)
 &=a_0\|f\|_2^2+
   \frac12\int_{\mathbb R}\int_{\mathbb R}
   K(|u-v|)|f(u)-f(v)|^2\,du\,dv.
\end{aligned}
$$

The second line follows from Plancherel and $\int|f(u+v)-f(u)|^2du=2(C(0)-\operatorname{Re}C(v))$. The kernel's value on the diagonal does not affect the integral. Smoothness makes the squared difference cancel its singularity near the diagonal, and exponential decay at infinity makes the energy finite.

Translating the supporting interval to $I=(0,L)$ leaves the form unchanged. Retain just the two parts of the energy crossing between $I$ and its complement to obtain

$$
\begin{aligned}
\mathcal A(f)&\ge a_0\|f\|_2^2+
 \int_0^L|f(u)|^2\bigl(h(u)+h(L-u)\bigr)\,du,\\
h(d)&=\int_d^\infty K(v)\,dv=\log\coth(d/4),\\
h''(d)&=\frac{\cosh(d/2)}{4\sinh^2(d/2)}>0.
\end{aligned}
$$

Convexity gives $h(u)+h(L-u)\ge2h(L/2)=2\log\coth(L/8)$. For $L\le4\log2$, this is at least $2\log3$, so $\mathcal A(f)\ge(a_0+2\log3)\|f\|_2^2=\delta_0\|f\|_2^2$. The factor $2$ comes from the exterior on both sides of the support. Using only the tail integral where $C(v)=0$ for $v\ge L$ would lose the positive margin needed here.

Finally, finite rational arithmetic certifies the sign of the margin. Write $H_{16}=\sum_{k=1}^{16}1/k$. The standard harmonic-number bound and positive logarithm series give

$$
\begin{aligned}
\gamma&<H_{16}-4\log2-\frac1{34}<\frac{29}{50},\\
\log(29/8)&>2\sum_{j=0}^3
 \frac{(21/37)^{2j+1}}{2j+1}>\frac{257}{200},\\
\frac{9\cdot23\cdot5^{3/2}}{64\pi^2}
 &>\frac{28175}{7744}>\frac{29}{8}.
\end{aligned}
$$

For the first line use $\log2>6931/10000$, obtained from the same four-term series with parameter $1/3$; the last line uses only $\sqrt5>20/9$ and $\pi<22/7$. Hence $\delta_0>257/200-2(29/50)=1/8$. This is a rigorous bound for the entire short-support test class, with no assumption on zero real parts and no restriction to real or even $f$.

The same exterior energy still proves positivity after the first nonzero prime-power term appears. More precisely, the manual argument above extends to every support interval of length $0<L\le\log19$, with

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&\ge\delta_{19}\|f\|_2^2,\\
\delta_{19}&=a_0+2\log\coth\!\left(\frac{\log19}{8}\right)
 >\frac1{100}.
\end{aligned}
$$

The exact margin $\delta_{19}$ is approximately $0.033482833$. The key is to locate the autocorrelation at the prime-power displacement without assuming its sign.

Put $a=\log16$ and $L_*=\log19$. The stronger bound above covers $L\le a$, so consider $a<L\le L_*$. The only prime powers below $19$ congruent to $1$ modulo $5$ are $11$ and $16$; the term at $11$ still vanishes. The cubic $x^3-x-1$ defining this $S_3$ extension has no root modulo $2$, hence is irreducible there, so $\operatorname{Frob}_2$ is a three-cycle. Its standard eigenvalues are $\zeta_3,\zeta_3^{-1}$, giving $b_\rho(2,4)=\zeta_3^4+\zeta_3^{-4}=-1$. The local terms still begin at $25$ and $23^4$, so the complete identity becomes

$$
\mathcal W_{\rho,5}(f)
 =\mathcal A(f)+\frac{\log2}{2}\operatorname{Re}C(a).
$$

Translate the support into $(0,L)$ and write $d=L-a$. The autocorrelation pairs only narrow strips at the two ends:

$$
\begin{aligned}
E&=(0,d)\cup(a,L),\qquad c=\frac{\log2}{4},\\
C(a)&=\int_0^d f(u+a)\overline{f(u)}\,du,\\
|\operatorname{Re}C(a)|
 &\le\frac12\int_0^d\bigl(|f(u+a)|^2+|f(u)|^2\bigr)\,du
 =\frac12\int_E|f(u)|^2\,du.
\end{aligned}
$$

The strips are disjoint because $L_*<2a$. Put $V_L(u)=h(u)+h(L-u)$. Convexity gives $V_L(u)\ge2h(L/2)$ throughout the interval. On $E$, the distance to at least one endpoint is at most $d$. Since

$$
0<d\le\log(19/16)<\frac14,\qquad
h(d)=\log\coth(d/4)>\log(4/d)>\log16,
$$

and $h$ is positive and decreasing, the strips satisfy

$$
V_L(u)-c>\frac{15}{4}\log2
 >2\log3\ge2h(L/2).
$$

The middle strict inequality is equivalent to $2^{15}>3^8$; the last uses $L>a$. Thus subtracting the worst autocorrelation loss preserves the central lower bound of the exterior potential:

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)
 &\ge a_0\|f\|_2^2+
   \int_0^L\bigl(V_L(u)-c\mathbf1_E(u)\bigr)|f(u)|^2\,du\\
 &\ge\bigl(a_0+2h(L/2)\bigr)\|f\|_2^2
 \ge\delta_{19}\|f\|_2^2.
\end{aligned}
$$

Rational arithmetic also certifies the sign of the margin. Since $19\cdot11^4=278179<279841=23^4$, we have $19^{1/4}<23/11$ and therefore $\coth((\log19)/8)>17/6$. Combine the proved bound $\delta_0>1/8$ with $\log(1+t)<t-t^2/2+t^3/3$ for $t>0$ to obtain

$$
\begin{aligned}
\delta_{19}
 &=\delta_0+2\log\!\left(\frac{\coth((\log19)/8)}3\right)\\
 &>\frac18-2\log(18/17)\\
 &>\frac18-2\left(\frac1{17}-\frac1{2\cdot17^2}
                           +\frac1{3\cdot17^3}\right)
 =\frac{1259}{117912}>\frac1{100}.
\end{aligned}
$$

This extension controls the complete first arithmetic shift, while still covering only a restricted support class. It does not establish positivity for arbitrary support.

### The Arithmetic Input Still Needed for Arbitrary Support

Beyond this short interval, the missing input remains an independent arithmetic inequality

$$
\mathcal P_5(f*\widetilde f)+\mathcal E_5(f*\widetilde f)
 \le\mathcal A(f)\qquad\bigl(f\in C_c^\infty(\mathbb R)\bigr).
$$

If all four factors have their zeros on the central line, the spectral pairing is $\tfrac14\sum m_\lambda(\varrho)|F(\varrho)|^2\ge0$. The converse classical Weil separation criterion requires the whole test class; applied to the product of the four completions, zero multiplicities add without cancellation. Checking finitely many tests, controlling only the short-support class above, or assuming the desired zero localization to prove positivity does not supply this input for arbitrary support. An off-line reflected pair $\varrho,1-\bar\varrho$ contributes $2m\operatorname{Re}(F(\varrho)\overline{F(1-\bar\varrho)})$, rather than a squared modulus. The class character's order-three arithmetic remains in the $S_3$ power traces inside $\mathcal P_5$; external Dirichlet GRH has not bounded this whole quadratic form. Nor has [the theta-lift norm identity](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) identified it with a nonnegative norm. Even positivity leaves multiplicities as positive weights: simplicity of zeros and an independent human-proof route still require their own arguments.
