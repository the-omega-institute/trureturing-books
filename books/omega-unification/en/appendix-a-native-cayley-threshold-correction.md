# The first Cayley angular-threshold correction

`MODEL / ARGUED`. The lowest-guard Cayley comparison uses the launch $q=(1,t,t,t^2)/(1+t^2)$ and the scale $d=t^2/\sqrt{1+t^4}$, the sine of half the relative rotation angle. For each pair of fixed proper frames take the largest polar discrepancy over the admitted queries. The angular threshold $\rho$ is half the minimum of that discrepancy over frame pairs. Put $\kappa=\sqrt{3/5}$ and let $\tau_*=(2t+t^2+t^4)/(1+t^2)^2$ be the upper margin of the lowest branch. The proof uses the localization of minimizing frames in the exact-profile appendix. Write $H(X)v=X\times v$ for the infinitesimal rotation with axial vector $X$. [Guarded comparison](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution) · [Finite-frame stability](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-finite-frame-stability)

## The three coefficients {#ou-native-cayley-low-guard-threshold-correction}

On the lowest guard branch the angular threshold has the uniform expansion

$$
\frac{2\rho}{d}=\kappa+t\,\frac{52+b\sqrt6}{15\sqrt{15}}+O(t^2).
$$

Put $D_t=(1+t^2)^2$, $\tau_2=t(1+t)^2/D_t$ and $\tau_3=t(1-t^2)/D_t$. The value of $b$ is $1$ on $\tau_2<\tau\le\tau_*$, $13$ on $\tau_3<\tau\le\tau_2$, and $24$ on $0<\tau\le\tau_3$. A letter enters at equality. The bound is uniform for positive reduced rational launches $t$ sufficiently close to zero and all margins in the lowest branch.

### The first variation in a fixed frame

At an angular minimizing pair the interval gap vanishes at $\eta=\rho$. The finite-frame estimate puts its midpoint frame $B$ within $O(t)$ of $\mathcal M_\kappa$. Use the representative $B_*=\mathsf T/4$ and write its signed copies and their small rotations as

$$
\mathsf T=\begin{pmatrix}3&1&s\\-s&s&2\\-1&-3&s\end{pmatrix},
\qquad s=\sqrt6,\qquad
B_0=D_e P B_* Q,\qquad B=D_e P B_*\exp(t H(X))Q.
$$

Here $P$ permutes rows, $D_e=\operatorname{diag}(e_i,e_j,e_k)$ changes their signs, and $Q=\operatorname{diag}(\alpha,\beta,1)$ changes the first two column signs. The five signs are $\pm1$ with $\det(D_e P Q)=1$. The third column determines the row signs after the row order is fixed. The first two columns then determine $\alpha,\beta$. Thus the representation covers exactly the 96 proper frames. For $B$ at an angular minimum the chart coordinate $X$ is uniformly bounded.

Let $S(u)=\sqrt{1-u^2}$ and $F=|N^{\mathsf T}BKV|/S(N^{\mathsf T}BV)$. All centers in these charts lie a fixed distance from the poles. For the curved polar angles $p_\pm$, Taylor expansion gives $|p_+-p_-|/(2d)=F+O(d)$. The triangle inequality gives the same lower bound for $\max_{\pm}|p_A-p_\pm|/d$ for any flat frame. Taking $A=B$ attains $F+O(d)$ as an upper bound. Here $d=O(t^2)$.

Use the cells $(1,j),(2,i),(2,j),(3,i)$ in the original row order of $\mathsf T$. Their leading ratios $F$ all equal $\kappa$. The other two horizontal input cells have ratio $1/\sqrt7$, and the vertical inputs have ratio zero. In an active physical cell with analyzer row $r$ and input column $\ell$, let $h$ be the other horizontal column, $(u,v,z)=((B_0)_{r\ell},(B_0)_{rh},(B_0)_{rk})$, and $\lambda=\kappa u/S(u)$. Orient the settings toward their limiting axes. If their derivatives at zero are $n$ and $w$, the setting contribution to the derivative of $|N^{\mathsf T}BKV|-\kappa S(N^{\mathsf T}BV)$ is

