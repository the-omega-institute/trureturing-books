# How peak jets detect signed poles at one fixed height {#sec-appm-fixed-height-pole-certificate}

Repeated zeros with positive weights can preserve every positive Pick matrix; an uncancelled pole of a quotient instead contributes a negative weight to its logarithmic-derivative kernel. These are different observation problems. The complete manual derivation below recovers the negative direction of each negative support even against an infinite positive background, keeping every ordinary sample on one prescribed high horizontal line. The costs are derivative order, sample spacing and precision; no additional Lean verification is claimed.

Fix $Y>0$, distinct real points $p_1,\ldots,p_\kappa$, $\kappa\ge1$, and negative-atom weights $m_j>0$. The positive support $\mathcal L\subset\mathbb R\setminus\{p_j\}$ is finite or countable, with weights $w_\lambda>0$; it may be empty. For $\operatorname{Im}z>0$, consider

$$
\begin{aligned}
h(z)&=az+b+\sum_{\lambda\in\mathcal L}w_\lambda
 \left(\frac1{\lambda-z}-\frac\lambda{1+\lambda^2}\right)
 -\sum_{j=1}^\kappa m_j
 \left(\frac1{p_j-z}-\frac{p_j}{1+p_j^2}\right),\\
a&\ge0,\qquad b\in\mathbb R,\qquad
\sum_{\lambda\in\mathcal L}\frac{w_\lambda}{1+\lambda^2}<\infty.
\end{aligned}
$$

On each compact subset of the upper half-plane, the normalized summands and each fixed derivative are bounded by a constant times $w_\lambda/(1+\lambda^2)$. Thus the series converges normally and admits the following termwise differences and derivatives. Keep the original real-axis denominator throughout:

$$
\begin{aligned}
K(z,w)&=\frac{h(z)-\overline{h(w)}}{z-\bar w}\\
&=a+\sum_{\lambda\in\mathcal L}
 \frac{w_\lambda}{(z-\lambda)(\bar w-\lambda)}
 -\sum_{j=1}^\kappa\frac{m_j}{(z-p_j)(\bar w-p_j)}.
\end{aligned}
$$

For each negative support, a positive separation $\delta_j$ and a bound $B_j\ge0$ on the complete positive mass must already be available:

$$
|\lambda-p_j|\ge\delta_j>0,\qquad
\sum_{\lambda\in\mathcal L}
 \frac{w_\lambda Y^2}{(\lambda-p_j)^2+Y^2}\le B_j.
$$

Summability ensures that the full sum exists; an unknown constant or a finite partial sum is not a known upper bound. Put

$$
\begin{aligned}
q_j&=\frac{Y^2}{Y^2+\delta_j^2},&m_*&=\min_jm_j,\\
r&=\max_{j\ne l}\frac{Y}{\sqrt{Y^2+(p_j-p_l)^2}},&
e_N&=(\kappa-1)r^N,\\
T_N&=\sum_jB_jq_j^{N-1},&
\gamma_N&=m_*(1-e_N)^2-T_N.
\end{aligned}
$$

For $\kappa=1$, set $r=e_N=0$. Since $q_j,r<1$, an integer $N\ge2$ can be chosen with $e_N<1$ and $\gamma_N>0$. This is a sufficient order condition evaluated from acquired inputs, not a minimality claim. Let $\zeta_j=p_j+iY$ and define the peak functions on the real support by

$$
f_j(\lambda)=\left(\frac{iY}{\zeta_j-\lambda}\right)^N.
$$

Write $A_N$ for their signed Gram matrix. Its positive part $P_N$ is positive semidefinite, and the complete tail satisfies

$$
\sum_{\lambda\in\mathcal L}w_\lambda|f_j(\lambda)|^2
\le B_jq_j^{N-1},\qquad
\|P_N\|_2\le\operatorname{Tr}P_N\le T_N.
$$

The negative part is $V_N\operatorname{diag}(m_j)V_N^*$, where $V_N(j,l)=f_j(p_l)$. Its diagonal entries equal one and its off-diagonal moduli are at most $r^N$. The absolute row and column sums of $V_N-I$ are at most $e_N$, so its operator norm is at most $e_N$ and the smallest singular value of $V_N$ is at least $1-e_N$. Hence

$$
A_N=P_N-V_N\operatorname{diag}(m_j)V_N^*
\preceq-\gamma_N I_\kappa.
$$

This matrix is exactly the confluent observation

$$
A_N(j,l)=\frac{Y^{2N}}{((N-1)!)^2}
\partial_z^{N-1}\partial_{\bar w}^{N-1}K(\zeta_j,\zeta_l).
$$

The constant kernel $a$ disappears because $N\ge2$. This confluent matrix is not itself a matrix of $\kappa$ ordinary point values.

## Distinct ordinary points on the same horizontal line

Take a nonzero real step $s$, put $k=N-1$, and use $N$ points at each center:

