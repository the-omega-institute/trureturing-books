# I.4 CM Weil Localization and Short-Window Obstructions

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

If all four factors have their zeros on the central line, the spectral pairing is $\tfrac14\sum m_\lambda(\varrho)|F(\varrho)|^2\ge0$. The converse classical Weil separation criterion requires the whole test class; applied to the product of the four completions, zero multiplicities add without cancellation. Checking finitely many tests, controlling only the [short-support class](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support), or assuming the desired zero localization to prove positivity does not supply this input for arbitrary support. An off-line reflected pair $\varrho,1-\bar\varrho$ contributes $2m\operatorname{Re}(F(\varrho)\overline{F(1-\bar\varrho)})$, rather than a squared modulus. The class character's order-three arithmetic remains in the $S_3$ power traces inside $\mathcal P_5$; the Dirichlet GRH theorem has not bounded this whole quadratic form. Nor has [the theta-lift norm identity](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) identified it with a nonnegative norm. Even positivity leaves multiplicities as positive weights: simplicity of zeros and an independent human-proof route still require their own arguments.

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

The seven-packet certificate bounds a finite subspace. How can the remaining directions be expressed as a precise operator problem while retaining the arithmetic signs? The following manual derivation (`ARGUED`) first identifies an obstruction: at any fixed truncation order, the Gamma tail is unbounded on the unit sphere of the seven-packet complement. The length-nine truncated block method discards the positive tail from the whole quadratic form before eliminating blocks of the same operator; retaining the tail gives a separate cell-complement bound for the complete form.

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

**Retaining the Tail's Logarithmic Energy.** The tail's growth admits quantitative bounds. For any integer $J\ge0$, put $a=J+1/2$. For every real $t$,

$$
\log\left(1+\frac{t^2}{a^2}\right)
\le\tau_J(t)\le
\log\left(1+\frac{t^2}{a^2}\right)
 +\frac{2t^2}{a(a^2+t^2)}.
$$

Indeed, $q_t(x)=2t^2/[x(x^2+t^2)]$ is nonnegative and decreasing for $x>0$, and its integral from $a$ to infinity is the displayed logarithm. That integral therefore lies between $\sum_{n\ge0}q_t(a+n)$ and this sum minus its first term. At fixed $J$, these two-sided bounds retain the unbounded growth with $|t|$; they also control the error from increasing $J$ at a fixed frequency.

**The Complete Form on a Cell-Average Complement.** Now write the support interval as $(0,R)$, change the integration interval of $K_\alpha$ to $(0,R)$, and retain in $V$ every signed arithmetic term with $r<R$. Let $P_N$ project onto averages on $N$ equal cells, $Q_N=I-P_N$, and $c=\pi N/R$. For $h\in H_0^1((0,R);\mathbb C)$ with zero integral on every cell, the Robin Green operator's variational formula gives

$$
\begin{aligned}
\mathfrak a_\alpha(g)&=\|g'\|_2^2+\alpha^2\|g\|_2^2
 +\alpha\bigl(|g(0)|^2+|g(R)|^2\bigr),\\
\langle h,K_\alpha h\rangle
 &=\sup_{g\in H^1((0,R);\mathbb C)}
 \left(2\operatorname{Re}\langle h,g\rangle
       -\frac{\mathfrak a_\alpha(g)}{2\alpha}\right)\\
 &\le\frac{2\alpha}{\alpha^2+c^2}\|h\|_2^2.
\end{aligned}
$$

For the last step, use $\langle h,g\rangle=\langle h,Q_Ng\rangle$, cellwise Poincare, and the nonnegative Robin boundary terms to obtain $\mathfrak a_\alpha(g)\ge(\alpha^2+c^2)\|Q_Ng\|_2^2$, then complete the square. Zero cell averages are not assumed to impose a Fourier cutoff. Subtract this bound from $2\|h\|_2^2/\alpha$, sum over finitely many $j$, and pass to the complete Gamma energy by monotone convergence. This yields

$$
\begin{aligned}
\mathcal A(h)&\ge\bigl(a_0+\tau_0(c)\bigr)\|h\|_2^2,\\
\mathcal W_{\rho,5}(h)&\ge
 \bigl(a_0+\tau_0(c)-\nu\bigr)\|h\|_2^2
 \qquad(\|V\|\le\nu).
\end{aligned}
$$