$$
G=n\cdot\bigl(\operatorname{sgn}(v)(B_0)_h+\lambda(B_0)_\ell\bigr)
 -\frac25\operatorname{sgn}(v)u w_h+\lambda z w_k.
$$

The skew term gives $-\operatorname{sgn}(v)u w_h$. Differentiating the sine adds $\lambda v w_h=(3/5)\operatorname{sgn}(v)u w_h$ and the stated vertical term. The column notation $(B_0)_h,(B_0)_\ell$ refers to whole column vectors. Reorienting either setting complements both polar angles and preserves the absolute discrepancy.

The frame contribution $L_c(X)$ in cell order is obtained by differentiating the first two columns in the chart. The row and column signs cancel in the differentiated absolute scores. Thus

$$
20L(X)=
\begin{pmatrix}s&-5s&2\\10&6&2s\\6&10&-2s\\-5s&s&-2\end{pmatrix}X,
\qquad
\omega=(1,s/4,s/4,1),\qquad S_*=(\sqrt{15},\sqrt{10},\sqrt{10},\sqrt{15})/4.
$$

The first three rows of the displayed matrix have determinant $-1024$ and $\omega\cdot L(X)=0$. Write $h_c=\max G$ over the actual settings of cell $c$. The analyzer and input terms maximize independently because all ordered pairs are available. Taylor expansion, the strict gaps of the other cells, and bounded chart coordinates give $\max F=\kappa+t\max_c[(L_c(X)+h_c)/S_{*,c}]+O(t^2)$. The maximum is at least the weighted average with weights $\omega_c S_{*,c}$. The linear system $L(X)=C_0 S_*-h$ has a unique solution for $C_0=(\omega\cdot h)/(\omega\cdot S_*)$. It equalizes all four ratios. The two-label lower bound at a minimizing pair and a trial with $A=B$ in the chart of the smallest $C_0$ prove that the coefficient is $\min_{B_0} C_0$. There are finitely many menus and equality frames. The corresponding equalizing chart coordinates are bounded, so the Taylor bounds are uniform even at a menu cutoff.

### Computing the coefficient from the admitted letters