$$
\begin{aligned}
z_{j,l}&=p_j+ls+iY,\quad 0\le l\le k,&
C_{j,l}&=\frac{(iY)^N(-1)^l\binom{k}{l}}{k!s^k},\\
f_{j,s}(\lambda)&=\sum_{l=0}^k\frac{C_{j,l}}{z_{j,l}-\lambda}
=\frac{(iY)^N}{\prod_{l=0}^k(\zeta_j+ls-\lambda)}.
\end{aligned}
$$

To verify the last identity, multiply by all the denominators. At $\lambda=\zeta_j+ls$, the remaining denominator product is $(-1)^ll!(k-l)!s^k$, and both numerators agree. Their degrees are at most $k$, so agreement at $k+1$ points proves the identity. Also $\sum_lC_{j,l}=0$, which kills the constant kernel exactly at the finite-difference stage.

Place the coefficients in disjoint row blocks to obtain a $\kappa\times\kappa N$ matrix $C$. The compression $A_{N,s}=CK_sC^*$ of the ordinary sample matrix $K_s$ is exactly the signed Gram matrix of the $f_{j,s}$. To bound the error, put

$$
\begin{aligned}
g_j(\lambda)&=\frac{Y}{|\zeta_j-\lambda|},&
D_j&=B_j+\sum_l\frac{m_lY^2}{(p_l-p_j)^2+Y^2},\\
D&=\sum_jD_j,&\eta&=\frac{N(N-1)|s|}{2Y}.
\end{aligned}
$$

Every shifted denominator has modulus at least $Y$, so $|f_{j,s}|,|f_j|\le g_j$. Telescope the differences of the remaining $N-1$ reciprocal factors, using

$$
\left|\frac1{d+ls}-\frac1d\right|
\le\frac{l|s|}{Y|d|},\quad d=\zeta_j-\lambda,
\qquad |f_{j,s}-f_j|\le\eta g_j,
$$

so each Gram-product difference is at most $2\eta g_jg_l$. Cauchy–Schwarz for the total-variation measure on the positive and negative supports, retaining the entire positive tail, gives

$$
\begin{aligned}
|v^*(A_{N,s}-A_N)v|
&\le2\eta\left(\sum_j|v_j|\sqrt{D_j}\right)^2
\le2\eta D\|v\|_2^2,\\
\|A_{N,s}-A_N\|_2&\le\frac{N(N-1)|s|D}{Y}=:E_s.
\end{aligned}
$$

The same summable domination justifies the infinite Gram rearrangements. Choose $E_s<\gamma_N$; for $\kappa>1$, also choose $|s|<\min_{j\ne l}|p_j-p_l|/(2N)$ so that different point blocks are disjoint. Within each block $s\ne0$ ensures distinctness. All $\kappa N$ points have imaginary part **exactly $Y$**, and

$$
CK_sC^*\preceq-\Gamma I_\kappa,\qquad
\Gamma=\gamma_N-E_s>0.
$$

Thus $C^*$ is injective and its image is a $\kappa$-dimensional negative subspace for $K_s$. Conversely, every ordinary matrix is a positive semidefinite form minus a form of rank at most $\kappa$, so it has at most $\kappa$ negative directions. This noiseless matrix therefore has exactly $\kappa$ negative eigenvalues, and the supremal negative index on the single fixed horizontal line also equals $\kappa$. This is a sufficient $\kappa N$-point design, not a minimum sample count. In a meromorphic canonical quotient, the $m_j$ are positive integer pole depths; they change weights without adding independent support columns.

## Precision costs, strict endpoints and normalization

If a Hermitian error in the ordinary matrix has entries bounded by $\epsilon$, the absolute coefficient sum in each row is

$$
L_{N,s}=\sum_l|C_{j,l}|
=\frac{Y^N2^{N-1}}{(N-1)!|s|^{N-1}}.
$$

Each compressed-error entry is at most $\epsilon L_{N,s}^2$, so its operator norm is at most $\kappa\epsilon L_{N,s}^2$. Thus

$$
\kappa\epsilon L_{N,s}^2<\Gamma
$$

preserves at least $\kappa$ negative directions. Arbitrary noise can create additional negative signs in the remaining modes; the noisy matrix need not have index exactly $\kappa$. Decreasing $|s|$ improves the difference error but amplifies acquisition noise. Qualitative recovery at fixed height is not a uniformly stable finite measurement algorithm. Pole centers, separations, complete mass bounds and negative weights are inputs, not data automatically acquired from an unknown response by this argument.

For a complete infinite-tail example, take $p=0,m=Y=1$, with unit positive atoms at $\lambda_n=10n$. Since $n^{-2}\le[n(n-1)]^{-1}$ for $n\ge2$, telescoping gives $\sum_{n\ge1}n^{-2}\le2$. Hence $B=1/50$, $\delta=10$ and $q=1/101$ are valid; already $N=2$ gives $\gamma_N=1-1/5050>0$.

The order cannot be separated from positive mass. Take just one negative atom $-m$ at $p$ and one positive atom $M$ at $p+d$, with $d\ne0$ and $a=0$. Then

$$
q=\frac{Y^2}{d^2+Y^2},\qquad
J_N=-m+Mq^N.
$$

