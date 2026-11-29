# CM Weil Localization and Short-Window Obstructions

Short-support coercivity controls local tests. Starting from the [complete CM Weil form and its Gamma energy](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-weil-tests), we derive the exact sliding-window interaction and test whether the local margin can absorb it. The analysis remains a manual derivation (`ARGUED`).

## The Arithmetic Input Still Needed for Arbitrary Support

Why does positivity on short intervals not immediately combine into positivity for arbitrary support? Sliding windows identify the exact interaction term. The following remains a manual derivation (`ARGUED`), without assuming the desired zero localization. Write the complete arithmetic part as

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\mathcal A(f)
 +\sum_{r\in\mathcal D}a_r\operatorname{Re}C(r),\\
a_{m\log p}&=-\frac{2b_\rho(p,m)\log p}{p^{m/2}}
 \quad(p\ne5,\ m\ge1,\ p^m\equiv1\pmod5),\\
a_{2j\log5}&=-\frac{\log5}{5^j}\quad(j\ge1).
\end{aligned}
$$

$\mathcal D$ is the set of positive displacements in these two coefficient formulas. The first includes the inertia-invariant contribution at $23$ exactly once; the second retains the primitive local correction at $5$. If $f$ is supported in an interval of length $R$, only $r<R$ can contribute.

Take a real $g\in C_c^\infty(\mathbb R)$ supported in an interval of length $L$, with $\|g\|_2=1$. Put

$$
\begin{aligned}
f_t(u)&=g(u-t)f(u),\\
\kappa_g(v)&=\int_{\mathbb R}g(u+v)g(u)\,du,\\
\int_{\mathbb R}\|f_t\|_2^2\,dt&=\|f\|_2^2,\qquad
\int_{\mathbb R}C_{f_t}(v)\,dt=\kappa_g(v)C(v).
\end{aligned}
$$

Change of variables and Fubini's theorem give the last two identities. The function $\kappa_g$ is real and even, with $|\kappa_g|\le1$, $\kappa_g(0)=1$, and $\kappa_g(v)=0$ for $|v|\ge L$. The [Gamma-energy representation of the complete form](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support) gives

$$
\begin{aligned}
\Gamma_g(f)&=2\int_0^\infty K(v)
 (1-\kappa_g(v))\operatorname{Re}C(v)\,dv,\\
\mathcal R_g(f)&=\Gamma_g(f)
 -\sum_{r\in\mathcal D}a_r(1-\kappa_g(r))
                   \operatorname{Re}C(r),\\
\mathcal W_{\rho,5}(f)
 &=\int_{\mathbb R}\mathcal W_{\rho,5}(f_t)\,dt
   -\mathcal R_g(f).
\end{aligned}
$$

The sign of the Gamma term follows from $\int\mathcal A(f_t)\,dt-\mathcal A(f)=\Gamma_g(f)$; each arithmetic term multiplies $C(r)$ by $\kappa_g(r)$. Also, $1-\kappa_g(v)=\|g(\cdot+v)-g\|_2^2/2\le v^2\|g'\|_2^2/2$, cancelling the singularity of $K(v)$ at zero. At infinity $K$ decays exponentially, and every arithmetic sum is finite, justifying the exchanges and subtraction.

If all tests supported in length $L$ satisfy $\mathcal W_{\rho,5}(h)\ge\varepsilon\|h\|_2^2$, integration yields

$$
\mathcal W_{\rho,5}(f)\ge\varepsilon\|f\|_2^2-\mathcal R_g(f).
$$

Thus an independent signed bound $\mathcal R_g(f)\le\varepsilon\|f\|_2^2$ for every $f$ would complete this localization route. It retains both partial overlaps within the window and every arithmetic displacement outside it, where $\kappa_g(r)=0$. But replacing each local form by a scalar lower bound discards energy. Retain the excess by setting

$$
\begin{aligned}
E_g(f)&=\int_{\mathbb R}\left(\mathcal W_{\rho,5}(f_t)
                    -\varepsilon\|f_t\|_2^2\right)dt,\\
\mathcal W_{\rho,5}(f)-\varepsilon\|f\|_2^2
 &=E_g(f)-\mathcal R_g(f).
\end{aligned}
$$

Take $\varepsilon=1/1000$. By retaining excess Gamma energy, the [cell certificate for the complete form](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support) proves $E_g(f)\ge\mathcal R_g(f)$ for the entire test class of support length at most $\log331$, for every such normalized smooth window. This comparison follows from the complete-form certificate; the shorter-interval scalar margin alone does not imply it. The remainder obstructions below do not exclude this comparison.

**The cost of taking absolute values term by term.** Set $D_g=2\int_0^\infty K(v)(1-\kappa_g(v))\,dv$. Cauchy–Schwarz gives

$$
\mathcal R_g(f)\le
 \left(D_g+\sum_{\substack{r\in\mathcal D\\r<R}}
 |a_r|(1-\kappa_g(r))\right)\|f\|_2^2.
$$

$D_g$ is precisely the Gamma energy of the normalized window $g$. Applying the [exterior-energy bound](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support) on both sides gives

$$
\begin{aligned}
D_g&\ge2h(L/2)=2\log\coth(L/8)>4e^{-L/4},\\
L=\log281\quad&\Longrightarrow\quad
D_g>\frac4{281^{1/4}}>\frac45>\frac1{1000}.
\end{aligned}
$$

The strict inequalities use $\log((1+x)/(1-x))>2x$ for $0<x<1$ and $281<5^4$. Moreover, $D_g$ cannot be reduced as a uniform upper bound for the Gamma interaction alone: take a real $\phi\in C_c^\infty$ with $\|\phi\|_2=1$ and set $f_M(u)=M^{-1/2}\phi(u/M)$. Then $C_{f_M}(v)=C_\phi(v/M)\to1$, and dominated convergence gives $\Gamma_g(f_M)\to D_g$. With only the fixed margin $\varepsilon=1/1000$, closing the displayed absolute-value estimate already requires $L>4\log4000$, before accounting for arithmetic losses.

This rules out combining the existing margin with that separate absolute-value estimate; it constructs no negative test for $\mathcal W_{\rho,5}$. Whether retaining signs suffices must be tested for a concrete window.

**From the sine window to every short window.** Sines have an explicit autocorrelation: test this candidate first, then ask whether another window can remove the loss. The following is still a manual derivation (`ARGUED`). Set $L=\log281$ and $B=\log311$, and define

$$
\begin{aligned}
h_T(u)&=\sqrt{\frac2T}\sin\frac{\pi u}{T}\quad(0<u<T),
 \qquad h_T(u)=0\quad(u\notin(0,T)),\\
k(x)&=(1-x)\cos(\pi x)+\frac{\sin(\pi x)}\pi\quad(0\le x\le1),
 \qquad k(x)=0\quad(x\ge1),\\
\kappa_{h_T}(v)&=k(|v|/T),\qquad \|h_T\|_2=1,
 \qquad \|h_T'\|_2^2=\frac{\pi^2}{T^2}.
\end{aligned}
$$

Integrating the product of two sines gives the autocorrelation. Since $k'(x)=-\pi(1-x)\sin(\pi x)\le0$, we have $0\le k\le1$. Here $B=\log311$, so the term at $311$ in the [complete arithmetic census](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support) lies at the test-support endpoint. The interior candidate $281$ still has trace zero: $q$ has just one root, $129$, modulo $281$, so $b_\rho(281,1)=0$. The endpoint $311$ has zero autocorrelation. The nonzero arithmetic terms remain precisely the same thirteen, including the primitive correction at $25$, with $23^4$ outside the support. Take $g=h_L$, $f=h_B$, and write $J=\sum_ja_j(1-k(s_j/L))k(s_j/B)$. Divide the Gamma integral into $1024$ cells in $v/B$, taking right endpoints for decreasing $K,k$ and left endpoints for increasing $1-k$. This gives

$$
\Gamma_{h_L}(h_B)>\frac{5769}{10000},\qquad
\frac{3568}{10000}<J<\frac{3569}{10000},\qquad
\mathcal R_{h_L}(h_B)>\frac{22}{100}.
$$

The [exact rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/3681) uses logarithmic series with tail bounds, Machin's formula, and Taylor remainders, independently of floating-point quadrature. Approximate $h_L,h_B$ in $H^1$ by normalized real $C_c^\infty$ functions inside their respective open intervals. Autocorrelation convergence and $1-\kappa_g(v)\le\min\{2,v^2\|g'\|_2^2/2\}$ permit dominated convergence, so sufficiently close smooth windows and tests still give $\mathcal R_g(f)>1/5$.

For any real $g\in C_c^\infty(\mathbb R)$ with $\|g\|_2=1$ supported in an interval of length $L$, a stronger obstruction holds: $\mathcal R_g(h_B)>1/100$. Translate the support to $[0,L]$ and set $\varphi(x)=\sqrt Lg(Lx)$, zero outside $(0,1)$. Writing the loss $1-\kappa_g$ as a squared translation difference gives

$$
\begin{aligned}
w(v)&=K(v)k(v/B),\qquad c_j=a_jk(s_j/B),\qquad S=\sum_jc_j,\\
(T_c\varphi)(x)&=\frac12\sum_jc_j\bigl(\varphi(x-s_j/L)+\varphi(x+s_j/L)\bigr),\\
V(x)&=\int_{Lx}^{B}w(v)\,dv+\int_{L(1-x)}^{B}w(v)\,dv,\\
\mathcal R_g(h_B)&=\int_0^1(V(x)-S)|\varphi(x)|^2\,dx+\langle T_c\varphi,\varphi\rangle\\
&\quad+\frac L2\int_0^1\!\int_0^1w(L|x-y|)|\varphi(x)-\varphi(y)|^2\,dx\,dy.
\end{aligned}
$$