For sign triples $a,a'$ write $L=(1+a)/2$, $R=(1+a')/2$ and $r=\bar q Lq\bar R$. The overlap is $W=\operatorname{Re}r=(1+a^{\mathsf T}\operatorname{Ad}_q a')/4$. Since $q(0)=1$ and $q'(0)=i+j$, we have $r'(0)\overline{r(0)}=\operatorname{Ad}_L(i+j)-(i+j)$. The derivative of the readout $r i\bar r$, after orienting its limiting axis $E$ positively, is twice the cross product of this imaginary quaternion with $E$. Using $\operatorname{Ad}_L v=(a(a\cdot v)-v+a\times v)/2$ gives the transverse derivatives of the 24 distance-one letters. They are $\{2,-2\}\times\{0,-4\}$ for $j$ in coordinates $(i,k)$ and $\{0,-4\}\times\{2\}$ for $k$ in coordinates $(i,j)$. All these letters remain admitted throughout this branch. The distance-three letters have negative overlap for small $t$.

For sign distance zero or two, substitute the two triples into $D_t(1-W)$ or $D_tW$, respectively. The positive margins, multiplied by $D_t$, are

$$
(P_1,\ldots,P_6)=
(2t+t^2+t^4,\ t(1+t)^2,\ t(1-t^2),\ t^2(3+t^2),\ t^2(1+t)^2,\ t^2(1-t)^2).
$$

For $P_7=0$, the first nonzero coefficient in increasing degree of each $P_r-P_{r+1}$ is positive. Thus for small positive $t$ the levels are strictly ordered and every menu occurs. The following table gives the indices of these polynomials and the derivatives in $(j,k)$ for the two signs of $a$. A dash marks a nonpositive margin. Simultaneous negation of both triples preserves the margin and accounts for the remaining rows.

| $a$ | No flip | Flip $12$ | Flip $13$ | Flip $23$ | Derivative for $a$ | Derivative for $-a$ |
|---|---:|---:|---:|---:|---|---|
| $+++$ | 6 | — | 3 | — | $(2,0)$ | $(2,2)$ |
| $++-$ | 5 | — | — | 2 | $(-2,2)$ | $(-2,0)$ |
| $+-+$ | 4 | 1 | — | — | $(2,2)$ | $(-2,4)$ |
| $+--$ | 4 | — | 2 | 3 | $(2,4)$ | $(-2,2)$ |

Let $H_E(x,y)$ be the support function of the oriented derivative list for axis $E$, using the transverse coordinate orders above. Thus $H_j(x,y)=2|x|+4\max(-y,0)$ and $H_k(x,y)=4\max(-x,0)+2y$. For $H_i$, class I starts with $(2,2),(-2,4)$, class II adds $(-2,2),(-2,0),(2,4)$ and class III adds $(2,0)$. The last three margin levels only repeat derivatives. This gives the stated guard intervals for the three support functions.

For a finite calculation of the weighted maximum, set $I$ and $J$ equal to 20 times the weighted input and analyzer contributions to $\omega\cdot h$. Then $C_0=(I+J)/(15\sqrt{15})$. With $u_0=\alpha\beta$, the four input terms before weighting are

$$
H_j(-2u_0,s\beta),\qquad H_i(2su_0,-6\alpha),\qquad
H_j(2su_0,6\beta),\qquad H_i(-2u_0,-s\alpha).
$$

The four analyzer coefficient vectors of $20G$, in original row order with the tested coordinate set to zero, are $(0,-4s,-8),(-4,0,-12),(-12,0,-4),(-8,-4s,0)$. For each vector move its coordinates by $P$, multiply each transverse component in row $l$ by $e_l e_r$ for the tested row $r$, and apply $H_r$. Sum with the weights $\omega$ to obtain $J$. Exchanging original rows 1 and 3 interchanges vectors with equal weights, so the analyzer table needs only the destination of original row 2 and the relative signs $(e_i e_j,e_i e_k)$.

| Class | Input $++$ | Input $+-$ | Input $-+$ | Input $--$ |
|---|---:|---:|---:|---:|
| I | $20-7s$ | $20+2s$ | $20+8s$ | $20+17s$ |
| II | $20-3s$ | $20+8s$ | $20+10s$ | $20+20s$ |
| III | $20$ | $20+10s$ | $20+10s$ | $20+20s$ |

| Class | Destination | Analyzer $++$ | Analyzer $+-$ | Analyzer $-+$ | Analyzer $--$ |
|---|---|---:|---:|---:|---:|
| I | $i$ | $16+18s$ | $16+32s$ | $16+24s$ | $16+26s$ |
| I | $j$ | $24s$ | $32+24s$ | $16+24s$ | $16+24s$ |
| I | $k$ | $32+8s$ | $32+24s$ | $32+16s$ | $32+16s$ |
| II | $i$ | $16+32s$ | $16+32s$ | $16+26s$ | $16+32s$ |
| II | $j$ | $32+24s$ | $32+24s$ | $16+24s$ | $32+24s$ |
| II | $k$ | $32+24s$ | $32+24s$ | $32+16s$ | $32+24s$ |
| III | $i$ | $16+32s$ | $16+32s$ | $16+32s$ | $16+32s$ |
| III | $j$ | $32+24s$ | $32+24s$ | $32+24s$ | $32+24s$ |
| III | $k$ | $32+24s$ | $32+24s$ | $32+24s$ | $32+24s$ |

The common row sign is determined by the determinant constraint for any chosen column signs, row order and relative row signs. The two table minima therefore combine freely. Comparing the entries using $s^2=6$ gives $I+J=52+s,52+13s,52+24s$ at the three minima. The minimizing leading frames number $2,2,16$, counting the two orders of the outer rows. This count applies to the first variation.