At $M=mq^{-N}$ the energy is zero, so a strict margin is necessary. For any prescribed cutoff $N_0$, taking $M\ge mq^{-N_0}$ makes every diagonal peak energy through that order nonnegative despite the negative atom. This refutes a mass-independent order bound for this peak test; it asserts neither positivity of the complete mixed-jet matrix nor positivity of every small ordinary bank.

Zero-free factors also require control. The pole-free function $F(z)=e^{z^2}$ has $h=-F'/F=-2z$ and $K=-2$, with one negative direction on every horizontal line; it violates $a\ge0$. A real-linear exponential factor changes only the cancelling real constant $b$, whereas a quadratic exponential changes $a$. Negative signs from arbitrary normalizations therefore cannot all be attributed to poles.

**An infinite pole set can be exponentially quiet.** The finite-$\kappa$ hypothesis and the acquired separation and mass bounds cannot be dropped from the preceding certificate. A complete manual counterexample is

$$
F_\omega(z)=\frac{\cos(\omega z)-1/2}{\cos(\omega z)+1/2},\qquad
h_\omega=-\frac{F_\omega'}{F_\omega},\qquad \omega>0.
$$

With $\delta=\pi/(3\omega)$, its zeros are $\delta(6n\pm1)$ and its poles are $\delta(6n\pm2)$, $n\in\mathbb Z$. They are all real, simple and disjoint: at a nonreal point a real cosine value has modulus greater than one, and the sine is nonzero at these real roots. Pairing the standard order-one Hadamard factors at opposite roots cancels their exponentials; evenness removes the remaining linear exponential. The value $F_\omega(0)=1/3$ fixes the constant. Thus this is a canonical quotient without a nonconstant zero-free gauge. Its complete kernel has positive unit masses at the zeros and negative unit masses at the poles, with the original real-axis denominator. Inverse-square summability justifies the paired logarithmic derivatives and kernel differences.

For $q=e^{i\omega z}$, direct differentiation gives

$$
\begin{aligned}
h_\omega(z)&=\frac{2i\omega q(1-q^2)}{1+q^2+q^4},\\
\sup_{\operatorname{Im}z\ge Y}|h_\omega(z)|&\le\frac{40}{11}\omega e^{-\omega Y},\\
\sup_{\operatorname{Im}z,\operatorname{Im}w\ge Y}|K_\omega(z,w)|&\le\frac{40}{11}\frac{\omega}{Y}e^{-\omega Y}.
\end{aligned}
$$

Here $Y>0$ and $\omega Y\ge\log2$. Indeed $|q|\le1/2$ gives $|1+q^2+q^4|\ge11/16$ and $|1-q^2|\le5/4$; the kernel bound uses $|z-\bar w|\ge2Y$. These bounds cover all real centers and all pairs above the line, including the complete infinite divisor.

Nevertheless, for any distinct integers $n_j$, put $x_j=(2n_j+1)\pi/\omega$ and $z_j=x_j+iY$. With $r=e^{-\omega Y}$,

$$
\begin{aligned}
b&=\frac{2\omega r(1-r^2)}{1+r^2+r^4}>0,\\
h_\omega(z_j)&=-ib,\qquad K_\omega(z_j,z_k)=-bP_{jk},\\
P_{jk}&=\frac{2i}{x_j-x_k+2iY}.
\end{aligned}
$$

The matrix $P$ is strictly positive definite: $P_{jk}=2\int_0^\infty e^{itz_j}\overline{e^{itz_k}}\,dt$, and a zero Gram norm would make a finite exponential polynomial vanish identically. Its derivatives at zero through order one less than the bank size give an invertible Vandermonde system at the distinct $x_j$. Consequently arbitrarily large banks on this single line are strictly negative definite. By contrast, the lattice $x_j=2n_j\pi/\omega$ gives $h_\omega(z_j)=+ib$ and $K_\omega=+bP$: every finite bank from that entire positive-phase lattice passes. A half-period shift reverses the inertia. This lattice has a convergent Blaschke sum; it is not the non-Blaschke sampling set used in uniqueness results.

For every fixed $Y>0$ and positive absolute tolerances for both $h$ and $K$, choosing $\omega$ sufficiently large makes the single midpoint transcript $(h_\omega/2,K_\omega/2)$ admissible for both this infinite-index model and the zero-response model. The transcript respects the exact divided-difference identity, even over the whole permitted half-plane. Thus deterministic bounded noise need not permit uniform index detection in this unrestricted class. The example depends on the tolerances: each fixed member is distinguishable with sufficient precision. Its spacing $\delta$ shrinks and its weighted divisor mass is not uniformly bounded as $\omega$ grows. It contradicts neither the finite-$\kappa$ certificate with its acquired inputs nor recovery by samples approaching the real divisor; it makes no claim about independent random noise and averaging.


For an actual self-dual completed quotient, the signed canonical identity, real normalization, complete factors and real-support hypotheses must first be proved, including the required gamma and trivial factors. Positive induced channels or Dirichlet GRH do not supply these inputs. This passage proves no actual Artin pole, Artin holomorphy, general Hecke, Dedekind or Artin GRH, actual zero simplicity, or an independent RH proof. Returning to the positive paired-product class, the next question is when infinitely many exact readings determine every multiplicity.