Choosing a window has become a fixed signed energy problem. Take $N=64$, $h=1/N$, $I_i=(ih,(i+1)h)$, and write $\varphi=p+r$, where $p|_{I_i}=z_i$ and $\int_{I_i}r=0$. Choose rational minorants $q_{ik}\le Lw(L(|i-k|+1)h)$ and $v_i\le\inf_{I_i}V$. Since $w$ is nonnegative and decreasing, the first bounds the kernel on each pair of cells. For the second, integrate from $L(i+1)h$ and $L(1-ih)$ to $B$, keeping the complete contained cells of a $4096$-step uniform mesh and using right rectangles. Then

$$
\begin{aligned}
\gamma_i&=h\sum_kq_{ik},\qquad
 z^*Gz=h^2\sum_{i<k}q_{ik}|z_i-z_k|^2,\\
\Gamma_g(h_B)&\ge z^*(G+h\operatorname{diag}(v_i))z
 +\sum_i(v_i+\gamma_i)\|r\|_{L^2(I_i)}^2,\\
A&=\frac{71}{100},\quad S_+=\frac{438}{1000},\quad
 \varepsilon=\frac1{100},\quad\beta=\frac{49}{10},\quad\eta=10^{-6},\\
\|T_c\|&\le\sum_j|c_j|<A,\qquad \sum_j|\bar c_j|<A,\qquad S<S_+,\\
 \min_i(v_i+\gamma_i-S_+-A-\varepsilon)>\beta.
\end{aligned}
$$

