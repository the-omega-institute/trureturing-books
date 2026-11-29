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