This complete-form estimate gives a strictly positive complement at length ten. Take $R=10$, $N=524288$. The [standalone integer input, complete generator, and rational bounds](https://github.com/the-omega-institute/trureturing-books/issues/4024#issuecomment-7262960045) regenerate all $p^m<e^{10}$: there are $319$ ordinary nonzero terms and three primitive corrections at $25,625,15625$; $316$ filtered candidates have zero trace, and $23^4>e^{10}$. The complete form retains the original signs of all $322$ terms.

For the estimate of $\|V\|$ alone, replace the coefficients by their absolute values to form $V_{\rm abs}$. A positive rational weight on $256$ cells, denoted $w$, satisfies $V_{\rm abs}w\le\nu w$; the generator encloses the possible target cells for both translation directions on each source cell and checks the weight ratios term by term. Integrating the weighted inequality $2|h(u)h(v)|\le|h(u)|^2w(v)/w(u)+|h(v)|^2w(u)/w(v)$ gives the required operator norm bound. Exact rational arithmetic also verifies

$$
\begin{aligned}
\|V\|&\le\frac{79257487}{3125000}<\frac{1269}{50},
 &a_0&>-\frac{103}{50},\\
\tau_0(\pi N/10)&>\frac{559}{20},
 &-\frac{103}{50}+\frac{559}{20}-\frac{1269}{50}
 &=\frac{51}{100}>\frac12.
\end{aligned}
$$

For the Gamma lower bound, take a strict rational lower endpoint for $c$, denoted $c_-$, retain the first $2048$ summands individually, and apply the logarithmic lower bound just proved to the entire remaining tail:

$$
\tau_0(c)\ge
2\sum_{j=0}^{2047}\frac{c_-^2}{\alpha_j(\alpha_j^2+c_-^2)}
 +\log\left(1+\frac{c_-^2}{(2048+1/2)^2}\right)
 >\frac{559}{20}.
$$

Consequently, every nonzero $h\in C_c^\infty((0,10);\mathbb C)$ with zero integral on each of these $524288$ cells satisfies $\mathcal W_{\rho,5}(h)>\|h\|_2^2/2$. This is a complement bound for the complete form; the continuous proof remains a manual derivation (`ARGUED`), and the rational calculation assembles or certifies no huge finite matrix. The finite block and all its coupling to the complement still require control, so positivity on the entire length-ten test class and on arbitrary support has not followed. The fixed truncated operator used in the [cell Schur comparison](appendix-b-cm-schur-inverses.md) requires its own positivity test.

**Arithmetic crossings without a carrier-count loss.** Taking absolute block bounds and summing them incurs a harmonic loss; retaining endpoint phases gives a uniform bound. The following manual derivation (`ARGUED`) controls only the arithmetic blocks between distinct carriers. In $\mathcal H_{10}=L^2((0,10);\mathbb C)$, continue to use $Q_m$ for the preceding fine-cell-average complement projection. Put $N=256$, $m=524288$, $\Delta=10/N$, $t_1=m\pi/5$, choose any finite set $\mathcal P\subset\mathbb Z_{>0}$, and define

$$
\psi_{p,j}(x)=\Delta^{-1/2}\mathbf1_{(j\Delta,(j+1)\Delta)}(x)e^{ipt_1x},
\qquad p\in\mathcal P,\quad0\le j<N.
$$

Each fine cell contains exactly $p$ periods, and each envelope cell exactly $2048p$. These functions are therefore orthonormal, and their synthesis map $U$ is an isometric embedding into $Q_m\mathcal H_{10}$; each carrier has $N$ independently chosen complex coefficients. For $0<r<10$, take the directed translation $T_rf(x)=f(x+r)$ on the original interval, with zero extension outside it. Write $r=(d+\theta)\Delta$, where $0\le d<N$, $0\le\theta<1$, and set $(\mathsf S_dx)_j=x_{j+d}$, taking out-of-range components as zero and $\mathsf S_N=0$. Define

$$
\begin{aligned}
\mathsf H_{pq}&=\begin{cases}(p-q)^{-1},&p\ne q,\\0,&p=q,\end{cases}&
\mathsf Z_r&=\operatorname{diag}_{p\in\mathcal P}(e^{ipt_1r}),\\
\mathsf D_r&=\mathsf S_d-\mathsf S_{d+1},&
\|\mathsf D_r\|&\le2.
\end{aligned}
$$

For $p\ne q$, integrate directly over the intersection of two cells. Every carrier phase is $1$ at every cell endpoint, giving

$$
\langle\psi_{p,i},T_r\psi_{q,j}\rangle
 =\frac{e^{ipt_1r}-e^{iqt_1r}}{i(q-p)\Delta t_1}
   \bigl(\mathbf1_{j=i+d}-\mathbf1_{j=i+d+1}\bigr).
$$

The two possible intersections are the complementary pieces offset by $\theta$; their endpoint phase differences have opposite signs. Cells beyond the right endpoint remain zero, with no periodic wraparound. Thus removing the same-carrier blocks from $U^*T_rU$ gives exactly

$$
\mathsf C_r=\frac{i}{\Delta t_1}
  (\mathsf Z_r\mathsf H-\mathsf H\mathsf Z_r)\otimes\mathsf D_r.
$$

The discrete Hilbert matrix satisfies $\|\mathsf H\|\le\pi$, independently of the size or gaps of $\mathcal P$: in the circle Fourier representation, the multiplier $i(\pi-u)$ for $0<u<2\pi$ has, at every $k\ne0$, Fourier coefficient $1/k$ and has zero constant coefficient. Extend a finite coefficient sequence by zero on the integer lattice, then use Parseval's identity and $|i(\pi-u)|\le\pi$ to obtain the compressed matrix bound. Since $\mathsf Z_r$ is unitary, its commutator has norm at most $2\pi$, so $\|\mathsf C_r\|\le4\pi/(\Delta t_1)$.

Now sum $V_{10}=\frac12\sum_n a_n(T_{r_n}+T_{r_n}^*)$, where $r_n=\log n$, retaining all $322$ signed terms and the primitive corrections at $25,625,15625$. Write $V_{\rm cross}$ for the off-diagonal carrier part of $U^*V_{10}U$. The [complete rational coefficient enumeration](https://gist.github.com/AlyciaBHZ/128e57101be7943fa13a4d341780ece6/5051fd231da40e25f0b2450f50f87ebb727f338d) gives $A=\sum_n|a_n|<97$, hence

$$
\|V_{\rm cross}\|\le\frac{4\pi A}{\Delta t_1}
 =\frac A{1024}<\frac{97}{1024}<\frac1{10}.
$$

This holds for every finite set of positive integer carriers and extends by continuity to the closed span of all positive integer carriers; absolute values enter only this error bound. It does not control same-carrier arithmetic blocks or the complete Gamma coupling, and it does not exhaust $Q_m$. The continuous mixed tail floor, complete residual Gram acceptance and [$17/2$ gap with its finite-rank Schur correction](appendix-b-cm-multilevel-schur.md#sec-ou-appb-cm-signed-residual-certificate) each still require their own proofs.

Returning to length nine, we now complete the exact block decomposition of one bounded truncated operator. The complete-tail estimate above does not automatically provide a complement bound for that truncation.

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

### Affine Inverse Bounds and Unresolved Residuals {#sec-ou-appb-cm-affine-inverse}

After uniform scalar bounds fail for the seven-dimensional projection, a $4096$-cell space can separate the entire infinite complement. [Cell Schur certificates and inverse bounds](appendix-b-cm-schur-inverses.md) give the full reduction: on $\operatorname{ran}Q_N$, $I/2\preceq Q_NLQ_N\preceq33I$, while the sufficient conditions from scalar and affine inverse bounds are rigorously excluded. The quadratic inverse bound and error Gram comparison retain the true second moment and continuous residuals; each finite certificate requires its own precise scope. That page retains all arithmetic signs, primitive corrections and fine-cell error arguments. We next test the missing mixed floor on a richer carrier space before returning to the global target for arbitrary support.

### Carrier Positivity Survives Envelope Refinement {#sec-ou-appb-cm-512-carriers}

A continuous complement bound must cover arbitrary variation within cells. Refining each carrier's independent envelope to $512$ cells excludes a larger class of candidate negative directions than $256$-cell envelopes, while retaining all coupling between carriers. The following is a manual derivation (`ARGUED`), with its finite part supported by the [exact integer program and acceptance receipt](https://gist.github.com/AlyciaBHZ/e0f05523842220e3f37ff61b1115532e/8e5a7f2a88bf428c9e65cb4d8f881f8ef4213711), not a new Lean verification.

In $\mathcal H_{10}=L^2((0,10);\mathbb C)$, put $N=512$, $m=524288$, $\Delta=10/N$, $T=m\pi/5$, $K=4096$, and take

$$
\psi_{p,j}(x)=\Delta^{-1/2}\mathbf1_{(j\Delta,(j+1)\Delta)}(x)e^{ipTx},
\qquad 1\le p\le K,\quad0\le j<N.
$$

Each fine cell contains exactly $p$ periods and each envelope cell exactly $1024p$. These $NK=2097152$ functions are therefore orthonormal, with span $\mathcal S$ contained in $Q_m\mathcal H_{10}$. Each carrier admits an arbitrary independent complex envelope. The finitely many endpoint jumps give an $O(v)$ squared translation increment near zero, still integrable against $1/(2\sinh(v/2))$, so $\mathcal S$ lies in the complete Gamma form domain.

**Uniform acceptance of the signed arithmetic blocks.** Write $V_{10}=\frac12\sum_n a_n(T_{r_n}+T_{r_n}^*)$, where $r_n=\log n$, using zero extension outside the original interval. Retain all $322$ signed terms and the primitive corrections at $25,625,15625$. Put $s_n=\lfloor r_n/\Delta\rfloor$ and $\theta_n=r_n/\Delta-s_n$; the same-carrier compression $V^{pp}$ has positive-distance Toeplitz coefficients

$$
b_{p,d}=\frac12\sum_n a_ne^{ipTr_n}
 \bigl((1-\theta_n)\mathbf1_{d=s_n}+\theta_n\mathbf1_{d=s_n+1}\bigr).
$$

Negative distances take conjugates; the diagonal vanishes because $r_n>\Delta$. Rational intervals enclose each summand's real and imaginary parts before rounding with denominator $D=2^{18}$, with error at most $2/D$ per summand. Each term occupies only two positive-distance diagonals. Including Hermitian reflection, the resulting Hermitian integer matrix $Q_p$ satisfies $\|V^{pp}-Q_p/D\|\le5152/D=161/8192$. Phase powers are recomputed directly every $32$ steps and every rounding error is checked; a long interval recurrence's width is not assumed to guarantee precision.

Set $q_d=(Q_p)_{0d}$, $q_{-d}=\overline{q_d}$, and $B_p=Q_p^2$. Integer convolution gives the first row; the remaining rows follow from the finite-interval identity

$$
(B_p)_{i+1,j+1}-(B_p)_{ij}
 =\overline{q_{i+1}}q_{j+1}-q_{N-1-i}\overline{q_{N-1-j}},
\qquad0\le i,j<N-1.
$$

An infinite Toeplitz symbol cannot discard the endpoint correction on the right. Enclosing moduli upwards with $|u+iv|\le\max(|u|,|v|)+\min(|u|,|v|)/2$ gives a maximum absolute row sum at most $22576849728803/2$ over all $4096$ blocks, with the widest bound at $p=3890$. Since $\|Q_p\|^2=\|B_p\|$, upward-rounded square roots and the coefficient error give

$$
\|V^{pp}\|\le\frac{1682489}{131072}<\frac{257}{20}<13<14
\qquad(1\le p\le4096).
$$

All integer intermediates are bounded before the operations, including $8N(50D)^2=703687441776640000<2^{63}$. Arbitrary-precision direct integer matrix multiplication independently checks the blocks $p=1,3890$. Numerical eigenvalues and quadrature play no role in acceptance.

**Complete cross energy without accumulation in the carrier count.** Let $\mathfrak g$ denote the complete Gamma energy and $G_{\mathcal S}$ its matrix in the displayed orthonormal basis. Write $G_{\mathcal S}=\operatorname{diag}_p(\tau_0(pT)I_N)+E$. Put $\alpha_\ell=\ell+1/2$, $u_\alpha=1-e^{-\alpha\Delta}$, and $z_{pq}(\alpha)=((\alpha-ipT)(\alpha-iqT))^{-1}$. Every endpoint phase is one. Exact integration over same-cell triangles and different-cell rectangles gives

$$
E_0^{pq}=\frac2\Delta\operatorname{Re}\sum_{\ell\ge0}u_\alpha z_{pq}(\alpha),\qquad
E_d^{pq}=-\frac1\Delta\sum_{\ell\ge0}e^{-\alpha(d-1)\Delta}u_\alpha^2z_{pq}(\alpha),\qquad
E_{-d}^{pq}=\overline{E_d^{qp}}.
$$

Here $1\le d<N$, with no truncation of the Gamma sum. Sum the geometric series in both cell-distance directions and split the integral in $\alpha$ at $T\min(p,q)$ and $T\max(p,q)$ to obtain

$$
\|E^{pq}\|\le\frac4\Delta\left(
 \frac1{T^2pq}+\frac{2+|\log(p/q)|}{T\max(p,q)}\right).
$$

Use Schur weights $p^{-1/2}$. Decreasing-function integral comparisons bound the logarithmic term's weighted row sums over $q\le p$ and $q>p$ by $8/T$ each; $\sum_{q\ge1}q^{-3/2}<3$ controls the remaining term. Thus every finite set of positive integer carriers satisfies

$$
\|E\|\le\frac{64}{\Delta T}+\frac{12}{\Delta T^2}
 <\frac1{100}+\frac3{524288000}<\frac1{64}.
$$

The numerical comparison uses only $\pi>25/8$, so $\Delta T=2048\pi>6400$ and $T>327680$. The arithmetic crossing also remains. Let $\mathsf H_{pq}=1/(p-q)$ for $p\ne q$, with zero diagonal, and $\mathsf Z_r=\operatorname{diag}_p(e^{ipTr})$. For $r=(d+\theta)\Delta$, put $(\mathsf S_dx)_j=x_{j+d}$ with out-of-range components zero, giving a cell shift without wraparound. The off-carrier part of a directed translation is exactly

$$
\mathsf C_r=\frac{i}{\Delta T}
 (\mathsf Z_r\mathsf H-\mathsf H\mathsf Z_r)
 \otimes(\mathsf S_d-\mathsf S_{d+1}).
$$

Direct integration gives opposite endpoint phase differences on the two intersecting subcells. The discrete Hilbert matrix has multiplier $i(\pi-u)$ in the circle Fourier representation, so $\|\mathsf H\|\le\pi$. Its commutator with a unitary diagonal matrix has norm at most $2\pi$, and the shift difference has norm at most two. Complete coefficient enumeration gives $A=\sum_n|a_n|<97$, hence the entire arithmetic off-carrier operator satisfies

$$
\|V_{\rm cross}\|\le\frac{4\pi A}{\Delta T}
 =\frac A{512}<\frac{97}{512}<\frac15.
$$

Absolute values enter only the error bound; the same-carrier blocks retain the original signs. The complete Gamma scalar satisfies $\tau_0(pT)\ge\tau_0(T)>2933/100$. Finite acceptance retains the first $2048$ summands individually and includes the remaining infinite tail's lower bound $\log(1+T^2/(2048+1/2)^2)$. Thus every nonzero $h\in\mathcal S$ satisfies

$$
\frac{\mathfrak g(h)/2+\langle h,V_{10}h\rangle}{\|h\|^2}
 >\frac{2933}{200}-\frac{257}{20}-\frac1{128}-\frac15
 =\frac{5143}{3200}>\frac85.
$$

The coarser $256$-cell envelope space retains a stronger floor. Its [complete integer certificate](https://gist.github.com/AlyciaBHZ/128e57101be7943fa13a4d341780ece6/5051fd231da40e25f0b2450f50f87ebb727f338d) gives, for the same $1\le p\le4096$, the bound $\|V^{pp}\|\le98823/8192<121/10$. Doubling the cell width reduces the preceding complete Gamma error and arithmetic crossing bounds below $1/128$ and $1/10$, respectively. Thus, in this $1048576$-dimensional space, every nonzero $h$ satisfies

$$
\frac{\mathfrak g(h)/2+\langle h,V_{10}h\rangle}{\|h\|^2}
 >\frac{2933}{200}-\frac{121}{10}-\frac1{256}-\frac1{10}
 =\frac{15751}{6400}>2.
$$

These bounds cover every complex linear combination in the specified carrier spaces, including all cross terms. They still do not exhaust $Q_m$: envelopes vary only on finitely many coarse cells and carriers are restricted to the listed positive integers. The full continuous mixed tail floor, actual complete residual Gram acceptance, and the $17/2$ gap retaining its finite-rank Schur correction remain unresolved. This independent CM positivity route does not extend the [scope of the compact Dirichlet GRH proof or the Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge), or prove general Hecke, Dedekind or Artin GRH, or zero simplicity.

### The Signed Integer Carrier Closure and Its Missing Directions {#sec-ou-appb-cm-positive-carrier-closure}

Adding negative carriers requires more than conjugating the positive-carrier result: the two signs retain complete Gamma coupling. The following manual derivation (`ARGUED`) controls that coupling before letting the carrier count tend to infinity. Keep the preceding $N=512$, $m=524288$, $\Delta=10/N$, $T=m\pi/5$ and $\psi_{p,j}$, but now take $p\in\mathbb Z\setminus\{0\}$. These functions remain orthonormal with zero mean on every fine cell. Write $U$ for their isometric synthesis map and $\mathcal S_{\pm}\subset Q_m\mathcal H_{10}$ for their closed span; every carrier has an arbitrary independent complex $512$-cell envelope.

**Opposite-sign Gamma blocks.** The preceding complete triangle and rectangle formulas remain valid for all nonzero signed $p,q$. In particular, for $p\ne q$ their contribution to $K_\alpha$ from the two same-cell triangles is $-2\operatorname{Re}(u_\alpha z_{pq}(\alpha))/\Delta$, including when $q=-p$. The absolute bound uses only

$$
|z_{pq}(\alpha)|=
 \frac1{\sqrt{(\alpha^2+p^2T^2)(\alpha^2+q^2T^2)}}.
$$

Thus the preceding block bound applies with $|p|,|q|$ in place of $p,q$. With Schur weights $|p|^{-1/2}$, every absolute frequency occurs twice, doubling the row budget. For every finite signed carrier set and every Gamma partial sum,

$$
\|E\|\le\varepsilon_{\pm}
 :=\frac{128}{\Delta T}+\frac{24}{\Delta T^2}
 <\frac1{50}+\frac3{262144000}<\frac1{32},
\qquad
G=\operatorname{diag}_{p\ne0}(\tau_0(|p|T)I_N)+E.
$$

The numerical comparison uses only $\pi>25/8$. For partial sums, the diagonal entries also use the corresponding partial sums, with the same error constant.

**The arithmetic budget does not double.** Regard the preceding $\mathsf H$ as the compression to $\mathbb Z\setminus\{0\}$ of the discrete Hilbert transform on all integers. Its norm remains $\|\mathsf H\|\le\pi$. The same endpoint-phase commutator formula gives $\|V_{\rm cross}\|<97/512<1/5$, including opposite-sign crossings. Since $V_{10}$ is real, $V^{-p,-p}=\overline{V^{pp}}$, so for $1\le|p|\le4096$ the bound $\|V^{pp}\|<257/20$ remains valid; for higher carriers use the complete bound $\|V_{10}\|<1269/50$. All $322$ signed terms and the primitive corrections at $25,625,15625$ remain.

**Complete Gamma growth at high carriers.** For $|p|\ge4097$, we have $|p|T>s_0=4097\cdot327680=1342504960$. Retain the first $64$ terms and an integral lower bound for the complete remaining tail:

$$
\tau_0(|p|T)>
 \sum_{\ell=0}^{63}\frac{2s_0^2}{\alpha_\ell(\alpha_\ell^2+s_0^2)}
 +\log\left(1+\frac{4s_0^2}{129^2}\right)
 >\frac{3061}{250}+\frac{16851}{500}
 =\frac{22973}{500}>\frac{4593}{100}.
$$

Both rational lower bounds are directly reproducible. Put $x=1+4s_0^2/129^2$, $y=x/2^{48}\in(1,2)$ and $\ell_{12}(w)=2\sum_{k=0}^{11}w^{2k+1}/(2k+1)$. The finite rational sum exceeds $3061/250$, while the positive logarithm series gives $\log x>48\ell_{12}(1/3)+\ell_{12}((y-1)/(y+1))>16851/500$.

**The exact form domain in the closure.** Let $\mathfrak g_J$ retain the first $J$ nonnegative Gamma terms, and put

$$
d_J(p)=2\sum_{\ell<J}
 \frac{(pT)^2}{\alpha_\ell(\alpha_\ell^2+(pT)^2)}.
$$

For fixed $J$, both the form and diagonal operator are bounded, so density of finite sequences extends the same error estimate to every $c\in\ell^2(\mathbb Z\setminus\{0\};\mathbb C^N)$:

$$
\left|\mathfrak g_J(Uc)-\sum_{p\ne0}d_J(p)\|c_p\|^2\right|
 \le\varepsilon_{\pm}\|c\|^2,
\qquad
Uc\in\operatorname{Dom}\mathfrak g
 \iff\sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty.
$$

The equivalence follows by monotone convergence of the two nonnegative energies. A carrier cutoff's remainder has Gamma energy at most its weighted tail sum plus $\varepsilon_{\pm}$ times its squared norm, both tending to zero. Thus finite carrier combinations form a core for this restricted form; convergence in $L^2$ alone has not been used to extend an unbounded energy.

Low carriers retain $\tau_0(T)>2933/100$; high carriers use the growth bound just proved. Subtracting the complete Gamma and arithmetic crossing budgets gives, for every nonzero $h\in\mathcal S_{\pm}\cap\operatorname{Dom}\mathfrak g$,

$$
\frac{\mathfrak g(h)/2+\langle h,V_{10}h\rangle}{\|h\|^2}
 >\min\left\{\frac{2933}{200}-\frac{257}{20},
              \frac{4593}{200}-\frac{1269}{50}\right\}
  -\frac1{64}-\frac15
 =-\frac{4209}{1600}>-\frac{53}{20}>-\frac{121}{40}.
$$

Restricting to positive carriers halves the Schur row budget, restoring the complete Gamma error $64/(\Delta T)+12/(\Delta T^2)<1/64$. The same form-domain argument therefore retains the stronger positive-carrier bound

$$
\frac{\mathfrak g(h)/2+\langle h,V_{10}h\rangle}{\|h\|^2}
 >-\frac{8393}{3200}>-\frac{21}{8}
 \qquad(0\ne h\in\mathcal S_+\cap\operatorname{Dom}\mathfrak g),
$$

where $\mathcal S_+$ is the closed span using only $p>0$.

**Resolve the fine-cell phase before taking the closure.** The missing directions have an exact coordinate system. Put $M=1024$, $h=10/m$, $w_s=e^{2\pi is/M}$, and write $x=(jM+k)h+u$, with $0\le k<M$ and $0<u<h$. Define

$$
\begin{aligned}
\psi_{s,p,j}(x)&=\Delta^{-1/2}\mathbf1_{(j\Delta,(j+1)\Delta)}(x)
 w_s^ke^{ipTx},\\
(F_sz)_{jM+k}&=M^{-1/2}w_s^kz_j,
\qquad p\in\mathbb Z\setminus\{0\}.
\end{aligned}
$$

The nonzero integer Fourier modes form an orthonormal basis of each fine cell's zero-mean space; the finite Fourier transform in $k$ is unitary. Taking all $0\le s<M$ therefore exhausts $Q_m\mathcal H_{10}$. The preceding closure is exactly $s=0$. Take either $S=\{0,1\}$ or the balanced set $S=\{-1,0,1\}$, with independent complex envelopes and all coupling. Write $\mathcal S_S$ for its closed span, also denoted $\mathcal S_{01}$ and $\mathcal S_{\rm bal}$, respectively. Negative sector indices are interpreted modulo $M$.

**The complete signed matching-carrier blocks.** Let $\mathsf S_d$ shift the fine-cell coordinates without wraparound, put $F=(F_s)_{s\in S}$ and $B_d=F^*\mathsf S_dF$, with blocks $B_d^{st}=F_s^*\mathsf S_dF_t$. For $d=aM+b$, $0\le b<M$, direct finite summation gives

$$
B_d^{st}=\frac{w_t^b}{M}\left[
 \sum_{k=0}^{M-b-1}(w_t/w_s)^k\mathsf S_a
 +\sum_{k=M-b}^{M-1}(w_t/w_s)^k\mathsf S_{a+1}\right],
$$

where the shifts on the right act on the $N$ envelope cells with zero extension. For $r=(d+\theta)h$, $0\le\theta<1$, exact integration gives the directed translation blocks

$$
(T_r)_{s,p;t,q}=\begin{cases}
 e^{ipTr}[(1-\theta)B_d^{st}+\theta B_{d+1}^{st}],&p=q,\\
 \displaystyle\frac{i(e^{ipTr}-e^{iqTr})}{2\pi(p-q)}
 (B_d^{st}-B_{d+1}^{st}),&p\ne q.
\end{cases}
$$

Matching-carrier coupling stays in the complete Hermitian block $V^{pp}$. The [two-sector integer certificate](https://gist.github.com/AlyciaBHZ/2909a08b3efd0c48b7e1ef2b78a8ee1f/d0155d062bec659d6b572799ae333cf108e395e5) proves, for every $1\le|p|\le8192$, that the $1024$-dimensional block norm is at most $7797869/524288<31/2$, checking both carrier signs separately. The [balanced three-sector integer certificate](https://gist.github.com/AlyciaBHZ/b1eee8a4e55582649fbbd1434b9496c3/f194b84caf07801f1c779ce415e784ddacbe6291) retains all sector coupling, arithmetic signs and primitive corrections and proves, for every $1\le p\le8192$, that the $1536$-dimensional block norm is at most $8419263/524288<82/5$. Complex conjugation sends $(s,p)$ to $(-s,-p)$; the balanced set is closed under this map, so its positive-carrier certificates also cover negative carriers. Both programs round phases and complex weights with $W=2^{25}$ and coefficients with $D=2^{20}$. Each complex summand's error is at most $200/W+2/D$; each row involves at most two lags per term, $|S|$ target sectors and Hermitian reflection. The two-sector total operator error is at most $5313/262144<1/40$; the three-sector error is at most $12\cdot322(200/W+2/D)=15939/524288<1/25$.

Order the sector coordinates together in each envelope cell. For the rounded block coefficients $q_{-d}=q_d^*$ and $Q_{ij}=q_{j-i}$, integer convolution gives the first row of $Q^2$. All other entries use the exact noncommutative recurrence

$$
(Q^2)_{i+1,j+1}-(Q^2)_{ij}
 =q_{-(i+1)}q_{j+1}-q_{N-1-i}q_{-(N-1-j)}.
$$

The order of the $2\times2$ or $3\times3$ products and both endpoint terms remain. The two-sector certificate bounds the modulus of an entry $a+ib$ by $\max(|a|,|b|)+\min(|a|,|b|)/2$. For three sectors, put $x=\max(|a|,|b|)$ and $y=\min(|a|,|b|)$ and use the tighter rational bound

$$
|a+ib|\le U(x,y):=\begin{cases}
x+y/5,&12y\le5x,\\
7x/8+y/2,&5x<12y,\ 4y\le3x,\\
(53x+46y)/70,&3x<4y.
\end{cases}
$$

These are chord bounds for the convex function $\sqrt{1+t^2}$ at $t=0,5/12,3/4,1$, with the final endpoint enclosed above by $99/70>\sqrt2$. Upward-rounded full scalar row sums and integer square roots certify the norm. Before arithmetic, $|q_d|$ component bounds below $50D$ give $128N^2(50D)^2<2^{100}$ for all intermediates in signed $128$-bit arithmetic. Arbitrary-precision direct multiplication independently checks interior and endpoint entries in both certificates; for three sectors it checks $p=1,3890,8192$. No numerical eigenvalue or infinite Toeplitz symbol enters acceptance.

**The exact boundary symbol controls both complete cross budgets.** Work first with the balanced triple; compression to $S=\{0,1\}$ can only decrease the norm. Embed the finite zero-extended shifts in bilateral envelope shifts, with Fourier variable $|z|=1$. Set $W=\operatorname{diag}(w_s)$, $D=I-W$ and $J=\mathbf1\mathbf1^*$. Put $C_b(s,t)=M^{-1}\sum_{k=0}^{b-1}(w_t/w_s)^k$ for $0\le b<M$. For $d=aM+b$, direct finite summation gives

$$
\begin{aligned}
B_d(z)-B_{d+1}(z)&=z^aW^bH_b(z),\\
H_b(z)&=D+(1-z)K_b,\qquad K_b=WJ/M-C_bD.
\end{aligned}
$$

The identity $WC_{b+1}-C_b=WJ/M-C_bD$ includes the carry at $b=M-1$, where $C_M=I$. The original finite operator is an orthogonal compression of this bilateral operator, retaining both outer endpoints. The matrix $C_b$ compresses the projection onto the first $b$ rows of the unitary Fourier transform, so $0\preceq C_b\preceq I$ and $\|K_b\|\le3/M+\|D\|<65/7168$. Thus $H_b(e^{i\theta})$ is Lipschitz in angle with constant $65/7168$.

The [rational interval program and complete acceptance receipts](https://gist.github.com/AlyciaBHZ/1030b14240b3c4d61cd6c4a5ba92ca8d/9c2765a616c60af78303f428b44a335dadea5dea) certify three strictly positive leading principal minors for all $1024\cdot64=65536$ matrices $(19/2000)^2I-H_b(e^{2\pi ij/64})^*H_b(e^{2\pi ij/64}),\quad(0\le j<64)$. Sylvester's criterion gives norm strictly below $19/2000$ on the grid; every angle lies within $\pi/64$ of it. Combining the bilateral Fourier norm and finite compression gives

$$
\begin{aligned}
\kappa_S:=\sup_d\|B_d-B_{d+1}\|&<\frac{19}{2000}+\frac{22}{7\cdot64}\frac{65}{7168}\\
 &<\frac1{100}.
\end{aligned}
$$

The arithmetic bound $\|V_{\mathrm{off}\ p}\|\le A\kappa_S<97/100$ follows from the full-integer Hilbert commutator above, including opposite signs; all matching-carrier sector coupling remains covered by the unchanged $V^{pp}$ certificates. This is a manual derivation (`ARGUED`), not Lean verification.

For the complete Gamma form set $\rho=e^{-\alpha h}$, $u_\alpha=1-\rho$, $Z_-=((\alpha-ipT)(\alpha-iqT))^{-1}$ and

$$
\begin{aligned}
R_\rho&=(I-\mathsf S_1)(I-\rho\mathsf S_1)^{-1}
 =\sum_{d=0}^{m-1}\rho^d(\mathsf S_d-\mathsf S_{d+1}),\\
E_\alpha^{pq}&=\frac{u_\alpha}{h}
 \left[Z_-F^*R_\rho F+\overline{Z_-}F^*R_\rho^*F\right],
\qquad \|F^*R_\rho F\|\le\kappa_S/u_\alpha.
\end{aligned}
$$

Here $\mathsf S_m=0$. Exact fine-cell triangular integration gives diagonal error $u_\alpha(Z_-+\overline{Z_-})/h$ and positive-distance error $-u_\alpha^2\rho^{d-1}Z_-/h$; these are precisely the displayed resolvent coefficients before compression. Thus no Gamma term or boundary is dropped. The same absolute-frequency comparison and signed Schur weights as above give, uniformly for every partial Gamma form and its corresponding partial diagonal $D_J$,

$$
\|G_J-D_J\|\le\kappa_S\left(\frac{64}{hT}+\frac{12}{hT^2}\right)
 <\varepsilon:=\frac1{100}\left(\frac{256}{25}+\frac3{512000}\right)
 =\frac{5242883}{51200000}<\frac18.
$$

This compares finite partial forms with finite partial diagonals. The preceding monotone argument identifies the exact form domain in $\mathcal S_S$ as $\sum_{s\in S}\sum_{p\ne0}\tau_0(|p|T)\|c_{s,p}\|^2<\infty$ and makes finite carrier sums a form core.

For $|p|\ge8193$, use the lower endpoint $8193\cdot327680$. The first $64$ positive Gamma terms and the complete logarithmic tail give $\tau_0(|p|T)>473/10$; the positive twelve-term logarithm series certifies this rational comparison. Combining the complete Gamma error, certified arithmetic blocks and off-carrier budget gives the manual bound for every $0\ne f\in\mathcal S_{\rm bal}\cap\operatorname{Dom}\mathfrak g$:

$$
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
 >\min\left\{\frac{2933}{200}-\frac{82}{5},
              \frac{473}{20}-\frac{1269}{50}\right\}
 -\frac\varepsilon2-\frac{97}{100}
 =-\frac{282234883}{102400000}>-\frac{61977}{22400}>-\frac{121}{40}.
$$

Restriction to $\mathcal S_{01}$ gives the same stronger lower bound. The $1021$ phase sectors outside the balanced triple contain actual continuous tail directions; a basis vector with $s=2$ is orthogonal to $\mathcal S_{\rm bal}$. The [complete five-sector mixed bound](appendix-b-cm-five-sector.md) includes $s=\pm2$ and all its coupling; the full continuous mixed floor still needs the remaining directions and couplings between the spaces. Complete residual Gram acceptance and the $17/2$ gap retaining its finite-rank Schur correction also remain unresolved. The [scope of compact Dirichlet GRH and the Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) is unchanged; general Dedekind, Hecke and Artin GRH and zero simplicity retain their separate open status.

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
