# Multileg RH clock and Gram defects

### Uniform multi-leg cusp clock defect

Use the complete background-corrected RH translation kernel from the parent appendix. Its pinned cusp expansion is
\[K(x)=M+\tfrac{x}{2}\log x+c_0x+R(x),\quad M>0,\quad R(0)=R'(0)=0,\quad |R''(x)|\le4\quad(0<x\le1/2).\]
The occurrence convention includes both zero signs and analytic multiplicities. No uncorrected or truncated observer is substituted.

An explicit sufficient short interval needs only the imported constants. Put $B=|c_0|+1$. Let $m$ be the least integer $m\ge\max(4,4B)$ satisfying
\[e^{-m}(m/2+B)\le M/2,\qquad e^{-m}\left[16+(m+2B)/M+2(m+2B+4)^2/M\right]\le1/2,\]
and set $T_0=e^{-m}$. Both expressions decrease for larger $m$, so this finite integer rule gives an explicit endpoint without any additional analytic hypothesis. For $0<T\le T_0$, put $\ell=\log(1/T)$ and
\[\varepsilon(T)=T\left[16+(\ell+2B)/M+2(\ell+2B+4)^2/M\right]\le1/2.\]
The remainder bounds and spectral positivity give $M/2\le K(x)\le M$ for $0\le x\le T$. Writing $s=\log(1/x)$ and $F=\log(K/M)$, direct differentiation gives
\[\left|F''(x)-\frac1{2Mx}\right|\le\frac8M+\frac{s+2B}{2M^2}+\frac{(s+2B+4)^2}{M^2}.\]
Since $x$ times each logarithmic polynomial on the right is increasing on this interval, $|2MxF''(x)-1|\le\varepsilon(T)$. These estimates use $|R|\le2x^2$, $|R'|\le4x$ and $|K'|\le s/2+B+2$.

For every finite positive partition $\sum_i t_i=T\le T_0$, let $a_i=t_i/T$, $\mathcal H(a)=\sum_i a_i\log(1/a_i)$, $p_i=K(t_i)/M$ and $d=K(T)/M$. Then
\[D:=\log\frac d{\prod_i p_i},\qquad
(1-\varepsilon)\frac{T\mathcal H(a)}{2M}\le D\le(1+\varepsilon)\frac{T\mathcal H(a)}{2M}.\]
Indeed the relative curvature bound follows from the preceding display and monotonicity of $x$ times its logarithmic polynomial. Integrating $F''$ over each binary-merge rectangle gives its nonnegative entropy increment; all merges telescope to $T\mathcal H(a)$. This proves uniformity in the number and aspect ratios of the legs.

Exactly $\prod_i p_i=d e^{-D}$ and $d-\prod_i p_i=d(1-e^{-D})$. Consequently, uniformly over all nontrivial partitions as $T\downarrow0$,
\[d-\prod_i p_i\sim1-\exp\!\left(-\frac{T\mathcal H(a)}{2M}\right).\]
The reset-minus-terminal reading at gain $G>0$ is exactly $GD\sim GT\mathcal H(a)/(2M)$. If $A=T\mathcal H(a)/(2M)$ tends to zero the overlap defect is asymptotic to $A$; if $A\to a>0$ it tends to $1-e^{-a}$; if $A\to\infty$ it tends to one and the product tends to zero. The last regime must not be linearized. For two legs $A=E(t,s)/M\to0$ uniformly, recovering $M(d-pq)\sim E(t,s)$ even for arbitrarily unequal legs. These are fixed-adjacent-overlap clock defects, not automatically the metric distance when every reading may move, nor a mounted physical realization theorem.

### Distance to compositional overlap data for any number of legs

Let $p_i=K(t_i)/M$, $d=K(T)/M$ and $P=\prod_i p_i$. On the short interval above the entropy estimate gives $d>P$ for any partition with at least two legs. The maximum-norm distance from $(p_1,\ldots,p_n,d)$ to data $(z_1,\ldots,z_n,\prod_i z_i)$ with $0<z_i<1$ is the unique root $\delta>0$ of
\[
 \prod_i\min(1,p_i+\delta)=d-\delta.
\]
At radius $t$, the largest possible product in the closed coordinate box is $\prod_i\min(1,p_i+t)$, and the terminal interval starts at $d-t$. Their first contact gives the equation. The intersection lies strictly before $t=d-P$, and the left side plus $t$ is continuous and strictly increasing. The closed minimizer takes all factors at their upper bounds. If any factor reaches one, strict overlap data approach that minimizer without attaining it. For comparison, if $d<P$, the distance solves $\prod_i\max(0,p_i-\delta)=d+\delta$, with all factors strictly positive at that root.

The correction can be quantified without linearizing the uncorrected product. Set $u_i=1-p_i$, $u_T=1-d$, $a(u)=-\log(1-u)$ and $D=\log(d/P)$. The root gives
\[
 D=a(u_T+\delta)-a(u_T)
   +\sum_i\bigl[a(u_i)-a((u_i-\delta)_+)\bigr].
\]
Since $U$ is increasing, $0<\delta\le\max_i u_i\le u_T$. For $T$ sufficiently small, integrating $a'(u)=1/(1-u)$ gives the uniform bounds
\[
 (1-2u_T)D\le\delta+\sum_i\min(u_i,\delta)\le D.
\]
In particular, on an equal mesh no cap is active and
\[
 \delta=(1+o(1))\frac{T\log n}{2M(n+1)}
\]
uniformly for integers $n\ge2$, even when the uncorrected product tends to zero. This compares adjustable overlap data. With adjacent overlaps fixed, the required change in the terminal reading is instead the raw product discrepancy derived above.

### The maximum distance uses at most four legs

Fix a sufficiently short span $T$ and an integer $n\ge2$. Let $\delta_m(T)$ be the distance just computed on the equal $m$-leg partition, with $\delta_1(T)=0$. Among positive $n$-leg partitions the supremum is
\[
 \sup_{t_i>0,\ \sum t_i=T}\delta(t_1,\ldots,t_n)
 =\max_{1\le m\le n}\delta_m(T).
\]
To prove this, fix a radius $0<\delta<1-p(T)$ and first allow $t_i=0$. Write $p(t)=K(t)/M$. Minimize the logarithm of the capped product at this radius. A leg with $p(t_i)+\delta<1$ contributes $g(t_i)=\log(p(t_i)+\delta)$, while any other leg contributes zero. There is an active candidate, since $t_1=T$ is active. If a minimizing partition has a positive inactive leg, transfer its entire length to an active leg. This strictly decreases the objective because $p$ decreases on the short interval. Thus every nonzero leg of a minimizer is active.

The relative curvature estimate above gives $(\log p)''>0$ and $p''>0$. Hence $g''>0$, because its numerator is $pp''-(p')^2+\delta p''$. Jensen's inequality makes the $m$ active legs equal. Conversely every equal $m$-leg candidate with $n-m$ zero legs is allowed on the closed simplex. The smallest capped product therefore comes from one of these candidates. Its first contact with $d-\delta$ occurs at the largest of their distance roots. Continuity permits approximation by positive legs.

The equal-mesh asymptotic has uniform relative error, and $\log m/(m+1)$ has a unique integer maximum at $m=4$. Its derivative changes sign between three and four, and $4^4>3^5$. The gap from four to every other integer is bounded below by its smaller gap to three or five. Thus on one sufficiently short interval, independently of $n$, the optimal effective count is $\min(n,4)$. For $n\le4$ the equal partition attains the maximum. For $n>4$ the supremum is approached by four equal macroscopic legs and $n-4$ legs tending to zero. Strict convexity and the active-leg argument exclude attainment with all lengths positive.

### Collective orthogonality on irregular RH partitions

Use the complete RH translation vector $f$ above and set $U(t)=M-K(t)$. Write $L(t)=\log(1/t)$ and
\[
 U(t)=\tfrac12tL(t)-c_0t-R(t),\qquad |R(t)|\le2t^2,\qquad |R''(t)|\le4.
\]
For a finite partition $0=x_0<x_1<\cdots<x_N=T$ with $T$ sufficiently small, put $t_i=x_i-x_{i-1}$ and $v_i=(f(x_i)-f(x_{i-1}))/\sqrt{2U(t_i)/M}$. Its normalized Gram matrix is $G=I-W$, where $W$ is real symmetric, has zero diagonal and has positive off-diagonal entries. Indeed $K''(t)=1/(2t)+R''(t)>0$ for $0<t<T<1/8$. For two different intervals $I_i,I_j$ the negative increment covariance is the integral of $K''(y-x)/M$ over $x\in I_i,y\in I_j$ when $i<j$. Adjacent intervals are allowed, since $1/(y-x)$ is integrable over the touching rectangle. Thus $\|G-I\|=\lambda_{\max}(W)$, by replacing a test vector with its entrywise absolute values.

For each contiguous block $B$ of intervals let $T_B=\sum_{i\in B}t_i$. Also put
\[
 d_i=U(x_i)-U(x_{i-1})+U(T-x_{i-1})-U(T-x_i).
\]
Then the following bounds hold for arbitrary mesh ratios:
\[
 \max_B\left(1-\frac{U(T_B)}{\sum_{i\in B}U(t_i)}\right)
 \le \|G-I\|
 \le \max_i\left(1-\frac{d_i}{2U(t_i)}\right)
 \le 1-\min_i\frac{t_iU'(T)}{U(t_i)} .
\]
For the lower bound, use the block test vector with coordinates $\sqrt{U(t_i)}$; its Gram energy telescopes to $U(T_B)$. For the upper bound take the positive Schur weights $\sqrt{U(t_i)}$ on the whole partition. Pairing each increment with the sum of all increments gives exactly $d_i$, so the weighted row sum of $W$ is $1-d_i/(2U(t_i))$. Finally $U$ is increasing and concave on the chosen short interval, so $d_i\ge2t_iU'(T)$. These bounds concern the complete Gram operator.

An equivalent dyadic norm test keeps all cross-cell interactions. Use three adjacent dyadic grids such that each pair $x\ne y$ lies in a grid interval $J$ with $|J|\le12|x-y|$. Keep scales $|J|\le16T$ and define the symmetric zero-diagonal matrix
\[
 D_{ij}=\sum_J\frac{|I_i\cap J|\,|I_j\cap J|}{|J|\sqrt{U(t_i)U(t_j)}}\qquad(i\ne j).
\]
Only intervals meeting both cells enter. For distinct $x,y$ one term has reciprocal length at least $1/(12|x-y|)$, and a geometric sum over scales in the three grids is at most $6/|x-y|$. Integrating and using $1/2-4T\le tK''(t)\le1/2+4T$ gives
\[
 \frac{1/2-4T}{12}\|D\|\le\|G-I\|\le6(1/2+4T)\|D\|.
\]
The comparison uses entrywise nonnegativity and the Perron value for each norm. The zero diagonal matters because self-interaction across a tile is absent from the original increment defect.

Let $p_i=t_i/T_B$ and $H_B=-\sum_{i\in B}p_i\log p_i$ within a block. Its exact lower test is
\[
 1-\frac{U(T_B)}{\sum_{i\in B}U(t_i)}
 =\frac{H_B+O(T_B)}{L(T_B)+H_B-2c_0+O(T_B)},
\]
with absolute remainder bounds $8T_B$ in the numerator and $4T_B$ in the denominator, independently of the partition. This follows from $\sum t_i^2\le T_B^2$. In a sequence of shrinking partitions, small individual pairwise correlations therefore need not imply collective orthogonality.

For example, let $T=e^{-s}$ and put a block of length $e^{-3s}$ at the start. Divide it into $N=\lceil e^{s^2}\rceil$ equal increments and leave the remaining interval undivided. The entropy of the whole partition tends to zero, since the fine block has relative length $e^{-2s}$. Its own entropy is $\log N\sim s^2$, whereas $L(T_B)=3s$. The block lower bound tends to one. The Gram matrix is positive semidefinite and $W$ is entrywise nonnegative, so $\|G-I\|\le1$. Thus the collective defect tends to one despite vanishing global entropy. This example identifies the need to control local partitions when comparing a complete RH readout with orthogonal native increments.

On an equal mesh $t_i=h=T/N$, the same bounds give precise conditioning even when the minimum eigenvalue tends to zero. Since $\lambda_{\min}(G)=1-\|G-I\|$,
\[
 \frac{hU'(T)}{U(h)}\le\lambda_{\min}(G)
 \le\frac{U(T)}{N U(h)}.
\]
The two numerators, after factoring the common $h/2$, are $\log(1/T)-1-2c_0+O(T)$ and $\log(1/T)-2c_0+O(T)$, respectively. Hence
\[
 \lambda_{\min}(G)=(1+o(1))\frac{\log(1/T)}{\log(N/T)}
\]
uniformly in $N$, including meshes for which $\log N/\log(1/T)$ tends to infinity. For recovery of coefficients from the raw Hilbert vector $\sum a_i v_i$, the inverse on its image has norm $(1+o(1))\sqrt{\log(N/T)/\log(1/T)}$. For recovery from the individual inner products with each $v_i$, the Gram inverse instead has norm $(1+o(1))\log(N/T)/\log(1/T)$. These rates are for the complete calibrated RH vectors and use their exact norm geometry.

### Collective orthogonality on an equal RH mesh

Use the complete background-corrected RH translation vector $f$, with $\langle f(x),f(y)\rangle=K(x-y)/M$. The pinned cusp is $K(t)=M+\tfrac12t\log t+c_0t+R(t)$, with $|R''|\le4$ and $R'$ extending continuously to zero. Divide a total span $T$ into $m\ge2$ equal legs of length $h=T/m$, and normalize the increments to unit vectors. Their Hermitian Gram matrix $G_m$ has diagonal one and lag-$k$ entry
\[
 (G_m)_{i,i+k}=\frac{2K(kh)-K((k-1)h)-K((k+1)h)}{2U(h)},\qquad U=M-K.
\]
These entries are negative for $T<1/8$: $K''(t)=1/(2t)+R''(t)>0$. This sign concerns successive forward increments, not the endpoint residuals at a join.

Put $L_h=2U(h)/h=\log(1/h)-2c_0+O(h)$, and let $A_m$ have zero diagonal and lag entries
\[
 a_k=(k+1)\log(k+1)-2k\log k+(k-1)\log(k-1),\quad 0\log0=0.
\]
The derivative bound on $R$ gives
\[
 G_m-I=-\frac{A_m}{2L_h}+E_m,\qquad
 \|E_m\|\le\frac{4T}{L_h}.
\]
Indeed each remainder second difference has modulus at most $4h^2$. Convexity gives $a_k>0$; double telescoping gives $m^{-1}\mathbf1^{\mathsf T}A_m\mathbf1=2\log m$, while the maximal row sum is at most $2\log m+C$. Hence, uniformly over all $m\ge2$,
\[
 \left|\|G_m-I\|-\frac{\log m}{L_h}\right|
 \le\frac{C+4T}{L_h}.
\]
The row bound applies to arbitrary complex coefficients, so this is an operator-norm statement for the entire Hermitian Gram matrix.

For fixed $m$, the precise limit is $\log(1/T)(G_m-I)\to-A_m/2$, not a claim that its norm constant always equals $\log m$. For $m=2$ that constant is exactly $\log2$. If $m\to\infty$ while $T\to0$, the defect is asymptotic to $\log m/\log(m/T)$. Consequently collective orthogonality holds exactly when $\log m=o(\log(1/T))$. For $m\asymp T^{-a}$ the defect tends to $a/(1+a)$; if $\log m/\log(1/T)\to\infty$, it tends to one, despite every individual off-diagonal entry tending to zero.

For a general partition, a safe multiscale criterion is the full weighted Schur-row bound from the irregular-partition theorem: if $\max_i[1-d_i/(2U(t_i))]\to0$, then the entire Gram tends to identity. Conversely every contiguous block must have $1-U(T_B)/\sum_{i\in B}U(t_i)\to0$ uniformly if the operator defect vanishes. No sufficiency of local block entropy alone is asserted. These statements concern the complete RH orbit and do not supply a mounted physical calibration or a new Lean verification.