The [complete rational generator](https://github.com/the-omega-institute/trureturing-books/issues/3693) verifies these bounds and the following matrices. It uses the [elementary-function enclosures](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support), taking lower endpoints for $q_{ik},v_i$, and rational approximations $\bar c_j,\bar d_j$ to $c_j,d_j=s_j/L$ with error strictly below $\delta=10^{-12}$. Put $B_{ik}=\langle T_c\mathbf1_{I_k},\mathbf1_{I_i}\rangle$, using the mass matrix $hI$ to normalize operator norms. Thus

$$
\begin{aligned}
(B_0)_{ik}&=\frac12\sum_{j,\sigma=\pm1}\bar c_j
 |I_i\cap(I_k+\sigma\bar d_j)|,\\
\|B-B_0\|_{hI}&\le64^2\delta(A+13h)
 =\frac{1461}{390625000000}<\eta,\\
H&=G+h\operatorname{diag}\!\left(v_i-S_+-\varepsilon-\frac{A^2}{\beta}-\eta\right)+B_0,\\
\mathcal R_g(h_B)-\varepsilon\|\varphi\|_2^2
 &\ge z^*Hz+\beta\|r\|_2^2-2A\|p\|_2\|r\|_2
       +\frac{A^2}{\beta}\|p\|_2^2\ge z^*Hz.
\end{aligned}
$$

Overlap lengths in the first line are $1$-Lipschitz in displacement, giving the error bound in the second. The reserved $\eta$ absorbs that error; the last line uses $|\langle T_cp,r\rangle|\le A\|p\|_2\|r\|_2$ and completes a square. All $64$ outward-rounded rational LDL pivots exceed $1/1000$, so $H$ is positive definite. If $p\ne0$, then $z^*Hz>0$; if $p=0$, the term $\beta\|r\|_2^2>0$ remains. Hence every normalized window satisfies the strict bound $\mathcal R_g(h_B)>1/100$, including all fluctuations within cells.

One smooth test can be chosen before the window. Set $t=10^{-8}$ and smooth $(h_B-t)_+$ by convolution with the nonnegative unit-integral kernel proportional to $\exp[-1/(1-(2x/t)^2)]$ on $|x|<t/2$ and zero elsewhere. Call the result $w$. Since $5<B<6$, the sine has Lipschitz constant below $2/5$, so $w$ is supported in $[t/2,B-t/2]$. Clipping costs at most $\sqrt B\,t$ in $L^2$. The clipped derivative has norm at most $\|h_B'\|_2<1$, so averaging translations costs at most another $t/2$. Thus $\|w-h_B\|_2<3t$. The normalized real smooth test $f=w/\|w\|_2$ satisfies $d=\|f-h_B\|_2<6t$ and $\|f'\|_2+\|h_B'\|_2<3$.

Write $C_q$ for the autocorrelation of a real unit test $q$. Expressing $1-C_q(v)$ as half the squared translation increment and factoring the difference of squares gives $|C_f(v)-C_{h_B}(v)|\le3|v|d$. Expanding the inner products also gives the bound $2d$. Since $K(v)\le1/v$, $|1-\kappa_g|\le2$, and both correlations vanish for $v\ge B$, the Gamma error is at most $12Bd<72d$. Each of the twelve ordinary coefficients has magnitude below $4$ because $|b_\rho|\le2$ and $\log(p)/\sqrt{p^j}\le2/e$. The primitive correction has magnitude below $1$, so the arithmetic error is at most $4d(12\cdot4+1)=196d$. The sine bound above now gives $\mathcal R_g(f)>m=1/100-268\cdot6t=124799/12500000$ simultaneously for all single-interval windows of length at most $L$.

Allow the real smooth unit window $g$ to occupy finitely many intervals of length at most $L$ separated by gaps of at least $L$. Each nonzero restriction extends smoothly by zero across the gaps. Write $p_i$ for its squared norm and $u_i$ for its unit normalization, so $\sum_i p_i=1$. For $0\le v\le L$, distinct intervals can meet after translation only at an endpoint, giving $\kappa_g(v)=\sum_i p_i\kappa_{u_i}(v)$. Beyond $L$ each diagonal correlation vanishes. Every active arithmetic shift is at most $\log271$, leaving only the Gamma tail in the cross term.

$$
\mathcal R_g(f)-\sum_i p_i\mathcal R_{u_i}(f)
=-2\int_L^B K(v)C_f(v)\kappa_g(v)\,dv .
$$

Clipping and averaging preserve the sine's Lipschitz bound, and $\|w\|_2>1-3t>4/5$, so $f$ has Lipschitz constant below $1/2$. For $s=B-v$, the two endpoint bounds give $|C_f(B-s)|\le\int_0^s x(s-x)\,dx/4=s^3/24$. Since $K(L)=\sqrt{281}/280<17/280$ and $B-L<30/281<11/100$, the absolute cross term is below $17(11/100)^4/13440$. Thus $\mathcal R_g(f)>13418139583/1344000000000>1/200$ independently of the number and positions of the intervals. This bounds the signed remainder. Positivity of the complete form on arbitrary support still requires

$$
\mathcal P_5(f*\widetilde f)+\mathcal E_5(f*\widetilde f)
 \le\mathcal A(f)\qquad\bigl(f\in C_c^\infty(\mathbb R)\bigr).
$$

If all four factors have their zeros on the central line, the spectral pairing is $\tfrac14\sum m_\lambda(\varrho)|F(\varrho)|^2\ge0$. The converse classical Weil separation criterion requires the whole test class; applied to the product of the four completions, zero multiplicities add without cancellation. Checking finitely many tests, controlling only the [short-support class](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support), or assuming the desired zero localization to prove positivity does not supply this input for arbitrary support. An off-line reflected pair $\varrho,1-\bar\varrho$ contributes $2m\operatorname{Re}(F(\varrho)\overline{F(1-\bar\varrho)})$, rather than a squared modulus. The class character's order-three arithmetic remains in the $S_3$ power traces inside $\mathcal P_5$; external Dirichlet GRH has not bounded this whole quadratic form. Nor has [the theta-lift norm identity](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) identified it with a nonnegative norm. Even positivity leaves multiplicities as positive weights: simplicity of zeros and an independent human-proof route still require their own arguments.

## Why the Positive Margin Must Shrink {#sec-ou-appb-cm-vanishing-margin}

The finite-support certificates give a positive margin for the complete form. Can a fixed margin such as $1/1000$ survive as the containing interval grows without bound? The answer is no, independently of whether the four CM factors satisfy GRH. The following manual argument (`ARGUED`) identifies the obstruction and the weaker estimate an exhaustion argument actually needs.

Define the best lower margin at support length $R>0$ by

$$
c(R)=\inf_{\substack{f\in C_c^\infty((0,R);\mathbb C)\\\|f\|_2=1}}
       \mathcal W_{\rho,5}(f).
$$

Translation leaves the complete form unchanged. The nonnegative Gamma energy and the finitely many arithmetic shifts below $R$ give $c(R)\ge a_0-\sum_{r<R}|a_r|> -\infty$, with $a_0$ from the [Gamma-energy formula](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support) and $a_r$ from the arithmetic formula above. The test classes are nested, so $c(R)$ is nonincreasing. Nevertheless,

$$
\lim_{R\to\infty}c(R)\le0.
$$

The limit may be $-\infty$. Equivalently, for every $\varepsilon>0$ some finite interval admits a complex smooth unit test with $\mathcal W_{\rho,5}(f)<\varepsilon$. This assertion does not specify an effective interval length or a negative test.

To prove it, first suppose all four factors have their zeros on the critical line. Count each factor's multiplicities in the locally finite measure

$$
\mu=\frac14\sum_{\lambda\in\mathcal X_5}
       \sum_{1/2+i\gamma\in\mathcal Z_\lambda}
       m_\lambda(1/2+i\gamma)\,\delta_\gamma,
\qquad
\mathcal W_{\rho,5}(f)=\int_{\mathbb R}|\widehat f(t)|^2\,d\mu(t).
$$

The zeros form a discrete set and their count, including multiplicities with $|\gamma|\le T$, is $O(T\log(2+T))$. Choose $t_0$ outside this set and a small open interval about $t_0$ containing no zero height. Fix $h\in C_c^\infty((0,1);\mathbb C)$ with $\|h\|_2=1$, and set

$$
\begin{aligned}
f_R(u)&=R^{-1/2}h(u/R)e^{-it_0u},\qquad \|f_R\|_2=1,\\
\widehat h(v)&=\int_0^1h(x)e^{ivx}\,dx,\\
\widehat f_R(t)&=\sqrt R\,\widehat h(R(t-t_0)).
\end{aligned}
$$

These long packets concentrate their Fourier mass in the gap between zero heights. Integration by parts $N\ge1$ times has no boundary terms and gives $|\widehat h(v)|\le\|h^{(N)}\|_1|v|^{-N}$ for $v\ne0$. The gap removes the singularity in the next integral, while the zero count controls its tail:

$$
\begin{aligned}
M_N&=\int_{\mathbb R}|t-t_0|^{-2N}\,d\mu(t)<\infty,\\
0\le c(R)&\le\mathcal W_{\rho,5}(f_R)
 \le\|h^{(N)}\|_1^2 M_N R^{1-2N}\qquad(R\ge1).
\end{aligned}
$$

For example, dyadic shells of height $2^j$ contribute $O(j2^{(1-2N)j})$ to $M_N$, a summable sequence for every $N\ge1$. Thus, under the line hypothesis, $c(R)$ tends to zero faster than every inverse power, with constants depending on $h,t_0,N$ and the zero measure. No numerical value of these constants is asserted.

Now suppose a fixed $\varepsilon>0$ were a lower bound for every support length. Every compact smooth test fits some interval, so the complete form would be nonnegative on the whole test class. The classical Weil separation criterion for the product of the four entire completions would then put all its zeros on the line; multiplicities add and cannot cancel. The packet bound just proved would contradict the fixed $\varepsilon$. This proves the unconditional obstruction. The line hypothesis was used inside the contradiction; it has not been proved for the CM factors.

### An Explicit Low-Energy Packet of Length Nine {#sec-ou-appb-cm-low-packet}

The arithmetic side exhibits the obstruction at a definite length: there exists $f\in C_c^\infty((0,9);\mathbb C)$ with $\|f\|_2=1$ such that

$$
0<\mathcal W_{\rho,5}(f)<\frac{13}{100000}<\frac1{5000}<\frac1{1000},
\qquad c(9)<\frac{13}{100000}.
$$

The following remains a manual derivation (`ARGUED`), without assuming any zero localization. It gives an upper bound for one test; the [certificate through length $\log331$](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support) gives a lower bound for an entire test class, over a different range.

Start with a squared-sine envelope and complex modulation, extending by zero outside the interval:

$$
\begin{aligned}
b(u)&=\sqrt{\frac8{27}}\sin^2\frac{\pi u}{9}\quad(0<u<9),
\qquad g(u)=b(u)e^{-iu/3},\\
k_2(x)&=\frac{(1-x)(2+\cos(2\pi x))}{3}
       +\frac{\sin(2\pi x)}{2\pi}\quad(0\le x\le1),\\
\|g\|_2&=1,\qquad
\operatorname{Re}C_g(v)=k_2(v/9)\cos(v/3)\quad(0\le v\le9),\\
\|g'\|_2^2&=d_0=\frac{4\pi^2}{243}+\frac19.
\end{aligned}
$$

Set $k_2(x)=0$ for $x\ge1$. Integrating the product of the two squared sines gives the autocorrelation. Here $g\in H_0^1((0,9))$; the continuity estimate below extends the complete form to this function. Retaining all signed coefficients $a_r$ defined above, write

$$
\begin{aligned}
D(g)&=2\int_0^\infty K(v)(1-\operatorname{Re}C_g(v))\,dv,\\
\mathcal W_{\rho,5}(g)&=a_0+D(g)
 +\sum_{r<9}a_r k_2(r/9)\cos(r/3).
\end{aligned}
$$

Since $8103<e^9<8104$, enumerating all $p^m\le8103$ covers the entire arithmetic sum. At each relevant prime, count the roots of $q(x)=x^3-x-1$ modulo $p$ directly to determine the Frobenius type, then take the standard representation's power trace at every power satisfying $p^m\equiv1\pmod5$. There are $131$ nonzero ordinary coefficients and $135$ zero-trace displacements, together with the two primitive corrections at $25,625$. Since $23^4>e^9$, no inertia-invariant term is active here, and none is subtracted separately. The calculation retains all $133$ nonzero signed terms.

A positive series encloses the Gamma integral without numerical quadrature. Put $\alpha_j=j+1/2$ and $J=512$. Then

$$
\begin{aligned}
D_J&=2\sum_{j=0}^{J-1}\left(\frac1{\alpha_j}
 -\int_0^9e^{-\alpha_jv}k_2(v/9)\cos(v/3)\,dv\right),\\
0\le D(g)-D_J&\le
 2d_0\sum_{j\ge J}\alpha_j^{-3}
 \le\frac{d_0}{(J-1/2)^2}<\frac{11}{10^7}.
\end{aligned}
$$

The first line follows from $K(v)=\sum_{j\ge0}e^{-\alpha_jv}$; every term is nonnegative, so Tonelli's theorem applies. The tail bound uses $1-\operatorname{Re}C_g(v)\le d_0v^2/2$ and integral comparison for a decreasing function. The finite integrals require only cosine and sine integrals at frequencies $1/3,2\pi/9\pm1/3$. For $z=\alpha-i\beta$, these are combinations of the real and imaginary parts of

$$
\int_0^9(1-v/9)e^{-zv}\,dv
 =\frac1z-\frac{1-e^{-9z}}{9z^2},\qquad
\int_0^9e^{-zv}\,dv=\frac{1-e^{-9z}}z.
$$

The [complete rational interval certificate and generator](https://github.com/the-omega-institute/trureturing-books/issues/3765) enclose $a_0$, the finite integrals, and every arithmetic term using logarithmic series, Machin's formula, Taylor remainders, and an Euler–Maclaurin remainder bound at the $64$th harmonic number. Each interval operation rounds outwards. Including the series tail above gives

$$
\frac{86}{100000}<\mathcal W_{\rho,5}(g)<\frac{87}{100000}.
$$

Finally, smooth explicitly. Set $t=10^{-10}$ and convolve $(b-t)_+$ with the nonnegative unit-integral kernel proportional to $\exp[-1/(1-(2u/t)^2)]$ on $|u|<t/2$, zero elsewhere. Call the result $w$ and set $f(u)=e^{-iu/3}w(u)/\|w\|_2$. Since $b$ has Lipschitz constant below $1/4$, clipping leaves a distance greater than $4t$ from each endpoint, so the convolution remains compactly supported in $(0,9)$. Clipping costs at most $3t$ in $L^2$; since $\|b'\|_2<1/2$, convolution costs less than $t/4$. Thus $\|w-b\|_2<4t$, normalization gives $d=\|f-g\|_2<8t$, and $\|f'\|_2+\|g'\|_2<3$.

For two unit tests, factoring the difference of squared translation increments gives $|\operatorname{Re}(C_f(v)-C_g(v))|\le3|v|d$; expanding inner products also gives $2d$. Both autocorrelations vanish for $v\ge9$, and $K(v)\le1/v$, so the Gamma-energy error is below $54d$. Since $|b_\rho|\le2$ and $\log p/\sqrt{p^m}\le2/e$, ordinary coefficients have magnitude below $4$; primitive corrections have magnitude below $1$. Thus the arithmetic error is below $2\cdot133\cdot4d=1064d$. Consequently,

$$
|\mathcal W_{\rho,5}(f)-\mathcal W_{\rho,5}(g)|
 <1118d<8944t.
$$

This also justifies the fixed-support $H^1$ continuity used above and gives the single smooth packet's upper bound $9/10000$. Signed cross terms between nearby frequencies reduce it further, below $13/100000$, while the same finite modulation space retains a strictly positive lower bound.

**Upper and Lower Energy Bounds on a Finite Modulation Space.** The following remains a manual derivation (`ARGUED`). Keep the same envelope $b$, center the phase at the interval midpoint, and put

$$
\begin{aligned}
\nu_0&=\frac{2\pi}{9},\qquad \omega_j=\frac13+j\nu_0,\qquad
p_j(u)=b(u)e^{-i\omega_j(u-9/2)}\quad(j=-2,-1,0,1,2),\\
\left\|\sum_jx_jp_j\right\|_2^2&=x^{\mathsf T}Bx,\qquad
\mathcal W_{\rho,5}\!\left(\sum_jx_jp_j\right)=x^{\mathsf T}Gx
\quad(x\in\mathbb R^5),\\
B_{ij}&=\begin{cases}1&i=j,\\2/3&|i-j|=1,\\1/6&|i-j|=2,\\0&|i-j|>2.\end{cases}
\end{aligned}
$$

$G$ is the complete form's real symmetric Gram matrix on these packets. Its off-diagonal entries cannot be read from individual packet energies. To compute them directly, write $c_{-1}=c_1=1/4$, $c_0=1/2$, and let $R_{ij}(v)$ be the real symmetric part of the cross correlation. Expanding the two squared sines gives, for $0\le v\le9$,

$$
\begin{aligned}
R_{ij}(v)&=\frac8{27}\sum_{\ell,m=-1}^{1}c_\ell c_m
 L_{i+\ell-j-m}(v)
 \cos\!\left(\frac{\omega_{i+\ell}+\omega_{j+m}}2v\right),\\
L_0(v)&=9-v,\qquad
L_k(v)=\frac{2(-1)^{k+1}}{k\nu_0}\sin\frac{k\nu_0v}{2}\quad(k\ne0),\\
G_{ij}&=a_0B_{ij}+2\int_0^\infty K(v)(B_{ij}-R_{ij}(v))\,dv
 +\sum_{r<9}a_rR_{ij}(r).
\end{aligned}
$$

Set $R_{ij}(v)=0$ for $v\ge9$. In particular, $R_{ij}(0)=B_{ij}$ cancels the Gamma kernel's singularity at zero. All $133$ nonzero signed terms remain, including the primitive corrections at $25,625$.

The [exact rational five-packet Gram certificate and complete generator](https://github.com/the-omega-institute/trureturing-books/issues/3793) give the strict intervals below, extending the [three-packet certificate](https://github.com/the-omega-institute/trureturing-books/issues/3779). The matrix order is $-2,-1,0,1,2$, and the displayed bounds enclose $10^6G_{ij}$.

| $(i,j)$ | Lower bound | Upper bound |
| --- | ---: | ---: |
| $(-2,-2)$ | $873729$ | $873731$ |
| $(-2,-1)$ | $14181$ | $14184$ |
| $(-2,0)$ | $-2726$ | $-2723$ |
| $(-2,1)$ | $881$ | $885$ |
| $(-2,2)$ | $-3068$ | $-3062$ |
| $(-1,-1)$ | $1343$ | $1344$ |
| $(-1,0)$ | $-599$ | $-597$ |
| $(-1,1)$ | $217$ | $219$ |
| $(-1,2)$ | $5245$ | $5249$ |
| $(0,0)$ | $862$ | $863$ |
| $(0,1)$ | $1450$ | $1452$ |
| $(0,2)$ | $-12612$ | $-12607$ |
| $(1,1)$ | $764679$ | $764682$ |
| $(1,2)$ | $1578343$ | $1578348$ |
| $(2,2)$ | $3760850$ | $3760854$ |

The certificate truncates the positive kernel series at $J=1024$ and denotes its remaining matrix by $T_J$. In the stated order, $d_j=\|p_j'\|_2^2=4\pi^2/243+\omega_j^2$ is strictly below $13/10,3/10,3/10,5/4,16/5$, respectively, and

$$
T_J\succeq0,\qquad
|(T_J)_{ij}|\le\frac{d_i+d_j}{2(J-1/2)^2}.
$$

The first assertion follows from the nonnegativity of each remaining Gamma energy. Translation derivative bounds control the diagonal tails; Cauchy–Schwarz for a positive semidefinite matrix gives the second assertion. Cross terms therefore require two-sided tail bounds. The finite integrals follow directly from the two Laplace integrals above: product-to-sum identities leave only frequencies $1/3+n\nu_0$, with endpoint phase $3+2\pi n$. Every arithmetic displacement and constant uses outward-rounded rational intervals, without floating-point quadrature.

The table also gives a lower bound on the entire space of real coefficient combinations. Denote its integer endpoints by $\ell_{ij},u_{ij}$ and put

$$
\begin{aligned}
M_{ij}&=\frac{\ell_{ij}+u_{ij}}{2\cdot10^6},\qquad
\eta=\max_i\sum_j\frac{u_{ij}-\ell_{ij}}{2\cdot10^6}
 =\frac3{250000},\\
H&=M-\eta I-\frac1{10000}B.
\end{aligned}
$$

The symmetric error matrix has operator norm at most its maximum absolute row sum, so $G\succeq M-\eta I$. The exact rational LDL pivots of $B$ are $1,5/9,5/12,7/20,14/45$; those of $H$ are strictly above $87/100,1/1000,7/20000,3/4,1/25$, respectively. Both matrices are positive definite, hence

$$
\mathcal W_{\rho,5}\!\left(\sum_jx_jp_j\right)
 >\frac1{10000}\left\|\sum_jx_jp_j\right\|_2^2
 \qquad(0\ne x\in\mathbb R^5).
$$

Normalization must retain $B$: the relevant comparison is $G-\lambda B$, rather than the ordinary eigenvalues of $G$. For an explicit upper bound, take

$$
\begin{aligned}
h&=\frac{-p_{-2}+103p_{-1}+200p_0-11p_1+5p_2}{200},\\
\|h\|_2^2&=\frac{224903}{120000},\qquad
\frac{124}{10^6}<\frac{\mathcal W_{\rho,5}(h)}{\|h\|_2^2}
 <\frac{128}{10^6}.
\end{aligned}
$$

Rational arithmetic on the displayed table endpoints alone verifies these bounds. Use the same clipped and smoothed envelope $w$ with $t=10^{-10}$ as above. Replace $b$ by $w$ in $h$ and normalize to obtain $f\in C_c^\infty((0,9);\mathbb C)$. Since $\|w-b\|_2<4t$, the sum of absolute coefficients is $8/5$, and $\|h\|_2>4/3$, we have $\|f-h/\|h\|_2\|_2<10t$. The frequency magnitudes are at most $11/10,2/5,1/3,21/20,7/4$, respectively; the sum of $1/2+|\omega_j|$ weighted by the absolute coefficients is below $3/2$. Together with $\|b'\|_2,\|w'\|_2<1/2$, this bounds the sum of the two normalized tests' derivative norms by $3$. The same continuity estimate gives error below $11180t$; since $128/10^6+11180t<13/100000$, it preserves strict positivity and yields the stated smooth-test upper bound.

Thus a complete coercivity margin of $1/5000$ also fails for the entire length-$9$ test class, while every nonzero direction in this five-packet space of real coefficient combinations retains a positive lower bound of $1/10000$. That lower bound depends on the candidate space: adding the two outer modulations allows signed cross terms to bring the quotient below this threshold.

### Seven Packets Cross the Energy Threshold {#sec-ou-appb-cm-seven-packets}

The following remains a manual derivation (`ARGUED`). Extend the same envelope and centered phase to $j=-3,\ldots,3$, keeping the formula for $B_{ij}$ above. Conjugate reflection $\mathcal J h(u)=\overline{h(9-u)}$ fixes every $p_j$. The complete quadratic form is invariant under this conjugate-linear isometry, so its Hermitian polarization is real between these packets. The same real symmetric $G$ therefore controls arbitrary complex coefficients:

$$
\left\|\sum_jx_jp_j\right\|_2^2=x^*Bx,\qquad
\mathcal W_{\rho,5}\!\left(\sum_jx_jp_j\right)=x^*Gx
\quad(x\in\mathbb C^7).
$$

For a lower bound, retain the positivity of the Gamma tail matrix instead of bounding its entries separately in absolute value. Let $F_J$ retain the complete constant term, all $133$ signed arithmetic terms, and the first $J=2048$ Gamma terms. Then $G=F_J+T_J$ with $T_J\succeq0$. The [seven-packet rational certificate and complete generator](https://github.com/the-omega-institute/trureturing-books/issues/3809) enclose the entries of $F_J$ by rational intervals rounded outwards in units of $10^{-9}$. Denote their midpoint matrix by $M_J$ and maximum absolute row radius by $\eta_J$. Then

$$
\begin{aligned}
\eta_J&=\frac7{2\cdot10^9},\qquad
G\succeq F_J\succeq M_J-\eta_J I,\\
H_J&=M_J-\eta_J I-\frac9{100000}B.
\end{aligned}
$$

Eliminate in the order $-2,-1,0,1,2,-3,3$. The first five exact rational LDL pivots exceed $87/100,1/1000,39/100000,3/4,7/100$, respectively. Write $S$ for the remaining two-dimensional Schur complement; the table gives strict bounds on $10^6S_{ab}$.

| Entry | Lower bound | Upper bound |
| --- | ---: | ---: |
| $S_{11}$ | $12023$ | $12024$ |
| $S_{12}$ | $29326$ | $29327$ |
| $S_{22}$ | $871993$ | $871994$ |

Since $12023\cdot871993>29327^2$, $S$ is positive definite, hence so is $H_J$. This proves a quotient strictly greater than $9/100000$ throughout the seven-packet space with complex coefficients. The primitive corrections at $25,625$ remain present. Trigonometric arguments are first reduced by whole periods and then enclosed by rational Taylor remainder bounds, without floating-point acceptance.

For the upper bound, take the following fixed rational combination. Using two-sided tail bounds for the complete $G$, the certificate gives

$$
\begin{aligned}
h&=\frac{21p_{-3}-52p_{-2}+895p_{-1}+1000p_0-48p_1+23p_2-p_3}{1000},\\
\|h\|_2^2&=\frac{8560859}{3000000},\qquad
\frac{90}{10^6}<\frac{\mathcal W_{\rho,5}(h)}{\|h\|_2^2}<\frac{94}{10^6}.
\end{aligned}
$$

One common smoothed envelope also controls all complex coefficients uniformly. An exact rational LDL factorization of $B-I/100$ gives $B>I/100$, so the sum of absolute coefficients is less than $27\|h\|_2$. Use the clipping and convolution above with $t=10^{-12}$, replacing $b$ in every packet by the same $w$. For any normalized original combination, the error before renormalization is below $108t$, and its distance after renormalization satisfies $d<216t$. Since $|\omega_j|<5/2$, the sum of the two unit tests' derivative norms is below $81+81/(1-108t)<163$. Thus the complete energy error satisfies

$$
|\Delta\mathcal W_{\rho,5}|<(18\cdot163+1064)d
 =3998d<3998\cdot216t<\frac1{10^6}.
$$

Every nonzero smoothed seven-packet combination therefore has normalized energy greater than $89/10^6$, while the displayed rational combination gives $f\in C_c^\infty((0,9);\mathbb C)$ with $\|f\|_2=1$ and $0<\mathcal W_{\rho,5}(f)<95/10^6<1/10000$. This excludes a coercivity margin of $1/10000$ for the entire length-nine test class while retaining strict positivity on this seven-dimensional candidate family. The finite-subspace lower bound still does not control directions outside it or prove nonnegativity for the entire length-nine test class.

### Gamma Truncation and the Missing Complement Estimate {#sec-ou-appb-cm-complement}

The seven-packet certificate bounds a finite subspace. How can the remaining directions be expressed as a precise operator problem while retaining the arithmetic signs? The following manual derivation (`ARGUED`) first identifies an obstruction: at any fixed truncation order, the Gamma tail is unbounded on the unit sphere of the seven-packet complement. The repair is to discard the positive tail from the whole quadratic form before eliminating blocks of the same truncated operator.

Take $\mathcal H=L^2((0,9);\mathbb C)$, with the inner product conjugate linear in its first argument and functions extended by zero. Put $T_rf(u)=f(u+r)$ and retain all $133$ nonzero signed coefficients above, defining

$$
\begin{aligned}
V&=\frac12\sum_{r<9}a_r(T_r+T_r^*),\qquad
\alpha_j=j+\frac12,\\
(K_\alpha f)(u)&=\int_0^9e^{-\alpha|u-v|}f(v)\,dv,\\
s_J&=a_0+2\sum_{j=0}^{J-1}\alpha_j^{-1},\qquad
L_J=s_JI-\sum_{j=0}^{J-1}K_{\alpha_j}+V.
\end{aligned}
$$

Each $K_\alpha$ is a bounded self-adjoint integral operator. For $f\in H_0^1((0,9);\mathbb C)$, integrating the first $J$ terms of the positive Gamma kernel series gives

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\langle f,L_Jf\rangle+\mathcal T_J(f),\\
\mathcal T_J(f)&=\frac1{2\pi}\int_{\mathbb R}
 |\widehat f(t)|^2\tau_J(t)\,dt\ge0,\\
\tau_J(t)&=2\sum_{j=J}^{\infty}
 \frac{t^2}{\alpha_j(\alpha_j^2+t^2)}.
\end{aligned}
$$

Here the Fourier transform of $e^{-\alpha|u|}$ is $2\alpha/(\alpha^2+t^2)$. Each multiplier is nonnegative, permitting Tonelli's theorem, and the $H^1$ derivative bound makes the tail integral finite. $V$ retains the primitive corrections at $25,625$, without replacing shift coefficients by absolute values or adding the inertia term at $23$ twice.

**No Uniform Small Tail on the Whole Complement.** Extend the definition of $p_j$ above to every integer index and put $\mathcal S=\operatorname{span}\{p_{-3},\ldots,p_3\}$. Since the period-nine Fourier coefficients of $b^2$ have indices only $0,\pm1,\pm2$, every $N\ge6$ satisfies $p_N\perp\mathcal S$ and $\|p_N\|_2=1$. For any integers $J,k\ge1$, take

$$
N=3\cdot2^kJ,\qquad
\mathcal T_J(p_N)>\frac{23k}{48}.
$$

The proof retains the Fourier normalization: $\|b'\|_2^2=4\pi^2/243<1/6$ and $\omega_N=1/3+2\pi N/9>2N/3$. Plancherel's theorem and the second-moment bound place strictly more than $1-3/(2N^2)\ge23/24$ of the Fourier mass of $p_N$ in $|t-\omega_N|<\omega_N/2$. On this band, $J\le j<2^kJ$ implies $\alpha_j<N/3<|t|$, so that term contributes more than $1/\alpha_j$ to $\tau_J(t)$. Divide the indices into $k$ doubling blocks; each reciprocal sum exceeds $1/2$, proving the bound. In particular, $J=2048,N=49152$ gives tail energy greater than $23/16$. Thus the fixed seven-packet derivative tail bounds do not extend uniformly to its whole unit complement. This obstruction supplies no negative direction for the complete Weil form.

**The Exact Schur Remainder of One Truncated Operator.** Let $Ux=\sum_{j=-3}^3x_jp_j$, so $U^*U=B$ and the orthogonal projection is $P=UB^{-1}U^*$. For $0\le\lambda\le9/100000$, take $J=2048$ and define

$$
A_{J,\lambda}=U^*L_JU-\lambda B=F_J-\lambda B.
$$

The rational lower certificate for the finite part $F_J$ above already proves $A_{J,\lambda}>0$; the complete $G$ is not needed here. Every $f\in H_0^1$ decomposes uniquely as $f=Ux+h$ with $h\perp\mathcal S$. Put $r_J(h)=U^*L_Jh$. Since $U^*h=0$, completing the square gives

$$
\begin{aligned}
\langle f,(L_J-\lambda I)f\rangle
&=(x+A_{J,\lambda}^{-1}r_J(h))^*
 A_{J,\lambda}(x+A_{J,\lambda}^{-1}r_J(h))\\
&\quad+\langle h,(L_J-\lambda I)h\rangle
 -r_J(h)^*A_{J,\lambda}^{-1}r_J(h).
\end{aligned}
$$

Consequently, $L_J\ge\lambda I$ is equivalent to proving, for every $h\in\mathcal S^\perp\cap H_0^1$,

$$
\langle h,(L_J-\lambda I)h\rangle
 \ge r_J(h)^*A_{J,\lambda}^{-1}r_J(h).
$$

This is sufficient for the complete-form bound $\mathcal W_{\rho,5}(f)\ge\lambda\|f\|_2^2$, retaining signed shifts and cross-block readings. Necessity of the condition follows by choosing $x=-A_{J,\lambda}^{-1}r_J(h)$; boundedness and density extend the truncated-operator conclusion to $\mathcal H$.

**Explicit Expressions for the Seven Residuals.** The cross-block readings introduce no unknown functions. Put $\phi_\beta(u)=e^{-i\beta(u-9/2)}$. Direct integration over $v<u$ and $v>u$ gives

$$
\begin{aligned}
\Psi_{\alpha,\beta}(u)&=(K_\alpha\phi_\beta)(u)\\
&=\frac{2\alpha}{\alpha^2+\beta^2}\phi_\beta(u)
 -\frac{e^{-\alpha u}e^{9i\beta/2}}{\alpha-i\beta}
 -\frac{e^{-\alpha(9-u)}e^{-9i\beta/2}}{\alpha+i\beta},\\
q_j&=(I-P)\left[
 -\sqrt{\frac8{27}}\sum_{n=0}^{J-1}\sum_{\ell=-1}^1
 c_\ell\Psi_{\alpha_n,\omega_{j+\ell}}+Vp_j\right],\\
r_J(h)_j&=\langle q_j,h\rangle\qquad(h\perp\mathcal S).
\end{aligned}
$$

Here $c_0=1/2,c_{\pm1}=1/4$ as before, and $-3\le j\le3$. Since $p_j=\sqrt{8/27}\sum_\ell c_\ell\phi_{\omega_{j+\ell}}$ and $(I-P)p_j=0$, the scalar term $s_Jp_j$ disappears exactly. The remaining projection uses the known rational matrix $B^{-1}$; every shift and its sign in $V$ remains present.

**Uniform Scalar Bounds Cannot Close the Schur Condition.** Even at $\lambda=0$, replacing complement energy and residual coupling by separate constants cannot complete the comparison. The following remains a manual derivation (ARGUED). Fix $J=2048$, write $L=L_J,A=F_J,r=r_J$, and define on $\mathcal S^\perp\cap H_0^1$

$$
\mathcal C(h)=\langle h,Lh\rangle,\qquad
\mathcal Q(h)=r(h)^*A^{-1}r(h).
$$

The exact target is $\mathcal C(h)\ge\mathcal Q(h)$ in each direction. Replacing it by scalar bounds valid for every $h$,

$$
\mathcal C(h)\ge\delta\|h\|_2^2,\qquad
\mathcal Q(h)\le\beta\|h\|_2^2,
$$

requires $\delta\ge\beta$ to close the comparison. Two fixed rational directions exclude this possibility. Order the outer packets as $(-6,-5,-4,4,5,6)$ and put

$$
\begin{aligned}
t_C&=(-1/4,\,3/5,\,-1,\,-2/5,\,1/5,\,-1/20),\\
t_Q&=(1/20,\,-1/8,\,1/5,\,-1,\,11/20,\,-1/5),\\
h_C&=(I-P)\sum_n(t_C)_np_n,\qquad
h_Q=(I-P)\sum_n(t_Q)_np_n,\\
\|h_C\|_2^2&=\frac{61}{2250},\qquad
\|h_Q\|_2^2=\frac{1091}{24000}.
\end{aligned}
$$

These tests belong to $H_0^1((0,9);\mathbb C)$ and are exactly orthogonal to the seven packets after projection. In the order $(-3,\ldots,3)$, take

$$
y=\frac1{100}(13,-39,338,752,-144,78,-29).
$$

The [rational interval certificate and complete generator](https://github.com/the-omega-institute/trureturing-books/issues/3844), retaining all $133$ signed arithmetic terms and the primitive corrections at $25,625$, give

$$
\begin{aligned}
\frac{\mathcal C(h_C)}{\|h_C\|_2^2}&<\frac94,\\
\frac{2\operatorname{Re}(y^*r(h_Q))-y^*Ay}{\|h_Q\|_2^2}
 &>\frac{27}{10}.
\end{aligned}
$$

Both norms follow exactly from $B$. The energies and cross term use the preceding finite Laplace integrals and outward-rounded rational intervals, without quadrature or floating-point acceptance. The certificate rechecks positive LDL pivots of the seven-dimensional finite block's rational lower matrix, ensuring $A>0$. Consequently,

$$
\begin{aligned}
\mathcal Q(h_Q)&-\bigl(2\operatorname{Re}(y^*r(h_Q))-y^*Ay\bigr)\\
&=(y-A^{-1}r(h_Q))^*A(y-A^{-1}r(h_Q))\ge0.
\end{aligned}
$$

Any such uniform scalar bounds must therefore satisfy $\delta<9/4<27/10<\beta$, so they cannot close the comparison. The two witnesses use different directions, so separate worst-case constants lose the relation between energy and coupling. It does not disprove the signed Schur inequality in each direction, supply a negative test for the complete Weil form, or prove positivity on the whole length-nine test class. Further estimates must preserve the directional relation between $\mathcal C$ and the seven residual readings.

**Reducing the Infinite Complement to a Finite Cell Matrix.** The preceding obstruction concerns the seven-dimensional projection $P$. A larger cell space allows us to control its entire orthogonal complement first, while retaining directional information in the finite block. The following remains a manual derivation (`ARGUED`), with the same $J=2048$, $L=L_J$, and notation $K=\sum_{j<J}K_{\alpha_j}$, $s=s_J$. Take $N=4096$, $\Delta=9/N$, and $I_k=(k\Delta,(k+1)\Delta)$. Let $P_N$ be the orthogonal projection onto cell averages and $Q_N=I-P_N$; $P_N$ differs from the seven-packet projection $P$.

The [rational weighted Schur certificate and complete generator](https://github.com/the-omega-institute/trureturing-books/issues/3857) give

$$
\|V\|<\frac{31}2,\qquad s>\frac{428}{25}.
$$

On $256$ equal cells, the certificate supplies a strictly positive rational step weight $w$. Replace the coefficients of $V$ by their absolute values to obtain $V_{\rm abs}$. Enclosing the target cells for both translation directions term by term gives $V_{\rm abs}w\le\nu w$, where $\nu=15466575581/10^9<31/2$. Apply $2|f(u)f(v)|\le|f(u)|^2w(v)/w(u)+|f(v)|^2w(u)/w(v)$ to each translated pair and integrate to obtain the operator norm bound. Absolute values serve only this complement estimate; $L$ and the finite matrices below retain the original signs of all $133$ arithmetic terms and the primitive corrections at $25,625$.

The mean-zero Poincare inequality on each cell gives $\|Q_Ng\|_2\le(\Delta/\pi)\|g'\|_2$. To apply it to an integral operator, put $y=K_\alpha h$. Direct differentiation and evaluation at the endpoints give

$$
-y''+\alpha^2y=2\alpha h,\qquad
y'(0)=\alpha y(0),\quad y'(9)=-\alpha y(9).
$$

The Robin boundary term is nonnegative. Integration by parts and completing the square give the exact variational formula

$$
\begin{aligned}
\mathfrak a_\alpha(g)&=\|g'\|_2^2+\alpha^2\|g\|_2^2
 +\alpha\bigl(|g(0)|^2+|g(9)|^2\bigr),\\
\langle h,K_\alpha h\rangle
 &=\sup_{g\in H^1((0,9);\mathbb C)}
 \left(2\operatorname{Re}\langle h,g\rangle
       -\frac{\mathfrak a_\alpha(g)}{2\alpha}\right).
\end{aligned}
$$

If $P_Nh=0$, then $\langle h,g\rangle=\langle h,Q_Ng\rangle$ and $\mathfrak a_\alpha(g)\ge((\pi/\Delta)^2+\alpha^2)\|Q_Ng\|_2^2$. Enlarge the domain of the supremum and complete the square again to obtain

$$
\begin{aligned}
0\le Q_NK_\alpha Q_N
 &\le\frac{2\alpha}{\alpha^2+(\pi/\Delta)^2}Q_N,\\
\kappa_N&=\sum_{j=0}^{2047}
 \frac{2\alpha_j}{\alpha_j^2+(\pi N/9)^2}<\frac{28}{25},\\
\langle h,Lh\rangle
 &\ge(s-\|V\|-\kappa_N)\|h\|_2^2
 >\frac12\|h\|_2^2\qquad(0\ne h\in Q_N\mathcal H).
\end{aligned}
$$

Using a strict rational lower bound for $\pi$, the same rational certificate verifies the sum for $\kappa_N$ and checks $428/25-31/2-28/25=1/2$. This bound covers the entire infinite-dimensional cell complement. It assumes no strict Fourier frequency cutoff for functions with zero cell averages.

Represent the cell space in the orthonormal basis $e_k=\mathbf1_{I_k}/\sqrt\Delta$, put $W=V-K$, and define two real symmetric matrices of order $N$:

$$
\begin{aligned}
M_{kl}&=s\delta_{kl}+\langle e_k,We_l\rangle,\\
E_{kl}&=\langle Q_NWe_k,Q_NWe_l\rangle\\
 &=\langle We_k,We_l\rangle
   -\sum_m\langle e_m,We_k\rangle\langle e_m,We_l\rangle.
\end{aligned}
$$

$E$ is the full residual Gram matrix, retaining mixed terms between distinct arithmetic shifts and Gamma kernels. The entries of $M$ also have an explicit Toeplitz form. Write $d=|k-l|$ and $(x)_+=\max\{x,0\}$. Then

$$
\begin{aligned}
M_{kl}&=s\delta_{kl}+v_d-\sum_{j=0}^{2047}k_{\alpha_j}(d),\\
v_d&=\frac12\sum_{r<9}\sum_{\sigma=\pm1}
 a_r(1-|d+\sigma r/\Delta|)_+,\\
k_\alpha(0)&=\frac2\alpha
 -\frac{2(1-e^{-\alpha\Delta})}{\alpha^2\Delta},\\
k_\alpha(d)&=\frac{(1-e^{-\alpha\Delta})^2
 e^{-\alpha(d-1)\Delta}}{\alpha^2\Delta}\qquad(d\ge1).
\end{aligned}
$$

The translation entries are cell overlap lengths, and the kernel entries are exact double integrals over two cells. The first term of $E$ is also determined by finite integrals: $Ve_k$ is a signed sum of translated indicators, while $K_\alpha e_k$ is an exponential difference outside its cell and equals $[2-e^{-\alpha(u-k\Delta)}-e^{-\alpha((k+1)\Delta-u)}]/(\alpha\sqrt\Delta)$ inside it. Thus overlap lengths and exponential integrals suffice to assemble $M,E$, while retaining the relation between energy and residual coupling.

All block operations take place on $L^2$ using the bounded operator $L$; the step functions themselves need not have finite complete Gamma tail energy. Write $p=\sum_kx_ke_k$, $f=p+h$, and $P_Nh=0$. The complement bound gives

$$
\langle f,Lf\rangle\ge
 x^*(M-2E)x+\frac12\|h+2Q_NWp\|_2^2.
$$

Consequently, the finite matrix condition $M-2E\succeq0$ suffices to prove $L\succeq0$; adding back the whole positive Gamma tail then gives complete Weil nonnegativity for every $f\in C_c^\infty((0,9);\mathbb C)$. However, this particular condition fails: there is a real vector $x$ such that

$$
x^*(M-2E)x<-3x^*x.
$$

**A Rational Witness Requiring No Eigenvalue Computation.** Bisect each cell, and let $\eta_\ell$ be the normalized indicators of the $8192$ half-cells. The [integer inputs, exact rational certificate, and complete generator](https://github.com/the-omega-institute/trureturing-books/issues/3857) supply integers $X_k,Z_k$. Define

$$
\begin{aligned}
p&=\sum_{k=0}^{4095}X_k(\eta_{2k}+\eta_{2k+1}),
 &x_k&=\sqrt2X_k,\\
z&=\sum_{k=0}^{4095}Z_k(\eta_{2k}-\eta_{2k+1}),
 &P_Nz&=0,\qquad \|p\|_2^2=x^*x>0.
\end{aligned}
$$

The generator uses exact integer correlations and the finite cell integrals above, enclosing all $2048$ kernel terms with rational Taylor remainder bounds and outward Horner arithmetic, and retaining all $133$ signed arithmetic terms. The candidate integers need not be trusted. Acceptance of the following intervals uses no floating-point eigenvalues or numerical quadrature:

$$
\begin{aligned}
12&<\frac{\langle p,Lp\rangle}{\|p\|_2^2}<13,\\
\frac{2\langle z,Wp\rangle-\|z\|_2^2}{\|p\|_2^2}
 &>\frac{15}2,\\
\frac{\langle p,Lp\rangle-4\langle z,Wp\rangle+2\|z\|_2^2}
 {\|p\|_2^2}&<-3.
\end{aligned}
$$

Since $\|Q_NWp-z\|_2^2\ge0$ and $P_Nz=0$, we have $x^*Ex\ge2\langle z,Wp\rangle-\|z\|_2^2$. The third line therefore strictly excludes $M-2E\succeq0$. Meanwhile, this $p$ has positive truncated energy. This witness excludes only the sufficient certificate obtained by replacing the complement inverse by a scalar bound; it supplies no negative test for $L$ or the complete Weil form.

The exact necessary and sufficient condition remains $M-B_N^*D_N^{-1}B_N\succeq0$, where $B_Nx=Q_NWp$ and $D_N=Q_NLQ_N|_{Q_N\mathcal H}\succeq I/2$, hence $D_N^{-1}\preceq2I$. This exact comparison still requires proof. Nonnegativity on the whole length-nine test class remains open; positivity for arbitrary support and general Hecke, Dedekind, and Artin GRH require further arguments.

**Quadratic Inverse Bounds and Continuous Projection Errors.** A scalar inverse bound discards the residual's direction; retaining its first and second energy moments systematically tightens the sufficient condition. The following remains a manual derivation (ARGUED). Identify the cell coefficient space isometrically with $\operatorname{ran}P_N$, and abbreviate $B=B_N$, $D=D_N$. The rational certificate above also gives $s<35/2$. Since the Gamma operator is nonnegative, $I/2\preceq D\preceq33I$. For $m\ge0$, define

$$
\begin{aligned}
A_m(D)&=\frac1{33}\sum_{k=0}^{m-1}(I-D/33)^k
                     +2(I-D/33)^m,\\
A_m(t)-t^{-1}&=(2-t^{-1})(1-t/33)^m\ge0
                    \qquad(1/2\le t\le33).
\end{aligned}
$$

The empty sum is zero. Spectral calculus gives $A_0(D)=2I$ and monotone decrease of $A_m(D)$ to $D^{-1}$, with uniform error at most $2(65/66)^m$. In particular,

$$
\begin{aligned}
A_2(D)&=\frac{68}{33}I-\frac{133}{1089}D+\frac2{1089}D^2,\\
H_2&=M-\frac{68}{33}B^*B
       +\frac{133}{1089}B^*DB-\frac2{1089}B^*D^2B.
\end{aligned}
$$

Thus $H_2\succeq0$ suffices for $L\succeq0$. Here $B^*D^2B=(DB)^*(DB)$ is the true continuous operator moment; the square of a fine-cell compression cannot simply replace it. The quadratic inverse bound also has a sharp worst-case error:

$$
0\le A_2(t)-t^{-1}\le\frac{500}{363},\qquad
\frac{500}{363}-(A_2(t)-t^{-1})
 =\frac{(t-3)^2(121-2t)}{1089t}.
$$

Equality in the upper bound holds at $t=3$. Increasing the order tightens the inverse bound, but second order alone does not guarantee the whole Schur condition.

The continuous error can be retained explicitly. Subdivide each coarse cell into $32$ cells and let $R$ project onto fine-cell constants, $T=I-R$, and $\Pi=R-P_N$. For $p\in\operatorname{ran}P_N$, write

$$
\begin{aligned}
Bp&=z+e,&z&=\Pi Wp,&e&=TWp,\\
D_R&=\Pi D\Pi,&C&=TD\Pi,&D_T&=TDT,\\
h_{2,R}(p)&=\langle p,Lp\rangle-\frac{68}{33}\|z\|_2^2
 +\frac{133}{1089}\langle z,D_Rz\rangle
 -\frac2{1089}\|D_Rz\|_2^2.
\end{aligned}
$$

Here $Cz=TWz$, while $\|Dz\|_2^2=\|D_Rz\|_2^2+\|Cz\|_2^2$. Centering $D$ at $67I/4$ gives $\|C\|\le65/4$. Put $\beta=133/1089$, $\gamma=2/1089$. Then

$$
\begin{aligned}
TA_2(D)z&=-\beta Cz+\gamma(CD_Rz+D_TCz),\\
\|TA_2(D)z\|_2
 &\le(\beta+33\gamma)\|Cz\|_2
                  +\frac{65\gamma}{4}\|D_Rz\|_2.
\end{aligned}
$$

The polynomial $A_2(t)$ decreases on this spectral interval, with endpoint values $2$ and $1/33$. Expand $\langle z+e,A_2(D)(z+e)\rangle$ and bound the pure $e$ term using $A_2(D)\preceq2I$. This gives

$$
\begin{aligned}
\langle p,H_2p\rangle\ge h_{2,R}(p)
 &-\gamma\|Cz\|_2^2-2\|e\|_2^2\\
 &-2\|e\|_2\left((\beta+33\gamma)\|Cz\|_2
                  +\frac{65\gamma}{4}\|D_Rz\|_2\right).
\end{aligned}
$$

This retains both the second moment omitted by compression and the cross-block action in the error. The [integer input and complete rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/3857) supply a nonzero real cell-constant function $p$, checking strictly on $131072$ fine cells that

$$
\begin{aligned}
12&<\frac{\langle p,Lp\rangle}{\|p\|_2^2}<13,&
\frac{h_{2,R}(p)}{\|p\|_2^2}&>\frac{107}{25},\\
\frac{\|e\|_2}{\|p\|_2}&<\frac35,&
\frac{\|Cz\|_2}{\|p\|_2}&<3,&
\frac{\|D_Rz\|_2}{\|p\|_2}&<60.
\end{aligned}
$$

The certificate retains all $133$ signed arithmetic terms and the primitive corrections at $25,625$. Exact integer convolution and rational Taylor remainders enclose the fine-cell kernel, with operator rounding error below $10^{-20}$. Let $z_0$ be the residual obtained from the rational kernel; then $\|z-z_0\|_2<10^{-20}\|p\|_2$, and the certificate checks $\|z_0\|_2<(15/4)\|p\|_2$. For zero-extended cell values $u_i$, put $d_i=u_i-u_{i-1}$ and write translations as $S_au(x)=u(x-a)$. The within-cell error pairing of translations $a/h=k+t$, $b/h=\ell+v$ equals $h(\min(t,v)-tv)\sum_i\overline{d_{i-k}}d_{i-\ell}$. This follows by directly integrating two step functions after subtracting their means. Summing with every sign retained gives the whole-line arithmetic error; restriction to $(0,9)$ yields

$$
\frac{\|TVp\|_2^2}{\|p\|_2^2}<\frac3{10},\qquad
\frac{\|TVz_0\|_2^2}{\|p\|_2^2}<\frac{67}{10}.
$$

For the Gamma part, a derivative estimate is more direct than separate squared bounds. Extend $K=\sum_{j=0}^{2047}K_{j+1/2}$ to whole-line convolution. Each derivative multiplier has absolute value $2\alpha|t|/(\alpha^2+t^2)\le1$. Plancherel and the fine-cell Poincare inequality therefore give

$$
\|TKf\|_2\le\frac{2048h}{\pi}\|f\|_2,\qquad
h=\frac9{131072},\qquad \frac{2048h}{\pi}<\frac9{200}.
$$

This applies to every $L^2$ input without a within-cell frequency cutoff. Combining $\sqrt{3/10}<11/20$, $\sqrt{67/10}<259/100$, and $\|W\|<100$ gives the displayed continuous residual bounds. Finally,

$$
\frac{\langle p,H_2p\rangle}{\|p\|_2^2}
 >\frac{107}{25}-\frac{18}{1089}
 -\frac65\left(\frac{597}{1089}+\frac{1950}{1089}\right)
 -\frac{18}{25}>\frac7{10}.
$$

This is a continuous certificate for one specified direction: rational arithmetic checks the constants, while the projection and spectral-calculus steps are the manual proof above. It proves neither $H_2\succeq0$ nor complete Weil positivity on the whole length-nine test class or arbitrary supports. Passing from positive numerical eigenvalues of a fine-cell compression to the whole continuous Schur condition still requires uniform error control over all coarse-cell directions.

Using the complete $G$ to increase only the finite block, while leaving the cross and complement blocks truncated, is invalid. An exact rational counterexample shows how it can falsely certify positivity:

$$
M=\begin{pmatrix}1&2\\2&3\end{pmatrix},\qquad
T=\begin{pmatrix}1&1\\1&1\end{pmatrix}\succeq0.
$$

Adding only $T_{11}$ to $M$ gives a positive definite matrix with determinant $2$. The actual $M+T$ has determinant $-1$ and value $-1/2$ on $(-3/2,1)$. Discarding the whole positive tail is therefore a valid lower bound; selectively retaining its finite block is not. [Exact rational checks and derivation evidence](https://github.com/the-omega-institute/trureturing-books/issues/3829) support the constants and counterexample above; the continuous operator argument remains a manual derivation. The seven-packet certificate has not proved the displayed complement inequality, and positivity on the whole length-nine test class remains unresolved.

### Affine Inverse Bounds and Unresolved Residuals {#sec-ou-appb-cm-affine-inverse}

Can retaining residual energy repair the loss from a scalar complement bound? This manual derivation (`ARGUED`) tests a specific improvement and includes the error between fine-cell calculations and the continuous operator. Fix $L=L_{2048}=sI+W$, where $W=V-\sum_{j=0}^{2047}K_{j+1/2}$. Let $P_N$ project onto cell constants in $(0,9)$ on $N=4096$ equal cells, and set $Q_N=I-P_N$. This differs from the seven-packet projection $P$. Define the blocks on their respective subspaces by

$$
\begin{aligned}
M_N&=P_NLP_N,&B_N&=Q_NWP_N,\\
D_N&=Q_NLQ_N,&E_N&=B_N^*B_N,\qquad G_N=B_N^*D_NB_N.
\end{aligned}
$$

The [rational weighted Schur bound and cellwise mean-zero estimate](https://github.com/the-omega-institute/trureturing-books/issues/3857) give $\|V\|<31/2$, $428/25<s<35/2$, and $\|Q_N\sum_jK_{j+1/2}Q_N\|<28/25$. The last bound follows from the Robin Green operator's variational formula and the cellwise Poincare inequality: for cell width $\Delta=9/N$,

$$
\|Q_NK_\alpha Q_N\|\le
 \frac{2\alpha}{\alpha^2+(\pi/\Delta)^2}.
$$

For $Q_Nf=f$, replace $\langle f,g\rangle$ in the variational formula by $\langle f,Q_Ng\rangle$, then apply $\|Q_Ng\|\le(\Delta/\pi)\|g'\|$; the Robin boundary terms are nonnegative. Taking the supremum gives the bound without assuming a uniform frequency cutoff. Since $K_\alpha\succeq0$, it follows that $I/2\preceq D_N\preceq33I$. The scalar identity

$$
\frac{67-2t}{33}-\frac1t
 =\frac{2(t-1/2)(33-t)}{33t}\ge0
 \qquad(1/2\le t\le33)
$$

gives $D_N^{-1}\preceq(67I-2D_N)/33$ by spectral calculus. Consequently, the following nonnegativity condition suffices for $L\succeq0$:

$$
H_{\rm aff}=M_N-\frac{67}{33}E_N+\frac2{33}G_N\succeq0.
$$

This retains more residual energy than $D_N^{-1}\preceq2I$, but the sufficient condition still fails. The [integer witness and complete rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/3857) give a nonzero real cell-constant function $p\in\operatorname{ran}P_N$ satisfying

$$
12<\frac{\langle p,Lp\rangle}{\|p\|_2^2}<13,
\qquad
\frac{\langle p,H_{\rm aff}p\rangle}{\|p\|_2^2}<-\frac35.
$$

The essential step controls the continuous residual rather than identifying one fine-cell compression with the exact $E_N,G_N$. Let $R$ project onto constants after subdividing each coarse cell into $32$ cells, set $T=I-R$, and write

$$
\begin{aligned}
b&=B_Np=z+e,&z&=(R-P_N)Wp,&e&=TWp,\\
h_R(p)&=\langle p,Lp\rangle-\frac{67}{33}\|z\|_2^2
                         +\frac2{33}\langle z,Lz\rangle.
\end{aligned}
$$

The vectors $z,e$ are orthogonal and both belong to $\operatorname{ran}Q_N$. Expanding and completing a square using $D_N\preceq33I$ gives

$$
\begin{aligned}
\langle p,H_{\rm aff}p\rangle-h_R(p)
 &\le\frac{-\|e\|_2^2+4\operatorname{Re}\langle e,TWz\rangle}{33}\\
 &\le\frac4{33}\|TWz\|_2^2.
\end{aligned}
$$

On $131072$ fine cells, the certificate encloses the complete signed Toeplitz kernel by rational intervals with denominator $10^{35}$; its operator error is below $10^{-20}$. Write $z_0$ for the residual obtained from the rational kernel, so that $\|z-z_0\|_2<10^{-20}\|p\|_2$. The following bounds include kernel and scalar rounding errors:

$$
\begin{aligned}
\frac{h_R(p)}{\|p\|_2^2}&<-2,\\
\frac{\|TVz_0\|_2^2}{\|p\|_2^2}&<\frac{67}{10},&
\frac{\|T\sum_jK_{j+1/2}z_0\|_2^2}{\|p\|_2^2}&<\frac{51}{100},\\
\|W\|&<100,&\frac{\|TWz\|_2}{\|p\|_2}&<\frac{10}{3}.
\end{aligned}
$$

These are not numerical quadrature results. In the normalized cell-indicator basis, for fine-cell width $h$, the exponential kernel has diagonal entry $2/\alpha-2(1-e^{-\alpha h})/(\alpha^2h)$ and, at distance $d\ge1$, entry $(1-e^{-\alpha h})^2e^{-\alpha h(d-1)}/(\alpha^2h)$. An arithmetic shift $r/h=k+t$ occupies exactly the two diagonals at distances $k,k+1$, with weights $1-t,t$. All $133$ terms and the primitive corrections at $25,625$ retain their signs. Since $23^4>e^9$, there is no active inertia term to subtract separately.

The arithmetic fluctuation within cells also admits exact integration. Write the zero-extended cell values as $u_i$ and set $d_i=u_i-u_{i-1}$. For translations $S_au(x)=u(x-a)$, write $a/h=k+t$ and $b/h=\ell+v$. The whole-line cell projection $R_{\mathbb R}$ then satisfies

$$
\langle(I-R_{\mathbb R})S_au,(I-R_{\mathbb R})S_bu\rangle
 =h\bigl(\min(t,v)-tv\bigr)\sum_i\overline{d_{i-k}}d_{i-\ell}.
$$

This is the covariance of two step functions after subtracting their cell averages. The complete signed quadratic sum gives the whole-line error; restricting to $(0,9)$ can only decrease its norm. For the Gamma part, the positive operator $K=\sum_jK_{j+1/2}$ satisfies $K^2\preceq\|K\|K$. Combining this with the fine-cell mean-zero bound gives $\|TKz_0\|^2\le\|K\|\|TKT\|\|z_0\|^2$. The certificate uses rational series remainders and integer convolution; floating eigenvalues play no role in acceptance.

Finally, the triangle inequality gives the residual norm bound, since $\sqrt{67/10}<259/100$, $\sqrt{51/100}<72/100$, and $\|W(z-z_0)\|/\|p\|<10^{-18}$. Thus the continuous affine value is strictly below $-2+400/297<-3/5$. This excludes the sufficient criterion obtained from that affine inverse bound. The witness $p$ itself still has positive $L$ energy; the exact Schur remainder $M_N-B_N^*D_N^{-1}B_N$ and positivity of the complete Weil form remain unresolved.

### A Suitable Target for Support Exhaustion

It suffices to prove independently that $c(R_j)\ge-C$ for one finite constant $C$ and a sequence $R_j\to\infty$. This implies critical-line localization for all four CM factors. If all zeros lie on the line, the zero-gap packets above already give $c(R)\to0$. A single off-line zero instead gives $c(R)\to-\infty$. The argument also reduces the localization question to one fixed prime weight.

Write $z=\varrho-1/2$ and let $m(z)$ be the total multiplicity across the four completions. The functional equations and conjugation preserve the zero multiset under $z\mapsto-z$ and $z\mapsto\bar z$. Use the real even unit tent $h(u)=\sqrt{3/2}(1-|u|)_+$. Its bilateral Laplace transform is $P(z)=\sqrt{3/2}(\sinh(z/2)/(z/2))^2$, with the continuous value at zero. Set

$$
B(t)=\frac14\sum_z m(z)P(z)^2e^{tz}.
$$

On the closed critical strip $P(z)=O((1+|\operatorname{Im}z|)^{-2})$, so the zero count gives absolute convergence. Symmetry makes $B$ real and even. For $t>2$, the tents are disjoint, so $(h\pm h(\,\cdot-t))/\sqrt2$ have unit norm. Substituting in the complete Weil pairing gives energies $B(0)\pm B(t)$ and hence $c(t+2)\le B(0)-|B(t)|$. Translated into $(0,t+2)$, both trial functions belong to $H^1_0((0,t+2))$. Approximate them in that norm by normalized compact smooth functions. Integration by parts gives uniform transform bounds of order $O_t((1+|\operatorname{Im}z|)^{-1})$. The zero count makes the products summable, so their energies converge as well.

Put $\Theta=\sup_z\operatorname{Re}z$. Absolute convergence gives $|B(t)|=O(e^{\Theta t})$. For $\operatorname{Re}s>\Theta$, termwise integration gives the one-sided Laplace transform

$$
\int_0^\infty e^{-st}B(t)\,dt=\frac14\sum_z\frac{m(z)P(z)^2}{s-z}.
$$

The right side converges locally uniformly away from the zero set and gives a meromorphic continuation. At a zero with $\operatorname{Re}z_0>0$, $P(z_0)\ne0$, so the residue at $s=z_0$ is $m(z_0)P(z_0)^2/4$. If $\limsup_{t\to\infty}t^{-1}\log(1+|B(t)|)<\operatorname{Re}z_0$, the integral would be holomorphic in a half-plane containing $z_0$. The pole contradicts that bound. Taking the supremum gives $\limsup_{t\to\infty}t^{-1}\log(1+|B(t)|)=\Theta$. An off-line zero gives $\Theta>0$ by symmetry, and monotonicity of $c(R)$ then gives $c(R)\to-\infty$ from the smaller tent-pair energy.

Let $D(v)=\int h(u+v)h(u)\,du$ and write $x=|v|$. Direct integration gives $D(v)=1-3x^2/2+3x^3/4$ for $0\le x\le1$, $D(v)=(2-x)^3/4$ for $1<x<2$, and $D(v)=0$ for $x\ge2$. Substituting the tent pairs in the Gamma energy and the signed displacement sum gives their interaction

$$
B(t)=-\int_{t-2}^{t+2}\frac{D(v-t)}{2\sinh(v/2)}\,dv
      +\frac12\sum_{|r-t|<2}a_rD(r-t).
$$

The integral is $O(e^{-t/2})$. The first prime powers contribute $-S(t)$, with $S(t)=\sum_{p\equiv1\pmod5} b_\rho(p,1)(\log p)D(\log p-t)/\sqrt p$. Squares use primes in $[e^{(t-2)/2},e^{(t+2)/2}]$, where the Chebyshev bound gives a uniform bound on $\sum(\log p)/p$. Higher powers are bounded by an absolutely convergent series, as is the primitive correction at $5$. Thus $B(t)=-S(t)+O(1)$. All four factors have their zeros on the critical line if and only if this signed prime sum with one fixed weight stays bounded as $t\to\infty$. The finite-support certificates have yet to establish that bound.

This boundary complements the roughly $76\,000$-line [compact Dirichlet GRH proof](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/README.md) and the [Brox and Rubinstein simplifications discussed in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge). It supplies a target for an independent positivity argument for these irreducible CM factors. General Dedekind, Hecke, and Artin GRH and simplicity of zeros retain their separate open status; positive multiplicities of any size are allowed throughout this argument.
