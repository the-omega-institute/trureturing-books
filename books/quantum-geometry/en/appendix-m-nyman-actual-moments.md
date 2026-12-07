# Actual Nyman moments and projection residuals {#sec-appm-nyman-actual-moments}

The cutoff $111$ in [uniform cutoff control](appendix-m-nyman-uniform-cutoffs.md#sec-appm-nyman-s35-signed-minimax) answers a robust question: does the prescribed center control every error allowed by a fixed enclosure? The actual arithmetic target is a single vector, whose error can be much smaller than the enclosure endpoints. This page evaluates its moments directly. For the same quintic enclosure, every invertible cutoff has actual squared direction error below $0.43908230$, while the full projection residual remains above $1.08218132$. Everything below is a **manual derivation, not formalized in Lean**.

## Cell integrals and a finite moment formula {#sec-appm-nyman-native-moment-formula}

In real $L^2(0,\infty)$, let $\rho_k(u)=\{1/(ku)\}$ and $V_k=\rho_k-\rho_1/k$, where $k\ge2$. On $u>1$, $V_k=0$; on the cell $C_j=(1/(j+1),1/j)$, $V_k=(j\bmod k)/k$. The actual adjoint moment is therefore

$$
\begin{aligned}
q_k=\langle V_k,\rho_1\rangle
&=\sum_{j=1}^{\infty}\frac{j\bmod k}{k}
\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
0<\log\frac{j+1}{j}-\frac1{j+1}
&=\int_0^1\frac{t}{(j+t)^2}\,dt\le\frac1{2j^2}.
\end{aligned}
$$

This also proves convergence directly. After the first $J$ terms, the omitted tail is nonnegative and at most $1/(2J)$, since $\sum_{j>J}j^{-2}\le1/J$. It supplies a check independent of the special-function formula.

For a fixed integer $N\ge1$, both sums must use the synchronized range $j=1,\ldots,kN-1$. Summation by parts for the weighted logarithms, and grouping the reciprocal terms by $j=km+r$, $1\le r<k$, give

$$
\begin{aligned}
L_{k,N}
&=\sum_{j=1}^{kN-1}\frac{j\bmod k}{k}\log\frac{j+1}{j}\\
&=\log\Gamma(N)-\frac1k\log\Gamma(kN)
+(N-1)\log k+\frac{k-1}{k}\log(kN),\\
H_{k,N}
&=\sum_{j=1}^{kN-1}\frac{j\bmod k}{k(j+1)}\\
&=\frac1{k^2}\sum_{r=1}^{k-1}r
\left(\psi\left(N+\frac{r+1}{k}\right)
-\psi\left(\frac{r+1}{k}\right)\right).
\end{aligned}
$$

Here $\psi=\Gamma'/\Gamma$. The second identity follows from $\psi(x+N)-\psi(x)=\sum_{m=0}^{N-1}(m+x)^{-1}$. For the first, substitute $j\bmod k=j-k\lfloor j/k\rfloor$ and telescope.

For each fixed $k$, Stirling's formula and $\psi(N+a)=\log N+o(1)$ yield

$$
\begin{aligned}
L_{k,N}
&=\frac{k-1}{2k}\log N+\frac{k-1}{2k}\log(2\pi)
-\frac{\log k}{2k}+o(1),\\
H_{k,N}
&=\frac{k-1}{2k}\log N
-\frac1{k^2}\sum_{r=1}^{k-1}r\psi((r+1)/k)+o(1).
\end{aligned}
$$

Both expressions diverge separately, so neither may be assigned its own infinite sum. Subtract before taking the limit to obtain the finite formula for the actual native moment:

$$
q_k=\frac{k-1}{2k}\log(2\pi)-\frac{\log k}{2k}
+\frac1{k^2}\sum_{r=1}^{k-1}r\psi((r+1)/k).
$$

A second finite formula provides a useful cross-check:

$$
q_k=\frac{k-1}{2k}\left(\log\frac{2\pi}{k}-\gamma\right)
-\frac{\pi}{2k^2}\sum_{t=1}^{k-1}t\cot\frac{\pi t}{k}.
$$

To derive it, use Gauss's digamma formula at rational arguments. First shift the arguments to $t/k$ by the recurrence, then pair $t$ with $k-t$ and apply the finite geometric sum and product over roots of unity:

$$
\begin{aligned}
\sum_{t=1}^{k-1}\cot(\pi t/k)&=0,\\
\sum_{t=1}^{k-1}(t-1)\cos(2\pi nt/k)&=-\frac{k-2}{2}
\quad(1\le n<k),\\
\prod_{t=1}^{k-1}\sin(\pi t/k)&=\frac{k}{2^{k-1}}.
\end{aligned}
$$

Substitution gives the cotangent formula; in particular, $q_2=(\log\pi-\gamma)/4$. The standard identities used here appear in [DLMF §5.4](https://dlmf.nist.gov/5.4), [§5.5](https://dlmf.nist.gov/5.5), and [§5.11](https://dlmf.nist.gov/5.11). These formulas evaluate the original $V^*\rho_1$, which is also the original Tonelli integral $\int_0^1QK/S$; no substitute moment vector is selected.

## Actual direction error at the same prescribed centers {#sec-appm-nyman-actual-cutoff-error}

Fix the quintic $\Phi_{35}$ enclosure from the thirty-five-function comparison, with $C=5313/1874$ and every other inherited factor retained. Use that enclosure's own rational midpoint $\widehat q$, and set

$$
\begin{aligned}
V&=(V_k)_{k=2}^{35},&q&=V^*\rho_1,&e&=q-\widehat q,\\
v_j&=((j\bmod k)/k)_{k=2}^{35},&
A_M&=\sum_{j=1}^{M-1}\frac{v_jv_j^\top}{j(j+1)},\\
A&=V^*V,&\Lambda&=A^{-1},&J_M&=A_M^{-1},\qquad y_M=J_M\widehat q.
\end{aligned}
$$

The original determinant certificate makes precisely the integer cutoffs $M\ge35$ invertible. Reuse this dimension's $N=4096$ phase and Abel bounds $A_-\preceq A\preceq A_+$ and $\Lambda_+=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-$, retaining all $1156$ ordered phases, the Abel boundary, and positive definiteness at both endpoints. The complete actual direction quadratic is

$$
\mathcal F_M(e)=\lVert V(y_M-\Lambda q)\rVert^2
=y_M^\top Ay_M-2y_M^\top q+q^\top\Lambda q.
$$

Use $(A_-,\Lambda_+)$ for the lower bound and $(A_+,\Lambda_-)$ for the upper bound. Retain the linear term and center displacement; no entrywise positivity of the cutoff kernel or displacement signs are needed here. Evaluating all $4061$ cutoffs $M=35,\ldots,4095$ gives the following representative strict open intervals:

| $M$ | Actual squared direction error |
| --- | --- |
| $35$ | $(0.43870745,0.43890137)$ |
| $36$ | $(0.43888055,0.43908230)$ |
| $110$ | $(0.40448075,0.40461489)$ |
| $111$ | $(0.40412908,0.40426112)$ |
| $4095$ | $(0.39378118,0.39387132)$ |

Every finite upper bound is strictly below $0.43908230$. The largest computed upper bound occurs at $36$, but this does not identify the exact cutoff maximizing the actual error or prove cutoff-error monotonicity.

For the infinite tail, take $T=4096$ and let $B_M=A^{1/2}(J_M-\Lambda)A^{1/2}$. Inverse order gives $0\preceq B_M\preceq B_T$. Set $\tau=\operatorname{Tr}(A_+J_T)-34$. Every eigenvalue of $B_M$ lies in $[0,\tau]$, so this single self-adjoint operator satisfies $B_M^2\preceq\tau B_M$. Apply it to $A^{-1/2}\widehat q$ to obtain

$$
\begin{aligned}
\lVert V(J_M-\Lambda)\widehat q\rVert^2
&\le\tau\widehat q^\top(J_T-\Lambda_+)\widehat q,\\
\lVert V\Lambda e\rVert^2&=e^\top\Lambda e\le e^\top\Lambda_-e.
\end{aligned}
$$

This does not square an order inequality between two noncommuting matrices. Outward evaluation and exact rational comparisons supply the witnesses

$$
\begin{aligned}
\tau&<\frac{262283973577}{10^{12}},&
\widehat q^\top(J_T-\Lambda_+)\widehat q&<\frac{243179778}{10^{12}},\\
e^\top\Lambda_-e&<\frac{393655766722}{10^{12}},&
h&=\frac{7986373299}{10^{12}},\qquad
w=\frac{627419928535}{10^{12}}.
\end{aligned}
$$

The square $h^2$ exceeds the product of the first two bounds, and $w^2$ exceeds the third. The full-vector triangle inequality retains every mixed term, giving

$$
\mathcal F_M(e)<(h+w)^2
=\frac{100935292102590077940889}{250000000000000000000000}
<0.40374117<0.43908230\qquad(M\ge4096).
$$

Combining the two ranges proves actual squared direction error below $0.43908230$ for every integer $M\ge35$. This leaves the cutoff $111$ guarantee for the whole box and common scalar error class intact. The coherent endpoints that exclude smaller cutoffs remain members of those robust error classes.

## The residual beyond direction error {#sec-appm-nyman-full-projection-residual}

For the actual anchor function, substitute $x=1/u$. Integrating to an integer $N$ and expanding cell by cell gives

$$
\int_0^N\frac{\{x\}^2}{x^2}\,dx
=2N-H_N-2(N-1)\log N+2\log\Gamma(N).
$$

The omitted tail is at most $1/N$. Stirling's formula and $H_N-\log N\to\gamma$ therefore give $\lVert\rho_1\rVert^2=\log(2\pi)-\gamma$. Orthogonal projection yields the exact decomposition

$$
\begin{aligned}
\lVert\rho_1-Vy\rVert^2
&=R_*+\lVert V(y-\Lambda q)\rVert^2,\\
R_*&=\log(2\pi)-\gamma-q^\top\Lambda q,\\
1.08218132&<R_*<1.08219474.
\end{aligned}
$$

The same inverse sandwich gives the final strict open interval. In the finite range, evaluate $\log(2\pi)-\gamma+y_M^\top Ay_M-2y_M^\top q$ directly; every upper bound is below $1.52126362$. For the infinite tail, retain $R_*<1.082194737767$ to obtain

$$
\lVert\rho_1-Vy_M\rVert^2
<\frac{371483976544340077940889}{250000000000000000000000}
<1.48593591<1.52126362\qquad(M\ge4096).
$$

Thus all these centers satisfy $1.08218132<\lVert\rho_1-Vy_M\rVert^2<1.52126362$. The residual lower bound actually holds for every center in this finite space.

There is also a geometric restriction independent of dimension. Every $V_k$ vanishes on $u>1$, so the squared norm of the exterior residual is exactly $1$. On each $C_j$, any finite linear combination $Vy$ is constant, whereas $\rho_1$ is not. Subtracting the best cellwise constant still leaves strictly positive variance

$$
\int_{C_j}\rho_1^2
-\frac{\left(\int_{C_j}\rho_1\right)^2}{|C_j|}
=1-j(j+1)\log^2(1+1/j)>0.
$$

Consequently, in every finite dimension, for every center and every integer $J\ge1$,

$$
\lVert\rho_1-Vy\rVert^2
\ge1+\sum_{j=1}^J\left(1-j(j+1)\log^2(1+1/j)\right).
$$

The first cell already gives $2-2(\log2)^2>1.03909397$; the first $8191$ cells give the stronger universal lower bound $>1.08031686$. This restricts the direction problem with tail normalization $\sum_kc_k/k=1$; it does not obstruct the separate zero-tail Nyman approximation problem.

**Numerical evidence and scope.** The actual moments are evaluated with $384$-bit outward balls. A second algorithm reconstructs all $34$ moments using the $512$-bit cotangent formula and checks them against $8191$ literal cell terms and their positive tail bound. The complete cutoff replay accumulates native Grams directly, takes a fresh inverse at every finite cutoff, and checks the rational tail witnesses above; it does not inherit the producer's inverse updates. Both algorithms still share flint/Arb and do not constitute independent numerical kernels or Lean replay. Every decimal inequality uses exact rational endpoint comparisons. This fixed-dimensional actual-target result proves neither growing-dimensional density, an independent RH proof, zero simplicity, nor Hecke/Dedekind/Artin GRH.
