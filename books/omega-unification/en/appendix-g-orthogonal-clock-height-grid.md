# Fixed-length short prime intervals and dyadic replay {#sec-ou-orthogonal-clock-height-grid}

For any fixed positive interval-length parameter, centered local variance estimates on an increasing unbounded height grid with bounded successive ratios suffice for the existing all-height dyadic replay criterion, under the frozen classical RH premise. This applies both to multiplicative intervals and to intervals whose additive physical length is fixed near each observation center. The proof observes at a bounded larger height, where the box multiplier has a uniformly bounded inverse on the target reading's frequency band. We also retain the finite-family inverse at one height and its common-zero obstruction: on the actual prime support, a positive reweighting can be asymptotically invisible to the resonant observations along one height sequence while the difference of the two reading vectors has nonzero normalized first and second absolute moments. A separate positive-measure construction gives a genuine counterexample to same-height recovery from resonant variance bounds.

The question is which local short-interval estimates suffice for the sparse, exact von Mangoldt-weighted windows in the dyadic prime-window appendix. The new sufficient criterion requires one fixed length, at every height of any grid with bounded successive ratios; its conclusion holds through all real heights. Moving the observation height shrinks the effective box length in the target coordinate, so a resonance at one height does not obstruct this varying-height argument. The smoothing, replay interpretation, and the controlled low bands come from the pinned source. [Dyadic prime-window appendix](https://github.com/the-omega-institute/trureturing-books/blob/765d8f7bc5a6955f3512472d4558acf23633f34a/books/omega-unification/en/appendix-g-orthogonal-clock-dyadic-prime-windows.md#thm-ou-dyadic-additive-prime-windows).

Box zeros and the use of several box channels are familiar from periodic and multichannel deconvolution. Here the inverse is needed only on a fixed compact real-frequency band. We localize it against a Chebyshev discrepancy, compare observation heights and low-band cutoffs, and realize a same-height undetected frequency by reweighting actual primes [Johnstone–Raimondo](https://doi.org/10.1214/009053604000000391) · [Pensky–Sapatinas](https://doi.org/10.1214/11-ejs597).

## Setup and the fixed-length criterion

Write $L=\log T$, $K=K_T=L^2$, and $k(y)=\sin y/y$, with $k(0)=1$. Fix an even nonnegative Schwartz function $\phi$ of integral one with smooth Fourier transform supported on $[-1,1]$. Set
$$
\phi_K(y)=K\phi(Ky),\qquad F_K=\mathbf1_{[0,1]}*\phi_K,
\qquad \Theta_K=\widehat{F_Kk},\qquad w_K(u)=\Theta_K(u/(2\pi)),
$$
where the hat uses $e^{-2\pi izy}$. The centers are $X=2^j$, $j\ge1$.

The analytic inverse first applies to a positive locally finite measure $\mu$ on $[1,\infty)$ satisfying
$$
G_\mu(x)=\mu([1,x])-x=O_\mu(\sqrt{x}\log^2(2x)).
\tag{1}
$$
For the arithmetic application we always use the exact measure
$$
d\psi=\sum_{m\ge2}\Lambda(m)\delta_m,\qquad
\Lambda(p^r)=\log p\quad(r\ge1),\qquad \Lambda(m)=0\text{ otherwise}.
$$
It satisfies (1) under the frozen classical RH premise by the von Koch bound [Ford–Soundararajan–Zaharescu, remarks following (1.7)](https://arxiv.org/html/0805.2745v3#S1.p7.2).

Define the signed additive reading by subtracting the smooth density and removing the atom at its center.
$$
C_T^\mu(X)=X^{-1/2}\int w_K(T(x-X)/X)\,(d\mu(x)-dx)
          -X^{-1/2}\mu(\{X\})w_K(0).
\tag{2}
$$
The kernel is supported in $|T(x-X)/X|\le2\pi K+1$, hence in $x>1$ for large $T$. Its smooth integral is exactly $2\pi\sqrt X\,F_K(0)/T$. For $d\psi$, the center weight is $\Lambda(2^j)=\log2$, so (2) is precisely the source appendix's additive reading, with every proper prime-power weight retained. The full measure $\mu$ is positive. The integrator $d\mu-dx$ and the difference of two positive measures may be signed.

For an observation height $S$ put $L_S=\log S$ and
$$
I_{S,X}=[Xe^{-L_S^{-2}},Xe^{L_S^{-2}}].
$$
For a finite nonempty family $\mathcal E\subset(0,\infty)$ define the multiplicative observation
$$
Q_S^\mu(X;\mathcal E)
=\frac{S}{X^2}\sum_{\ell\in\mathcal E}
  \int_{I_{S,X}}|G_\mu(e^{\ell/S}x)-G_\mu(x)|^2dx.
\tag{3}
$$
For a single fixed parameter $\ell>0$, also define the additive observation
$$
V_S^\mu(X;\ell)
=\frac{S}{X^2}\int_{I_{S,X}}
 |G_\mu(x+h)-G_\mu(x)|^2dx,
\qquad h=\frac{\ell X}{S}.
\tag{4}
$$
Here $h=\ell X/S$ stays fixed as $x$ ranges near the center $X$. The smooth interval mass is exactly $(e^{\ell/S}-1)x$ in (3) and $h$ in (4).

Let
$$
\begin{aligned}
M_T&=\left\lfloor\frac{2L+\log L-3\log\log L}{\log2}\right\rfloor,\\
J_T&=\left\lfloor\frac{2L+2\log L-3\log\log L}{\log2}\right\rfloor,
\qquad D_2(T)=M_T,\quad D_1(T)=J_T.
\end{aligned}
\tag{5}
$$
The source appendix identifies the all-height criterion
$$
\frac1{\log T}\sum_{1\le j\le A\log T}|C_T^{d\psi}(2^j)|^q\longrightarrow0
\quad\text{for every fixed }A\ge1
\tag{6}
$$
with its prime-window criterion for $q=1,2$. For $q=2$ this is the mean-square criterion equivalent to the zero-pair Fejér criterion; for $q=1$ it is the sufficient absolute first-moment criterion for replay. In each case the source proves the equivalent tail criterion starting at $D_q(T)$, restoring the already controlled point contribution as in its local-average comparison. These are statements for the exact weights under the frozen RH premise [Dyadic prime-window appendix, proven bands, first-moment criterion, and additive-window theorem](https://github.com/the-omega-institute/trureturing-books/blob/765d8f7bc5a6955f3512472d4558acf23633f34a/books/omega-unification/en/appendix-g-orthogonal-clock-dyadic-prime-windows.md).

::: {.theorem #thm-ou-dyadic-fixed-length-height-grid title="One length on a height grid" status="written-proof" proof="pf-ou-dyadic-fixed-length-height-grid" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4862"}

Assume the frozen classical RH premise. Fix $\ell>0$ and any increasing unbounded sequence $(S_n)$ with
$$
\sup_n\frac{S_{n+1}}{S_n}=B<\infty.
\tag{7}
$$
For $q=1$ or $q=2$, suppose that for every fixed $A\ge1$,
$$
\frac1{\log S_n}
\sum_{D_q(S_n)<j\le A\log S_n}
  V_{S_n}^{d\psi}(2^j;\ell)^{q/2}\longrightarrow0.
\tag{8}
$$
Then (6) holds through all real $T\to\infty$. The same implication holds with $Q_{S_n}^{d\psi}(2^j;\{\ell\})$ in place of $V_{S_n}^{d\psi}(2^j;\ell)$. Thus a vanishing centered variance average gives the all-height mean-square replay criterion; a vanishing average of its square root, starting at $J_{S_n}$, gives the sufficient first-moment criterion. There is no upper restriction on the fixed positive parameter $\ell$. Sums over empty bands are zero; the substantive upper multiples satisfy $A>2/\log2$. The $q=2$ hypothesis also implies the $q=1$ hypothesis by Cauchy–Schwarz, since $J_S\ge M_S$ and each band has $O_A(\log S)$ indices.

:::

::: {.proof #pf-ou-dyadic-fixed-length-height-grid}

## Recovery when the box multipliers have no common zero

**Inverse estimate.** Suppose there is no $y\in(0,1]$ such that $y\ell\in 2\pi\mathbb Z$ for every $\ell\in\mathcal E$. For any fixed $A\ge 1$, uniformly for integers $1\le j\le A L$ and $X=2^j$,
$$
\left|C_T^\mu(X)+\frac{\mu(\{X\})w_K(0)}{\sqrt X}\right|
\ll_{\mu,A,\phi,\mathcal E}
  Q_T^\mu(X;\mathcal E)^{1/2}+\frac{L^2 K^2}{T}+L^2K^{-3}.
$$
For the actual weights, it therefore suffices that the sum of $Q_T^{d\psi}(2^j;\mathcal E)$ divided by $L$ tends to zero over the high band $M_T<j\le A L$ for each fixed $A$, with $M_T$ as in the source appendix. This supplies the mean-square criterion and, by Cauchy–Schwarz, the sufficient first-moment replay criterion.

**Proof.** In the rest of the proof use the angular transform $\mathcal F f(y)=\int f(u)e^{-iyu}du$. Then $\mathcal F w_K(y)=2\pi F_K(-y)k(-y)$. The support of $w_K$ lies in $|u|\le 2\pi K+1$, because multiplication of $F_K(y)$ by $k(y)=\frac12\int_{-1}^1 e^{ivy}dv$ enlarges the original transform support by $1/(2\pi)$. For $r=0,1,2$, an integration by parts in $y$ gives
$$
|w_K^{(r)}(u)|\ll_\phi(1+|u|)^{-1}.
$$
Indeed the $L^1$ norms of $y^rF_K k$ and its first derivative are uniformly bounded by the bounded moments of $\phi_K$ and its translate, the formula $F_K'(y)=\phi_K(y)-\phi_K(y-1)$, and the boundedness of $k,k'$. In particular, $\|w_K\|_2\ll_\phi1$ and $\|w_K'\|_1\ll_\phi\log(2K)$.

For each $\ell\in\mathcal E$ let $b_\ell=\mathbf1_{[0,\ell]}$. Its angular transform is
$$
\mathcal F b_\ell(y)=\ell e^{-iy\ell/2}k(y\ell/2).
$$
By hypothesis the continuous sum $\sum_{\ell\in\mathcal E}|\mathcal F b_\ell|^2$ is bounded below on $[-1,0]$. It is positive at zero since all lengths are positive. By compactness it is bounded below on some open neighborhood of that band. Choose a smooth compactly supported $\chi$ inside this neighborhood, equal to one near $[-1,0]$. Define the Schwartz functions $h_\ell$ by
$$
\mathcal F h_\ell(y)=
\frac{\chi(y)\overline{\mathcal F b_\ell(y)}}{\sum_{\ell'\in\mathcal E}|\mathcal F b_{\ell'}(y)|^2},
$$
extended by zero off the support of $\chi$. Thus $\sum_\ell\mathcal F(h_\ell*b_\ell)=\chi$.

Let $h_{\ell,K}$ be $h_\ell$ multiplied by a smooth cutoff equal to one for $|u|\le K/2$ and zero for $|u|\ge K$. Put $\varphi_{\ell,K}=w_K*h_{\ell,K}$ and $R_K=w_K-\sum_\ell\varphi_{\ell,K}*b_\ell$. These functions have support in $|u|\ll_{\mathcal E}K$, and $\|\varphi_{\ell,K}\|_2\ll_{\phi,\mathcal E}1$ by Young's inequality. For every fixed $N$,
$$
\|R_K'\|_1\ll_{\phi,\mathcal E,N}K^{-N}.
$$
To see this, first omit the cutoffs of $h_\ell$. The residual multiplier is $(1-\chi(y))2\pi F_K(-y)k(-y)$. On its support, $-y$ has fixed positive distance from $[0,1]$, so every fixed derivative of $F_K(-y)$ is $O_{\phi,\chi,N}(K^{-N}(1+|y|)^{-N})$. This follows by differentiating $\int_0^1K\phi(K(-y-s))ds$ and using Schwartz decay with a higher exponent. The derivative of the inverse transform has $L^1$ norm $O_N(K^{-N})$ by multiplying the multiplier by $iy$ and integrating by parts twice in $y$ for $|u|\ge1$. The omitted tails of $h_\ell$ contribute at most $\|w'_K\|_1\sum_\ell\ell\|h_\ell-h_{\ell,K}\|_1$, which is also $O_N(K^{-N})$.

To apply the convolution identity, use $u=T\log(x/X)$ and write $d\nu_X(u)=X^{-1/2}dG_\mu(Xe^{u/T})$. Its right-continuous primitive $H(u)=X^{-1/2}G_\mu(Xe^{u/T})$ has absolute value $O_{\mu,A}(L^2)$ on the common compact support. Stieltjes integration by parts bounds $|\int R_K\,d\nu_X|$ by $O_{\mu,A,\phi,\mathcal E}(L^2K^{-3})$. Fubini on the compact support gives
$$
\int (\varphi_{\ell,K}*b_\ell)(v)d\nu_X(v)
=\int \varphi_{\ell,K}(u)\,\nu_X((u,u+\ell])du .
$$
The half-open endpoints agree after integration in $u$, even in the presence of atoms. By Cauchy–Schwarz this is bounded by $\|\varphi_{\ell,K}\|_2$ times the $L^2(du)$ norm of the increment on its support. Changing back to $x$, the increment square integral becomes $T/X$ times the corresponding integral in $dx/x$. The support lies in $I_{T,X}$ since $K/T=o(L^{-2})$, and $x\asymp X$ there. Summing the finite set of lengths gives the asserted $Q_T^\mu(X;\mathcal E)^{1/2}$ bound for $\int w_K\,d\nu_X$.

The additive kernel in the definition of $C_T^\mu(X)$ has argument $z(u)=T(e^{u/T}-1)$. Both $w_K(z(u))$ and $w_K(u)$ are supported in $|u|\ll K$. On that support, $|z(u)-u|\ll u^2/T$, $|z'(u)-1|\ll |u|/T$, and $1+|u|$ and $1+|v|$ are comparable for every $v$ between $u$ and $z(u)$. The derivative estimates for $w_K$ give
$$
\left\|\frac{d}{du}\big(w_K(z(u))-w_K(u)\big)\right\|_1
\ll_\phi K^2/T .
$$
Pairing this difference with $d\nu_X$ by parts proves the comparison, with both center kernels equal at zero. For actual weights the central atom term tends to zero on the high band, and both error terms tend to zero. Squaring, averaging, and restoring the earlier controlled band give the claimed mean-square implication. ∎

One length in $(0,2\pi)$ meets the condition. A pair with irrational length ratio also meets it. The support estimate for $\varphi_{\ell,K}$ shows that, at the same height, a centered logarithmic interval of radius $(2\pi+2)K/T$ already suffices in $Q_T^\mu$. The wider interval $I_{T,X}$ will also contain the inverse kernels when the observation height is changed by a bounded factor.

## Changing the observation height

The constants in the inverse can be chosen uniformly when a single box length ranges in a compact subinterval $[a_-,a_+]\subset(0,2\pi)$. Indeed, for $b_a=\mathbf1_{[0,a]}$, the first nonzero zeros of $\mathcal F b_a$ have absolute value $2\pi/a\ge2\pi/a_+>1$. There is therefore one smooth compactly supported cutoff $\chi$, equal to one near $[-1,0]$, on whose support $|\mathcal F b_a|$ has a positive lower bound for every $a\in[a_-,a_+]$. In the preceding construction take
$$
\mathcal F h_a(y)=\frac{\chi(y)}{\mathcal F b_a(y)}.
\tag{9}
$$
Every fixed derivative in $y$ is bounded uniformly in $a$, since $(a,y)$ ranges over a compact set with nonzero denominator. Integration by parts gives uniform Schwartz seminorms of $h_a$. Consequently the bounds on $\|w_K*h_{a,K}\|_2$ and $\|R_K'\|_1$, including arbitrary inverse powers of $K$ in the latter, are uniform in $a$.

Fix constants $1<c\le C_0<\infty$, take $cT\le S\le C_0T$, and suppose $\ell/c<2\pi$. In the logarithmic target coordinate $u=T\log(x/X)$ the observed multiplicative interval has length
$$
a=\frac{\ell T}{S}\in[\ell/C_0,\ell/c]\subset(0,2\pi).
$$
Apply (9), with target smoothing $K_T$ throughout. The increment square integral is
$$
\begin{aligned}
\int|\nu_X((u,u+a])|^2du
&=\frac{T}{X}\int
 |G_\mu(e^{\ell/S}x)-G_\mu(x)|^2\frac{dx}{x}\\
&\ll \frac{T}{X^2}\int_{I_{S,X}}
 |G_\mu(e^{\ell/S}x)-G_\mu(x)|^2dx
 =\frac{T}{S}Q_S^\mu(X;\{\ell\}),
\end{aligned}
\tag{10}
$$
where the first integral is over the starting-coordinate support of the inverse kernel and $\nu_X$ is as in the preceding proof. That support satisfies $|u|\le(2\pi+2)K_T$ for large $T$. It lies inside $I_{S,X}$ because $K_T/T=o((\log S)^{-2})$, uniformly for $S/T\in[c,C_0]$. The primitive in (1), divided by $\sqrt X$, is $O_{\mu,A}(L^2)$ for $j\le AL$, independently of $S$ in this range. The same additive-versus-logarithmic comparison already proved above therefore gives
$$
\left|C_T^\mu(X)+\frac{\mu(\{X\})w_{K_T}(0)}{\sqrt X}\right|
\ll_{\mu,A,\phi,\ell,c,C_0}
 \left(\frac TS Q_S^\mu(X;\{\ell\})\right)^{1/2}
 +\varepsilon_T,
\qquad
\varepsilon_T=\frac{L^2K_T^2}{T}+L^2K_T^{-3}=o(1).
\tag{11}
$$
The smoothing throughout is $K_T$.

For (4) use instead $u=T(x-X)/X$ and
$$
d\nu_X^{\rm add}(u)=X^{-1/2}dG_\mu(X(1+u/T)).
$$
The target is exactly $w_{K_T}(u)$ and the increment is again a box of length $a=\ell T/S$. Here the change of variable gives the exact identity on the starting-coordinate support,
$$
\int|\nu_X^{\rm add}((u,u+a])|^2du
 =\frac{T}{X^2}\int|G_\mu(x+\ell X/S)-G_\mu(x)|^2dx
 \le\frac TS V_S^\mu(X;\ell).
\tag{12}
$$
The inverse support in physical coordinates is within $|x-X|\le(2\pi+2)XK_T/T$, which is contained in $I_{S,X}$. The same primitive bound controls the residual. This proves (11) with $V_S$ in place of $Q_S$, even without the additive-versus-logarithmic error.

The observer width matters. Equations (10)–(12) use starting points only, but their required neighborhood is of radius $O(XK_T/T)$. The specified interval $I_{S,X}$, of width $\asymp X/(\log S)^2$, is ample. If it is replaced by a narrower centered logarithmic interval of radius $D K_S/S$, take any fixed $D>(2\pi+3)C_0$. Since $K_S/K_T\to1$ uniformly, the same support inclusion holds. The analogous additive starting interval of radius $D XK_S/S$ works as well. The factor $C_0$ accounts for the enlargement from the observer's scale to the target support.

**Proof of the height-grid theorem.** Take $c=1+\ell$ and for every sufficiently large target $T$ choose the first grid height $S=S_{n(T)}\ge cT$. By (7),
$$
cT\le S\le BcT,
\qquad \log S=L+O_{B,\ell}(1),
\qquad \frac{\ell}{Bc}\le a\le\frac{\ell}{c}<1.
\tag{13}
$$
Thus (11) has a constant independent of $T,n(T)$ and $j\le AL$. For the exact measure, the removed atom contributes at most $(\log2)/\sqrt{2^j}$, because $|w_K(0)|\le\int F_K=1$. Both this contribution on the high band and $\varepsilon_T$ have vanishing normalized $q$th-power sums. Moreover $A\log T\le A\log S$, and $\log S/\log T\to1$. Hence (8), (11) and the triangle inequality give
$$
\frac1L\sum_{D_q(S)<j\le AL}|C_T^{d\psi}(2^j)|^q=o(1).
\tag{14}
$$
The same reasoning uses (3) for the multiplicative version. The assumption for every fixed upper multiple $A$ ensures that no upper part of the target band has been lost.

For the lower cutoff, (13) and (5) imply $D_q(S)=D_q(T)+O_{B,\ell}(1)$. The already controlled band at $T$ absorbs this bounded extension. For completeness, the shell estimate underlying that assertion is
$$
|C_T^{d\psi}(2^j)|
\ll_{A,\phi}\frac{2^{j/2}\log L}{T}
 +L^2\left(\frac{\log(2K_T)}{T}+2^{-j/2}\right)
\tag{15}
$$
for $h_T<j\le AL$, where $h_T=\lfloor2(L-3\log L)/\log2\rfloor$. To see that the source estimate applies to this kernel as well, partition its support into $|u|\le1$ and dyadic shells $V/2<|u|\le V\ll K_T$. The bounds $|w_K(u)|\ll(1+|u|)^{-1}$ give a weight $O(2^{-j/2}/V)$ on a physical interval of length $\asymp 2^jV/T$. Here $X=2^j>T^2/L^6$, so the interval length $Y\asymp XV/T$ has $\log Y\gg L$, while $\log p\ll_A L$. Brun–Titchmarsh therefore bounds its weighted prime mass by $O_A(XV/T)$; the smooth mass has the same bound. For each exponent $r\ge2$, the number of integral $r$th powers in the enclosing interval is $O(1+VX^{1/r}/T)$. There are $O_A(L)$ exponents and each exact von Mangoldt weight is $O_A(L)$. After multiplication by the kernel bound, the proper-power contribution per shell is at most $O_A(L^2/(\sqrt X V)+L^2/T)$. Summing the geometric factors $1/V$ and the $O(\log K_T)$ shells proves (15), including the removal of the center atom. This is the geometric summation in the source's proven-band argument, applied to $w_K$.

In particular, the $O(1)$ added indices above $M_T$ contribute
$$
\ll \frac{2^{M_T+O(1)}(\log L)^2}{T^2L}+o(1)
 =O((\log L)^{-1})+o(1)
$$
to the normalized square sum. Those above $J_T$ contribute
$$
\ll \frac{2^{(J_T+O(1))/2}\log L}{TL}+o(1)
 =O((\log L)^{-1/2})+o(1)
$$
to the normalized first moment. Here the remaining term of (15) is uniformly $o(1)$ at these indices. Together with (14), these bounds restore the tail starting at $D_q(T)$. The source's tail form of the additive-window criterion then proves (6). ∎

:::

## Additive intervals on integer starting cells

The additive criterion has a particularly literal arithmetic form. Take $S=2^n$, $X=2^j$, and $\ell=1$, so
$$
h=2^{j-n}.
$$
For all sufficiently large $n$, either high band $j>M_{2^n}$ or $j>J_{2^n}$ has $j\ge n$, and hence $h$ is a positive integer. Write $I_{2^n,2^j}=[\alpha_{n,j},\beta_{n,j}]$ and put
$$
\omega_{n,j}(m)=
\bigl(\min(\beta_{n,j},m+1)-\max(\alpha_{n,j},m)\bigr)_+.
$$
Since $\psi(x+h)-\psi(x)=\psi(m+h)-\psi(m)$ for almost every $x\in[m,m+1)$, one has the exact equality
$$
V_{2^n}^{d\psi}(2^j;1)
 =2^{n-2j}\sum_{m\ge1}\omega_{n,j}(m)
 \left|\psi(m+2^{j-n})-\psi(m)-2^{j-n}\right|^2.
\tag{16}
$$
Only cells meeting $I_{2^n,2^j}$ occur. Interior cells have weight one. The first and last cells carry their actual intersection lengths, including the case of integral endpoints. The right-continuous convention for $\psi$ changes no Lebesgue integral. Thus the sufficient exact-weight arithmetic estimate can be written as
$$
\frac1{n\log2}\sum_{M_{2^n}<j\le A n\log2}
 2^{n-2j}\sum_{m\ge1}\omega_{n,j}(m)
 \left|\psi(m+2^{j-n})-\psi(m)-2^{j-n}\right|^2
 \longrightarrow0
\quad\text{for every fixed }A\ge1.
\tag{17}
$$
The theorem, with grid ratio $B=2$, proves that (17) implies the all-height mean-square replay criterion. Replacing each $V$ in the outer sum by its square root and starting at $J_{2^n}$ gives the sufficient first-moment variant. The observations in (16) include all von Mangoldt atoms, including proper powers and any center atom. The reading (2) then removes the center atom.

## Relation to short-interval variance estimates

For a fixed length $\ell$, the expected local multiplicative bound is
$$
\int_{I_{S,X}}|\psi(e^{\ell/S}x)-\psi(x)-(e^{\ell/S}-1)x|^2dx
 \ll_{A,\ell}\frac{X^2}{S\log S}
\quad\bigl(D_q(S)<j\le A\log S,\ X=2^j\bigr).
\tag{18}
$$
It gives $Q_S^{d\psi}(X;\{\ell\})\ll1/\log S$ and therefore the multiplicative version of (8) for either $q$. Its order is $Y(X/S)\log S$, where $Y\asymp X/(\log S)^2$ is the width of the starting interval.

Languasco–Perelli–Zaccagnini's Theorem 2 gives this order **conditionally on both RH and their extended pair-correlation Conjecture in §1**, for the function $F(X,T,\tau)$ defined there. Their theorem states
$$
J(U,\tau,\theta)=\int_U^{U(1+\tau)}
 |\psi(x+\theta x)-\psi(x)-\theta x|^2dx
 \sim(1+\tau/2)\tau\theta U^2\log(1/\theta)
$$
uniformly for $1/U\le\theta\le U^{-\varepsilon}$ and $\theta^{1/2-\varepsilon}\le\tau\le1$, under those two assumptions. Here take
$$
U=Xe^{-(\log S)^{-2}},\quad
\tau=e^{2(\log S)^{-2}}-1,\quad \theta=e^{\ell/S}-1.
$$
On either high band, $X\ge S^{2-o(1)}$ and $X\le S^{A\log2}$. A fixed $\varepsilon\in(0,1/4)$ small enough that $\varepsilon A\log2<1$ gives $1/U\le\theta\le U^{-\varepsilon}$ and $\theta^{1/2-\varepsilon}\le\tau\le1$ for large $S$. The resulting upper bound is (18) [Languasco–Perelli–Zaccagnini, extended pair-correlation Conjecture and Theorem 2, version 4](https://arxiv.org/pdf/1311.0597v4#page=4).

On the chosen grid, (8) is the arithmetic hypothesis of the sufficient criterion. In particular, the exact arithmetic estimate (17) remains unproved here under RH alone. More generally, the unresolved input is (8), with $d\psi$ and either (3) or (4), for every fixed upper-band multiple; the square-root version on $j>J_{S_n}$ is the weaker sufficient first-moment input. Deriving these local observations from a variance averaged over a much larger set of centers requires a sampling estimate at the sparse centers $2^j$. This issue is already present in the Goldston–Montgomery framework. [Goldston–Montgomery](https://doi.org/10.1007/978-1-4612-4816-3_10) · [Chan, §1](https://arxiv.org/pdf/math/0206292#page=1).

## A common box zero is visible on the actual prime support

**Prime-support construction.** Suppose $y_0\in(0,1]$ satisfies $y_0\ell\in 2\pi\mathbb Z$ for every $\ell\in\mathcal E$. Fix $2<a<b$. Under the same RH premise there is one positive reweighting $\mu_*$ of $d\psi$ with the same support, leaving every proper prime-power weight unchanged, and a sequence $T_n\to\infty$ with the following properties.

1. The relative change of the weight at a prime $p$ is $O(p^{1/a-1/2})$, and $G_{\mu_*}(x)-G_{d\psi}(x)=O(\sqrt{x})$.
2. Along $T=T_n$, uniformly over the original high band $M_T<j\le (b/\log2)L$, the increment observation of the signed difference $\eta=\mu_*-d\psi$ satisfies
   $$
   \frac{T}{X^2}\sum_{\ell\in\mathcal E}\int_{I_{T,X}}|\eta((x,e^{\ell/T}x])|^2dx=o(L^{-1}),\qquad X=2^j .
   $$
3. On $T^a\le 2^j\le T^b$ at these heights, uniformly in $j$,
   $$
   C_T^{\mu_*}(2^j)-C_T^{d\psi}(2^j)\longrightarrow
   c(y_0)=
   \begin{cases}
   \pi k(y_0),&0<y_0<1,\\
   \frac{\pi}{2}\sin1,&y_0=1.
   \end{cases}
   $$
   On the rest of the high band in item 2, the reading difference is zero for all large $n$. Thus, for $q=1,2$,
   $$
   \frac1L\sum_{M_T<j\le(b/\log2)L}
   |C_T^{\mu_*}(2^j)-C_T^{d\psi}(2^j)|^q
   \longrightarrow\frac{b-a}{\log2}c(y_0)^q>0.
   $$
   These are moments of the difference vector. The square roots of the corresponding full-measure variance observations differ by $o(L^{-1/2})$ at each center.

**Proof.** Let $\zeta$ be a smooth cutoff with values in $[0,1]$, one on $[-1,1]$ and zero off $[-2,2]$. Choose $T_n=\exp(R^n)$ with $R>b$. At height $T=T_n$, for each $X=2^j$ in $[T^a,T^b]$, put $W=L^4$, $s=T\log(x/X)$, and define the relative perturbation on primes in this block by
$$
g_{T,X}(x)=\frac{T}{\sqrt X}\frac Xx\,\zeta(s/W)\cos(y_0 s).
$$
The support of each block is contained in $(Xe^{-2W/T},Xe^{2W/T})$, of length $O(XW/T)$, and the dyadic blocks are disjoint after discarding finitely many initial heights. For $p$ in a block, $p\asymp X$ and $T/\sqrt X\le X^{1/a-1/2}$. Hence $1+g_{T,X}(p)>0$ for all retained blocks. Put $d\eta=g_{T,X}\,d\vartheta$ on each block, where $\vartheta(x)=\sum_{p\le x}\log p$, and zero elsewhere. The perturbation $\eta$ is signed. The full measure $\mu_*=d\psi+\eta$ is positive, is defined once using all blocks, has exactly the original support, and modifies only primes.

Under RH, $\vartheta(x)-x=O(\sqrt{x}\log^2(2x))$ since $\psi(x)-\vartheta(x)=O(\sqrt x\log^2(2x))$ by the count of proper powers. On any initial segment of a block the continuum integral of $g_{T,X}\,dx$ equals $\sqrt X$ times an integral of $\zeta(s/W)\cos(y_0s)$. Its absolute value is $O_{\mathcal E}(\sqrt X)$ by integration by parts in $s$ using the bounded total variation of $\zeta(s/W)$. On that segment the supremum and total variation of $g_{T,X}$ are bounded by $O_{\mathcal E}((T/\sqrt X)(1+W))$. Stieltjes integration by parts, including the two endpoint terms, therefore bounds the difference between the prime and continuum integrals by $O_{\mathcal E,a,b}(T W L^2)=o(\sqrt X)$. Summing the block prefix bounds geometrically over dyadic centers below $x$ gives $O(\sqrt x)$, proving item 1.

For fixed $\ell\in\mathcal E$, the continuum contribution to an interval $(x,e^{\ell/T}x]$ in this block is
$$
\sqrt X\int_s^{s+\ell}\zeta(v/W)\cos(y_0v)dv .
$$
The integral of the cosine over the length $\ell$ vanishes for every $s$. Subtracting the constant $\zeta(s/W)$ inside the integral and using the derivative bound for $\zeta$ makes this $O_{\mathcal E}(\sqrt X/W)$. The weight on this interval has supremum and total variation $O_{\mathcal E}(T/\sqrt X)$, since its length in $s$ is fixed. The same argument with $\vartheta(x)-x$ bounds the prime-to-continuum difference by $O_{\mathcal E,a,b}(T L^2)$. Both increments vanish unless $|s|\le 2W+\max\mathcal E$, a set of $x$ of length $O(XW/T)$. Hence the normalized square increment observation is
$$
\ll_{\mathcal E,a,b}\frac{1}{W}+\frac{T^2W L^4}{X}
\le L^{-4}+O_{\mathcal E,a,b}(T^{2-a}L^8)=o(L^{-1}).
$$
At $T_n$ earlier blocks are below the high band because $b/R<1$ and $M_T\log 2=(2+o(1))L$. Later blocks are above it since $aR>b$. In this band $I_{T,X}$ and its fixed-length intervals miss all blocks other than the one with center $X$, since all supports have relative width $o(1)$ and distinct centers are dyadically separated. This proves item 2 and its uniformity.

For the reading, the only perturbation term is $X^{-1/2}\int w_K(T(x-X)/X)g_{T,X}(x)\,d\vartheta(x)$. The background cancels and no central atom changes: all retained dyadic centers are proper prime powers, whose weights remain fixed. On the kernel support the cutoff $\zeta(s/W)$ is one since $K=o(W)$. With $u=T(x-X)/X$, both $s-u=O(K^2/T)$ and $X/x-1=O(K/T)$ hold there. The product of $g_{T,X}$ and the kernel has total variation $O_{\phi,\mathcal E}((T/\sqrt X)\log(2K))$ using the decay of $w_K,w_K'$ and the derivative bound for the oscillation in $u$. Thus replacing $d\vartheta$ by $dx$ costs $O_{\phi,\mathcal E,a,b}((T/\sqrt X)L^2\log(2K))=o(1)$ after normalization. In the resulting integral the Jacobian cancels the factor $(T/\sqrt X)/\sqrt X$. Replacing the amplitude $X/x$ by one and $s$ by $u$ costs $O_{\phi,\mathcal E}((K^2/T)\log(2K))$ by the $L^1$ bound on the kernel. What remains is exactly
$$
\int_{\mathbb R}w_K(u)\cos(y_0u)du
=\pi\big(F_K(y_0)k(y_0)+F_K(-y_0)k(-y_0)\big).
$$
For $0<y_0<1$, $F_K(y_0)\to1$ and $F_K(-y_0)\to0$. At $y_0=1$, evenness gives $F_K(1)\to1/2$, while $F_K(-1)\to0$. This yields the constants in item 3. The additive kernel misses all other dyadic blocks for the same geometric reason as the variance observations. The number of selected $j$ divided by $L$ tends to $(b-a)/\log2$. The variance stability statement follows by the reverse triangle inequality in the direct sum over $\ell$ of the normalized $L^2(dx)$ spaces. ∎

For the larger class of positive measures satisfying (1), the following same-height assertion is false when the lengths have a common zero: “vanishing of $L^{-1}\sum_{M_T<j\le (b/\log2)L}Q_T^\mu(2^j;\mathcal E)$ along an unbounded sequence forces vanishing of the corresponding normalized square sum of $C_T^\mu$ along that sequence.” There is also a counterexample to the square-root-observation version for the first moment, starting at $J_T$.

To construct it, start from
$$
d\mu_0=dx+(\log2)\sum_{j\ge1}\delta_{2^j}
$$
on $[1,\infty)$ and add $g_{T,X}\,dx$ on the same blocks of the preceding construction, for every retained $T_n$. The added measure is signed, but $|g_{T,X}|<1$ on all these disjoint blocks, so the resulting full measure $\widetilde\mu$ is positive. The continuum prefix calculation in the proof gives $G_{\widetilde\mu}-G_{\mu_0}=O(\sqrt x)$; also $G_{\mu_0}=O(\log(2x))$, so (1) holds.

Inside $I_{T,X}$ the unperturbed increment sees only the atom at $X$, for a set of starting points of length $O_{\mathcal E}(X/T)$. Consequently $Q_T^{\mu_0}(X;\mathcal E)=O_{\mathcal E}(X^{-1})$ on the high band. The continuum perturbation satisfies the already proved bound $O_{\mathcal E}(W^{-1})=O(L^{-4})$ for its normalized increment squares. The triangle inequality therefore gives, uniformly over that high band at $T_n$,
$$
Q_T^{\widetilde\mu}(X;\mathcal E)
 \ll_{\mathcal E}X^{-1}+L^{-4}=o(L^{-1}).
$$
Both the variance average and its square-root average tend to zero. The baseline reading is zero: its continuous term cancels, its center atom is removed, and the shrinking kernel support misses the other dyadic atoms. The continuum calculation for item 3 gives
$$
\frac1L\sum_{D_q(T)<j\le(b/\log2)L}
 |C_T^{\widetilde\mu}(2^j)|^q
 \longrightarrow\frac{b-a}{\log2}c(y_0)^q>0,
\qquad q=1,2,
$$
where $D_2=M$ and $D_1=J$. The selected band $T^a\le X\le T^b$ is above both cutoffs because $a>2$. The positive measure $\widetilde\mu$ therefore satisfies the two variance hypotheses and has a nonvanishing reading for each moment test.

Both constructions concern multiplicative observations at the same height, along the particular sequence $T_n=\exp(R^n)$. Its successive height ratios are unbounded. The actual-prime construction proves stability of the resonant observations under a reweighting that preserves positivity and prime support. The exact $d\psi$ replay criterion remains open. The bounded-ratio-grid theorem uses variance data at additional heights as in (13). The relation is the frequency-band form of the common-period ambiguity in the two-duration arc-clock comparison [Two-duration arc-clock comparison](https://github.com/the-omega-institute/trureturing-books/blob/ca6cb8ae5c7e825cdb33c88432ca63b55f605929/books/omega-unification/en/appendix-a-arc-body-taiji-subarc-clocks.md#L317).
