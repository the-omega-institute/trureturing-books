# I.6 CM Multilevel Elimination and Signed Gamma Comparison

The [cell Schur reduction](appendix-b-cm-schur-inverses.md#sec-ou-appb-cm-complete-schur) leaves an inverse-operator cost between finite-cell positivity and continuous Weil positivity. Enlarging the finite space must also update the remaining operator. This page derives the complete two-level elimination identity, certifies the corrected $5/8$ Gamma comparison in a $2048$-cell probe, then uses finer probes to exclude every scalar Gamma sufficient certificate for this fixed split. It then retains the signed inverse response and applies the Gamma bound only to the trial solve's complete residual. A fine-cell projection plus an explicit error matrix certifies the actual trial's complete residual upper bound. An exact $8192$-cell witness then excludes the accompanying $335/32$ continuous gap; the general residual method still needs a viable continuous lower bound. Gamma interpolation inside the original interval reduces this gap to a tail floor and a finite matrix criterion for the complete projected residual, allowing inexact trial moments. All continuous arguments below are manual derivations (`ARGUED`); finite computation is not Lean verification.

We study the length-ten CM form, retaining the complete Gamma kernel, all $322$ signed arithmetic terms and the primitive corrections at $25,625,15625$, without assuming RH or CM zero location. Its status differs from the [RH and Dirichlet GRH verification](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) discussed in Chapter 3, whose baseline is the compact edition of about $76\,000$ lines and the Brox and Rubinstein simplifications: a new certificate at finite support does not extend to general Hecke, Dedekind or Artin GRH, or prove zero simplicity.

## The Next Inverse Must Include the Schur Correction {#sec-ou-appb-cm-two-level}

Retain the complete closed form $\mathfrak w$, operator $\mathcal L$ and cell-average projections $P_N$. Fix $R=10$ and write $P=P_{256}$, $Q=I-P$, $\iota=\iota_{256}$. Let $D$ be the self-adjoint operator associated with the restriction of $\mathfrak w$ to $Q\mathcal H_{10}$, and put $B=Q\mathcal L\iota$, $M=\iota^*\mathcal L\iota$. This section does not yet require positivity of the whole $D$.

Let $J_1,J_2$ isometrically embed the detail spaces $P_{512}-P_{256}$ and $P_{1024}-P_{512}$, respectively, and set

$$
\begin{aligned}
D_1&=J_1^*DJ_1,& C_1&=J_1^*B,\\
D_2&=J_2^*DJ_2,& C_2&=J_2^*B,& F&=J_2^*DJ_1.
\end{aligned}
$$

Cell steps belong to $\operatorname{Dom}\mathcal L$, so the actions on these finite columns are defined. First assume $D_1\succ0$ and define

$$
\begin{aligned}
Z_1&=D_1^{-1}C_1,&S_1&=M-C_1^*D_1^{-1}C_1,\\
E_2&=D_2-FD_1^{-1}F^*,& B_2&=C_2-FZ_1,\\
K_2&=J_2-J_1D_1^{-1}F^*.
\end{aligned}
$$

Direct multiplication gives $J_1^*DK_2=0$, $K_2^*DK_2=E_2$ and $J_2^*DK_2=E_2$. Thus the second level must invert $E_2$. For example, with $D=\left(\begin{smallmatrix}1&1\\1&2\end{smallmatrix}\right)$ and $r=(0,1)$, the true inverse cost is $r^*D^{-1}r=1$; directly using the uncorrected second block $2$ gives only $1/2$.

If $E_2\succ0$, put

$$
\begin{aligned}
W_1&=J_1Z_1,&R_1&=B-DW_1,\\
W_2&=W_1+K_2E_2^{-1}B_2,&R_2&=B-DW_2,\\
S_2&=S_1-B_2^*E_2^{-1}B_2.
\end{aligned}
$$

From $J_1^*R_1=0$, $J_2^*R_1=B_2$ and the products above, we obtain $J_1^*R_2=J_2^*R_2=0$, placing the range of $R_2$ in $Q_{1024}\mathcal H_{10}$. Set $J_F=(J_1,J_2)$, $H=J_F^*DJ_F$ and $C=J_F^*B$. Solving the two finite block equations gives

$$
W_2=J_FH^{-1}C,\qquad
S_2=M-C^*H^{-1}C.
$$

This is exactly elimination on all of $P_{1024}-P_{256}$ at once. If additionally $D\succeq\delta I$ for $\delta>0$, Galerkin orthogonality between $W_2-W_1$ and $R_2$ removes the cross term, giving

$$
\begin{aligned}
R_1^*D^{-1}R_1
 &=B_2^*E_2^{-1}B_2+R_2^*D^{-1}R_2,\\
S_\infty&=S_2-R_2^*D^{-1}R_2.
\end{aligned}
$$

Square completion uses only the closed form and the bounded inverse of $D$, with no finite upper bound on this unbounded operator. It also shows that a finer finite inverse subtracts part of the cost while leaving an orthogonal solve residual that must be retained.

## Retaining Signs Certifies a Finite $5/8$ Comparison {#sec-ou-appb-cm-signed-gamma-probe}

Eliminate the signed finite details before applying a Gamma weight to the remaining operator. Let $T=Q_{1024}$, $F_h=T\mathcal L J_F$, and let $D_h$ denote the operator associated with the complete form restricted to $T\mathcal H_{10}$. The remaining form corresponds to

$$
E_\infty=D_h-F_hH^{-1}F_h^*.
$$

The finite columns of $F_h$ lie in the Hilbert space, making it bounded. The second term is a bounded finite-rank perturbation, so $E_\infty$ still corresponds to a closed form bounded below. Using $D_h^{-1}$ alone would omit this correction.

First test on $\Pi=P_{2048}-P_{1024}$. Also using $\Pi$ for the projection onto its range, define

$$
\begin{aligned}
F_p&=\Pi\mathcal L J_F,&D_p&=\Pi\mathcal L\Pi,\\
G_p&=\Pi\mathcal G\Pi,&
E_p&=D_p-F_pH^{-1}F_p^*.
\end{aligned}
$$

These finite compressions all use the complete Gamma kernel. The [complete generators, rational enclosures and acceptance receipt](https://github.com/the-omega-institute/trureturing-books/issues/4122) certify

$$
E_p\succeq\frac58G_p.
$$

Acceptance checks the joint matrix

$$
\begin{pmatrix}
H&F_p^*\\ F_p&D_p-\frac58G_p
\end{pmatrix}\succ0.
$$

This also proves $H\succ0$. Square completion on $H$ then gives the finite comparison without constructing an approximate Schur inverse. Strict positivity here still concerns only the finite probe space.

Rational coordinates avoid square roots from Haar normalization. In the normalized indicator basis for $2048$ cells, use differences spanning $8,4,2$ cells, with entries $+1$ on the first half and $-1$ on the second. At each level pair reflected positions $j,j'$ and form $h_j-\sigma h_{j'}$, $\sigma=\pm1$. Reflection reverses the original difference's sign, so these span the space with reflection eigenvalue $\sigma$. The three levels supply $128,256,512$ columns, totaling $896$; denote their matrix by $U_\sigma$. Its columns are orthogonal and span the corresponding parity space of $P_{2048}-P_{256}$.

Let $\mathsf T_{2048},\mathsf G_{2048}$ be the complete Weil and Gamma cell compressions, and let $T_c$ be the $Q_{1024}$ projection in these cell coordinates. A rational congruence represents the joint matrix as

$$
A_\sigma=U_\sigma^*
 \left(\mathsf T_{2048}-\frac58T_c\mathsf G_{2048}T_c\right)U_\sigma.
$$

The program encloses all $2048$ Toeplitz coefficients afresh. At each distance the exponential series uses between $16$ and $20480$ terms with an explicit geometric remainder; this does not truncate the operator's Gamma tail. The arithmetic part retains all $322$ original signs and the three primitive corrections. Coefficients are approximated rationally with denominator $2^{40}$. If each Weil and Gamma coefficient has error at most $e_c,e_g$, respectively, and $b_i$ is the absolute sum of column $i$, the kernel error in each parity block is at most

$$
\max_i b_i\sum_jb_j\,e_c
 +\frac58\max_{i\text{ in high}}b_i
              \sum_{j\text{ in high}}b_j\,e_g.
$$

The second term includes only the $512$ columns at the highest level. Entrywise absolute sums and the symmetric row bound prove this estimate for arbitrary complex coefficient combinations.

Numerical factorization only chooses lower-triangular rational candidates $L_0,Z_0$ with denominator $2^{26}$. Acceptance computes factor and inverse residuals with integer dot products, first using Cauchy's inequality to bound every absolute partial sum and exclude $64$-bit overflow. Including kernel error in $\varepsilon$, both blocks satisfy

$$
\begin{aligned}
\|A_\sigma-L_0L_0^*\|_2&\le\varepsilon<\frac1{10000},\\
\|I-L_0Z_0\|_2&\le\rho<1,\\
\frac{(1-\rho)^2}{\|Z_0\|_F^2}&>\frac1{1000}.
\end{aligned}
$$

The first line uses symmetric row sums; the second uses both row and column sums. Since $L_0^{-1}=Z_0(L_0Z_0)^{-1}$, the last line bounds $L_0L_0^*$ below by more than the entire error, proving $A_\sigma\succ0$. These are factor budgets in the stated rational coordinates, not a continuous operator gap. Neither numerical eigenvalues nor numerical quadrature enter acceptance.

## Continuous Sufficient Conditions and Their Scalar Obstruction {#sec-ou-appb-cm-multilevel-lift}

Let $A_h$ be the operator associated with the complete Gamma form restricted to $Q_{1024}\mathcal H_{10}$. The zero-cell-mean Robin bound gives $A_h\succeq\tau_0(\pi\cdot1024/10)I\succ0$, without a strict Fourier cutoff. A precise sufficient condition for lifting the finite certificate to the complete length-ten form is

$$
E_\infty\succeq\frac58A_h,\qquad
S_2-\frac85R_2^*A_h^{-1}R_2\succeq0.
$$

These are continuous sufficient conditions, not consequences of the preceding finite computation; the obstruction below shows they cannot hold together for this fixed split. If the first holds, then together with $H\succ0$ it makes $D$ strictly positive by a bounded invertible block-triangular transformation. For $r\in Q_{1024}\mathcal H_{10}$, square completion gives

$$
\langle r,E_\infty^{-1}r\rangle
 =\sup_{v\in Q_{1024}\mathcal H_{10}\cap\mathcal Q}
 \left(2\operatorname{Re}\langle v,r\rangle
                       -\langle v,E_\infty v\rangle_{\rm form}\right)
 \le\frac85\langle r,A_h^{-1}r\rangle.
$$

The supremum is attained at $v=E_\infty^{-1}r$. The last step compares closed forms and does not require commuting operators. Completing the square again in the finite–continuous blocks of $D$ gives

$$
R_2^*D^{-1}R_2=R_2^*E_\infty^{-1}R_2,\qquad
S_\infty=S_2-R_2^*E_\infty^{-1}R_2.
$$

Thus the two continuous conditions do imply $S_\infty\succeq0$. Conversely, a finite probe checks only some directions of $E_\infty-(5/8)A_h$, while a finite variational probe of the Gamma inverse gives only a lower bound on inverse cost. Neither supplies the continuous lower bound or inverse-cost upper bound required here.

### Enclosing the Gamma Inverse Cost with the Complete Solve Residual {#sec-ou-appb-cm-gamma-residual-upper}

The second condition requires an upper bound; adding finite variational tests cannot supply it. The established Gamma positivity instead turns a trial solve's complete residual into a matrix error bound. The following remains a manual derivation (`ARGUED`) and does not assume the unproved comparison $E_\infty\succeq(5/8)A_h$.

First fix a usable rational constant. Since $\pi>25/8$, we have $\pi\cdot1024/10>320$. Each summand of $\tau_0(c)$ strictly increases with $c>0$; retaining only its first $1024$ positive terms gives

$$
A_h\succeq\tau_0(\pi\cdot1024/10)I\succ15I,
\qquad
\sum_{j=0}^{1023}
 \frac{16\cdot320^2}{(2j+1)((2j+1)^2+4\cdot320^2)}>15.
$$

The last inequality is finite rational arithmetic, verifiable by clearing denominators; all remaining Gamma terms stay nonnegative. Thus $\|A_h^{-1}\|\le1/15$ is available without continuous Weil positivity.

Let $Z:\mathbb C^{256}\to\operatorname{Dom}A_h$ be any linear trial solve, and define

$$
\begin{aligned}
\mathcal E_Z&=R_2-A_hZ,\\
\mathsf J_Z&=Z^*R_2+R_2^*Z-Z^*A_hZ,\\
\mathsf C&=R_2^*A_h^{-1}R_2.
\end{aligned}
$$

In the orthonormal coarse-cell coefficient coordinates, expand $\mathcal E_Z^*A_h^{-1}\mathcal E_Z$ and use $A_h^{-1}A_hZ=Z$ to obtain the exact identity and enclosure

$$
\begin{aligned}
\mathsf C&=\mathsf J_Z+
                  \mathcal E_Z^*A_h^{-1}\mathcal E_Z,\\
\mathsf J_Z&\preceq\mathsf C
 \preceq\mathsf J_Z+\frac1{15}\mathcal E_Z^*\mathcal E_Z.
\end{aligned}
$$

Every product is defined: the finitely many columns of $A_hZ$ lie in the Hilbert space and $A_h^{-1}$ is bounded. The columns of $R_2$ need not belong to $\operatorname{Dom}A_h$. The same finite trial solve now yields both bounds, with width controlled by the complete residual Gram matrix.

**How is the complete residual computed?** Take $m>1024$ divisible by $1024$ and choose the columns of $Z$ as step functions in $P_m-P_{1024}$. The preceding [logarithmic boundary action](appendix-b-cm-schur-inverses.md#sec-ou-appb-cm-complete-schur) proves that these functions belong to $\operatorname{Dom}\mathcal G$, hence to $\operatorname{Dom}A_h$, with $A_hZ=T\mathcal GZ$. Put $U=\iota-W_2$. Since $R_2=T\mathcal L U$, the residual is

$$
\begin{aligned}
\mathcal E_Z&=T\mathcal K_Z,\\
\mathcal K_Z&=(a_0I+V)U+\mathcal G(U-Z),\\
\mathcal E_Z^*\mathcal E_Z
 &=\mathcal K_Z^*\mathcal K_Z
   -(P_{1024}\mathcal K_Z)^*(P_{1024}\mathcal K_Z).
\end{aligned}
$$

The boundary jumps of $U-Z$ give the complete logarithmic-kernel expression for $\mathcal G(U-Z)$. Combine jumps at shared boundaries before integrating with the existing singular templates, preserving cancellation. The operator $V$ still retains all $322$ signed arithmetic terms and all three primitive corrections. Computing $\mathsf J_Z$ requires only complete finite-cell pairings, but the residual Gram requires integration over the whole interval. Even an exact finite Galerkin solve gives only $(P_m-P_{1024})\mathcal E_Z=0$, not $\mathcal E_Z=0$. Replacing the complete norm by $\|P_m\mathcal E_Z\|$ turns the needed upper bound into a lower bound. Nor can a finer-cell Gamma restriction bound directly replace $15$: $A_h^{-1}$ still retains coupling between details and the tail.

**Acceptance with finite precision.** Suppose enclosed matrices and nonnegative constants satisfy

$$
\begin{aligned}
S_2&\succeq\underline S,&
\mathsf J_Z&\preceq\widehat J+\varepsilon_JI,\\
\mathcal E_0^*\mathcal E_0&\preceq\widehat\Gamma,&
\|\mathcal E_0\|&\le b,&
\|\mathcal E_Z-\mathcal E_0\|&\le\varepsilon_E.
\end{aligned}
$$

These norms are operator norms from the coarse-cell Euclidean coefficient space to the complete $L^2$ space. The allowance $\varepsilon_E$ must cover the finite $H$-solve error and continuous kernel approximation error. The matrix $\widehat\Gamma$ must cover the complete integral's enclosure error; a projected cell residual does not suffice. Expanding the squared norm for any coefficient vector and applying Cauchy's inequality gives

$$
\begin{aligned}
\mathsf C\preceq\widehat C
 &=\widehat J+\frac1{15}\widehat\Gamma
  +\left(\varepsilon_J+
       \frac{2b\varepsilon_E+\varepsilon_E^2}{15}\right)I,\\
\underline S-\frac85\widehat C\succeq0
 &\quad\Longrightarrow\quad
 S_2-\frac85R_2^*A_h^{-1}R_2\succeq0.
\end{aligned}
$$

This inverse-cost enclosure remains valid. For the fixed coarse space and retained details here, however, the obstruction below shows that more accurate residual integration cannot make the two sufficient conditions hold together.

### Why the Fixed Split Excludes Every Scalar Gamma Certificate {#sec-ou-appb-cm-signed-gamma-scalar-obstruction}

The finite $5/8$ comparison retains every arithmetic sign but tests only one detail level. A finer variational probe gives a different conclusion: for the fixed $P_{256}/P_{1024}$ split, no positive scalar satisfies both conditions

$$
\nexists\theta>0:\qquad
E_\infty\succeq\theta A_h,
\qquad S_2-\theta^{-1}\mathsf C\succeq0.
$$

This remains a manual derivation (`ARGUED`), with its finite part supported by the [integer inputs, rational kernel enclosures and exact acceptance](https://github.com/the-omega-institute/trureturing-books/issues/5765). The kernel enclosures retain the complete Gamma energy, all $322$ signed arithmetic terms and the primitive corrections at $25,625,15625$. Neither floating eigenvalues nor numerical quadrature enter acceptance.

**The inverse cost requires $\theta>3/4$.** Take the coarse vector $x$ in the acceptance input and put $u=(\iota-W_2)x$. In orthonormal cell coordinates, choose a rational candidate $\widetilde u\in P_{1024}\mathcal H_{10}$ with the same coarse projection. Rational factors verify $\mathsf T_{1024}\succeq\eta I$, hence $H\succeq\eta I$, where $\eta=1/100000$. Write

$$
\begin{aligned}
e&=(P_{1024}-P_{256})\mathcal L\widetilde u,&
\sigma&=\mathfrak w(\widetilde u),&
d&=\|e\|/\eta,\\
\|\widetilde u-u\|&\le d,&
0&<\sigma-\|e\|^2/\eta
 \le x^*S_2x\le\sigma.
\end{aligned}
$$

These bounds follow from the finite $H$-equation residual and square completion, covering the solve error. Now take a rational probe $v\in(P_{4096}-P_{1024})\mathcal H_{10}$. Let $\beta<128$ be the certified rational absolute row-sum upper bound for the complete cell compression, so $\|\mathsf T_{4096}\|\le\beta$; this bound applies only to the finite compression, not the unbounded continuous operator $\mathcal L$. Since $v\in P_{4096}$ and $\widetilde u-u\in P_{1024}$, the Gamma inverse variational formula gives

$$
\begin{aligned}
\ell&=2\operatorname{Re}\langle v,\mathcal L\widetilde u\rangle
        -\mathfrak g(v),\\
x^*\mathsf Cx&\ge\ell-2\beta\|v\|d
 >\frac34\sigma\ge\frac34x^*S_2x>0.
\end{aligned}
$$

The exact program accepts the strict inequality using rational intervals, including norm upper bounds and all solve errors. The second sufficient condition therefore requires $\theta>3/4$. This is a variational lower bound on inverse cost; it neither substitutes a projected residual for a complete residual upper bound nor requires assembling the complete residual Gram.

**The signed Schur comparison requires $\theta<7/10$.** Choose a separate rational vector $y\in(P_{2048}-P_{256})\mathcal H_{10}$ and put $v_0=Q_{1024}y$. Square completion on the finite detail block $H$ shows that the first sufficient condition would imply $\mathfrak w(y)\ge\theta\mathfrak g(v_0)$. The same exact acceptance gives

$$
\mathfrak g(v_0)>0,\qquad
\theta\le\frac{\mathfrak w(y)}{\mathfrak g(v_0)}<\frac7{10}.
$$

The incompatible bounds exclude every positive scalar Gamma sufficient certificate for this fixed split, including $\theta=5/8$. The finite $2048$-cell $5/8$ comparison remains valid; the new obstruction uses $4096$-cell directions it did not test. It proves neither that either condition is individually impossible nor that the complete Weil form has a negative direction.

### Smallest Eigenvalues of the Complete Dyadic Cell Compressions {#sec-ou-appb-cm-4096-toeplitz}

The complete signed matrix $\mathsf T_{4096}$ itself has a positive but smaller margin than the one certified on $1024$ cells. In the orthonormal cell basis, the bounds are

$$
\frac{3079}{10^9}<\lambda_{\min}(\mathsf T_{4096})<\frac{3080}{10^9}.
$$

This is a rational certificate with a written proof (`ARGUED`). It uses the existing $4096$-cell coefficient intervals, including the complete Gamma kernel, all $322$ signed arithmetic terms and the three primitive corrections. The lower bound checks all directions on the finer grid. The upper bound shows that the $1024$-cell floor $1/100000$ cannot be used on that grid. [Original coefficient enclosures](https://github.com/the-omega-institute/trureturing-books/issues/5765) · [Finite certificate](https://github.com/the-omega-institute/trureturing-books/issues/5835)

Let $d_j$ be the integer midpoint numerator at lag $j$, using denominator $2\cdot10^{40}$. Subtract from $d_0$ both the required lower floor in these units and an upper bound on the absolute row-sum error of the midpoint. If the original endpoints are $\ell_j,h_j$ in units of $10^{-40}$, the integer allowance for that error is $(h_0-\ell_0)+2\sum_{j>0}(h_j-\ell_j)$. Positive definiteness of the resulting Toeplitz matrix $T$ certifies the lower bound for every matrix in the input intervals.

Use rounding to the nearest integer with ties rounded upwards. Set $Q=2^{80}$, $p_0=(Q)$ and $r_0=(Qd_0)$. At order $m$, append a zero to $p_{m-1}$ to obtain $\widetilde p$. Append $s_m=\sum_{j<m}d_{m-j}(p_{m-1})_j$ to $r_{m-1}$ to obtain $\widetilde r$. If $J$ reverses the $m+1$ coordinates, use

$$
\begin{aligned}
k_m&=\operatorname{round}\left(-\frac{Q s_m}{(r_{m-1})_0}\right),\\
p_m&=\operatorname{round}\bigl(\widetilde p+(k_m/Q)J\widetilde p\bigr),\\
r_m&=\operatorname{round}\bigl(\widetilde r+(k_m/Q)J\widetilde r\bigr).
\end{aligned}
$$

The last coordinate of the extended action is exactly $s_m$. Reversal commutes with each leading Toeplitz block $T_{m+1}$. A bound $e$ for the previous maximum coordinate error therefore grows by at most $(1+|k_m|/Q)e$ before rounding. Start at $e=0$, and at each step replace it by $\lceil(1+|k_m|/Q)e\rceil+\lceil(|d_0|+2\sum_{j>0}|d_j|)/2\rceil+1$. The second term covers rounding the entries of $p_m$, and the last term covers rounding the action entries. This encloses $T_{m+1}p_m$ around $r_m$ at every order.

Use $Jp_m/Q$ as column $m$ of an upper triangular basis, padding with zeros. Its diagonal is one. An off-diagonal Gram entry is bounded by the earlier column's absolute sum times a bound for the later column's action on the earlier coordinates. All these bounds use the complete signed matrix. In the original coefficient units, the Gram diagonal is greater than $0.4589$ throughout and each off-diagonal absolute row sum is below $0.001291$. Strict diagonal dominance proves positive definiteness. For the upper bound, run the same rounded recurrence on the midpoint shifted only by $3080/10^9$, stopping when the first component of $r_m$ is nonpositive. It stops at order $4095$. Direct evaluation of this integer vector against the original coefficient intervals gives a Rayleigh quotient between $3.0796736\cdot10^{-6}$ and $3.0796739\cdot10^{-6}$. The same lower bound holds on the detail subspace $P_{4096}-P_{256}$. The signed residual criterion below can therefore use $H_{4096}\succ0$ as its finite input.

Bisecting each cell gives another complete Toeplitz matrix with smallest eigenvalue satisfying

$$
\frac{2118}{10^9}<\lambda_{\min}(\mathsf T_{8192})<\frac{2119}{10^9}.
$$

Recompute the cell integral enclosures of the complete Gamma kernel at $\Delta=10/8192$ and add all $322$ signed arithmetic terms, including the three primitive corrections. With $Q=2^{96}$, the same rounded recurrence after subtracting $2118/10^9$ and the coefficient error gives Gram diagonals above $0.3676$ and absolute off-diagonal row sums below $5.31\cdot10^{-7}$. The upper-bound recurrence subtracts only $2119/10^9$ and stops at order $8191$. Evaluating the integer vector directly in the original coefficient intervals gives a Rayleigh quotient strictly between $2.1182959\cdot10^{-6}$ and $2.1182961\cdot10^{-6}$. Thus $H_{8192}\succ0$, and the $4096$-cell lower bound fails on the finer grid. Positivity of the continuous complement and its inverse cost still require separate bounds. [8192-cell rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/5860)

The scalar obstruction concerns the sufficient conditions that replace the entire inverse cost by $\theta^{-1}\mathsf C$. A trial solve for the signed operator, followed by a bound on its remaining error, can retain the actual response in different coarse-cell directions. We now derive this alternative condition and its complete residual.

### A Direction-Dependent Certificate from Zero Cell Means {#sec-ou-appb-cm-zero-means-schur}

Take the whole $1024$-cell space as the coarse space. On $Q_{1024}\mathcal H_{10}$ take $A=A_h$, $B=A^{-1/2}$ and $K=Q_{1024}(a_0I+V)Q_{1024}$. Denote the complete coarse compression and coupling by $M_0=\iota_{1024}^*\mathcal L\iota_{1024}$ and $R=Q_{1024}\mathcal L\iota_{1024}$. For a finer grid with $m>1024$ divisible by $1024$, put $\mathcal S=(P_m-P_{1024})\mathcal H_{10}$. The positive floor of $A$ makes $B$ bounded and self-adjoint. The normalized coordinate splits orthogonally as $z=v+w$ with $v\in B\mathcal S$. Symmetry moves the orthogonality through $B$, giving $Bw\perp\mathcal S$. Since $Bw$ belongs to $Q_{1024}\mathcal H_{10}$, it has zero means on the fine cells. The zero-mean Gamma bound therefore gives $\|w\|^2\ge\tau_m\|Bw\|^2$, where $\tau_m=\tau_0(\pi m/10)$.

If $\operatorname{Re}\langle u,Ku\rangle\ge-\beta\|u\|^2$ and $\tau_m>\beta$, the remaining diagonal form pays $(\tau_m-\beta)\|Bw\|^2$. The signed mixed term pairs $Bw$ with $R x+KBv$. Write the retained part as $v=By$, $y\in\mathcal S$, and set $a=B^2y=A^{-1}y$. The [Lean Schur criterion](lean:D5/S3/HilbertOperators/GammaDirectionalSchur.nonnegative_of_directional_schur_bound) gives nonnegativity of the full normalized form if the following inequality holds for all $x\in\mathbb C^{1024}$ and $y\in\mathcal S$.

$$
\langle x,M_0x\rangle+\operatorname{Re}\langle y,a\rangle
+\operatorname{Re}\langle a,Ka\rangle+2\operatorname{Re}\langle a,Rx\rangle
\ \ge\ \frac{\|Rx+Ka\|^2}{\tau_m-\beta}.
$$

The triangle inequality and two-coordinate Cauchy–Schwarz show that a uniform positive gap $g$ of the full normalized form pays this joint debit when $(\rho^2+(\kappa\gamma)^2)/(\tau_m-\beta)\le g$, where $\rho,\kappa,\gamma$ bound $R,K,B$. The Schur criterion uses the actual signed residual in each retained direction. A proof of the concrete inequality also requires the Gamma operator realization used here and verification of the full retained Gram matrix. The established $\tau_{524288}>27.95$ and the bound $K\succeq-27.44I$ give a positive denominator for this split. The conditional $2048$-cell inverse certificate concerns a different split and its proposed lower bound $335/32$ is excluded by a finite witness. [Zero-cell-mean constants](appendix-b-cm-localization.md#sec-ou-appb-cm-complement) · [Exact obstruction](https://github.com/the-omega-institute/trureturing-books/issues/5883)

### Applying the Gamma Bound Only to the Signed Solve Residual {#sec-ou-appb-cm-signed-residual-certificate}

Let $N>256$ be divisible by $256$, let $J_N$ isometrically embed $P_N-P_{256}$, and put $T_N=I-P_N$. Redefine all retained blocks rather than carrying over the remaining operator from a smaller split:

$$
\begin{aligned}
H_N&=J_N^*\mathcal L J_N,& C_N&=J_N^*\mathcal L\iota,\\
U_N&=\iota-J_NH_N^{-1}C_N,&
S_N&=M-C_N^*H_N^{-1}C_N,\\
F_N&=T_N\mathcal L J_N,& R_N&=T_N\mathcal L U_N,\\
E_N&=D_N-F_NH_N^{-1}F_N^*.
\end{aligned}
$$

Assume $H_N\succ0$. Here $D_N$ is the operator associated with the complete closed form restricted to $T_N\mathcal H_{10}$; $A_N$ is the Gamma form operator on the same space. Since the columns of $J_N$ belong to $\operatorname{Dom}\mathcal L$, $F_N$ is bounded, and the finite-rank correction leaves the operator domain of $D_N$ unchanged.

Assume further that the continuous lower bound $E_N\succeq\gamma I$ has been proved independently, where $\gamma>0$. Then $E_N^{-1}$ is bounded. For any finite-column map $Z:\mathbb C^{256}\to\operatorname{Dom}E_N$, define

$$
\begin{aligned}
\mathcal E_Z&=R_N-E_NZ,\\
\mathsf J_Z&=Z^*R_N+R_N^*Z-Z^*E_NZ.
\end{aligned}
$$

Expand $\mathcal E_Z^*E_N^{-1}\mathcal E_Z$ and use $E_N^{-1}E_NZ=Z$ to obtain the exact identity and two-sided bounds:

$$
\begin{aligned}
R_N^*E_N^{-1}R_N
 &=\mathsf J_Z+\mathcal E_Z^*E_N^{-1}\mathcal E_Z,\\
\mathsf J_Z&\preceq R_N^*E_N^{-1}R_N
 \preceq\mathsf J_Z+\gamma^{-1}\mathcal E_Z^*\mathcal E_Z.
\end{aligned}
$$

The columns of $R_N$ need not belong to $\operatorname{Dom}E_N$. If one also has the closed-form comparison $E_N\succeq\alpha A_N$ and $A_N\succeq aI$, where $\alpha,a>0$, then $\gamma=\alpha a$ is available, with the sharper remainder bound $\mathcal E_Z^*E_N^{-1}\mathcal E_Z\preceq\alpha^{-1}\mathcal E_Z^*A_N^{-1}\mathcal E_Z$; no commutation is required. Such a comparison amplifies only the residual, while $\mathsf J_Z$ retains the main signed inverse response. The general certificate needs only the continuous gap $\gamma$, without first proving a relative Gamma comparison. Square completion on the finite details and continuous complement gives the full form's coarse Schur matrix $S_N-R_N^*E_N^{-1}R_N$. Under the stated positivity assumptions,

$$
S_N-\mathsf J_Z-\gamma^{-1}
                 \mathcal E_Z^*\mathcal E_Z\succeq0
$$

therefore suffices for nonnegativity of the complete length-ten Weil form. This conditional derivation does not prove the continuous gap itself.

**A noncommuting example by hand.** Take

$$
\begin{aligned}
A&=\begin{pmatrix}16&0\\0&32\end{pmatrix},&
E&=\begin{pmatrix}8&4\\4&32\end{pmatrix},\\
r&=\begin{pmatrix}0\\4\end{pmatrix},&
z&=\begin{pmatrix}-1/16\\1/8\end{pmatrix},& s&=\frac34.
\end{aligned}
$$

The matrices $E$ and $A$ do not commute, but $E\succeq(2/5)A$: the difference has first leading principal minor $8/5$ and determinant $368/25$, both positive. Requiring a positive scalar $\theta>0$ to satisfy $E\succeq\theta A$ and $s\ge\theta^{-1}r^*A^{-1}r$ fails. The first coordinate of the former forces $\theta\le1/2$, whereas $r^*A^{-1}r=1/2$ makes the latter require $\theta\ge2/3$. The signed trial solve instead gives

$$
\begin{aligned}
r^*E^{-1}r&=\frac8{15},&
\mathsf J_z&=\frac{17}{32},&
r-Ez&=\begin{pmatrix}0\\1/4\end{pmatrix},\\
\mathsf J_z+\frac5{32}\|r-Ez\|^2
 &=\frac{277}{512}<\frac34.
\end{aligned}
$$

Thus the directional residual condition can pass for the same $s$ even when every global scalar Gamma certificate fails. This compares methods in finite dimensions; it does not certify the actual CM operator.

**The complete residual and its error measure.** Take $m>N$ divisible by $N$ and choose the columns of $Z$ in $P_m-P_N$. These step functions belong to $\operatorname{Dom}E_N$, with $D_NZ=T_N\mathcal L Z$. Put

$$
\begin{aligned}
V_Z&=U_N-Z+J_NH_N^{-1}F_N^*Z,\\
\mathcal K_Z&=\mathcal L V_Z=(a_0I+V)V_Z+\mathcal G V_Z,\\
\mathcal E_Z&=T_N\mathcal K_Z,\\
\mathcal E_Z^*\mathcal E_Z
 &=\mathcal K_Z^*\mathcal K_Z
   -(P_N\mathcal K_Z)^*(P_N\mathcal K_Z).
\end{aligned}
$$

The last term in $V_Z$ is essential: it restores exactly $F_NH_N^{-1}F_N^*Z$. After combining the jumps of $V_Z$ at shared boundaries, the complete Gamma action is still the jump sum with kernel $\Phi(t)=\operatorname{sgn}(t)\log\coth(|t|/4)$. The existing [complete Gram integral decomposition](appendix-b-cm-schur-inverses.md#sec-ou-appb-cm-complete-integrals) applies to this new cell space, but must be recomputed at its new boundaries while retaining every signed arithmetic cross term. This requires only $V_Z\in\operatorname{Dom}\mathcal L$, not $\operatorname{Dom}\mathcal L^2$. Every finitely projected residual Gram is only a lower bound on the complete Gram; an exact Galerkin solve still leaves the unprojected residual to control.

For $N=2048$, we have $\pi N/10>640$. The Robin bound and termwise rational lower bounds give

$$
\begin{aligned}
\sum_{j=0}^{2047}
 \frac{16\cdot640^2}{(2j+1)((2j+1)^2+4\cdot640^2)}
 &\ge\frac{8378389490217}{500000000000}>\frac{67}{4},\\
A_{2048}&\succeq\tau_0(\pi\cdot2048/10)I\succ\frac{67}{4}I.
\end{aligned}
$$

The first line can be checked by rounding each summand down to a multiple of $10^{-12}$ before summing. The complete Gamma tail is retained. The relative comparison $E_{2048}\succeq(5/8)A_{2048}$ would imply $E_{2048}\succeq(335/32)I$, allowing residual coefficient $c=32/335$. However, a finer signed probe excludes this gap and hence the relative comparison at this level. The fixed trial's matrix margin below cannot supply continuous positivity through this bound.

**Exact signed-cell witnesses exclude the gap $10$.** This is a written derivation with rational certificates (`ARGUED`), not Lean verification. Take $n\in\{8192,16384\}$ and put $r=n/2048$. Each source in the table supplies $n$ integers $Y_j$. In the orthonormal cell basis $e_j^{(n)}$, put

$$
\begin{aligned}
y&=\sum_{j=0}^{n-1}Y_je_j^{(n)},&
v&=T_{2048}y,& a&=J_{2048}^*y,\\
\sum_{j=8rk}^{8r(k+1)-1}Y_j&=0\quad(0\le k<256),&
s_k&=\sum_{j=rk}^{r(k+1)-1}Y_j\quad(0\le k<2048).
\end{aligned}
$$

The coarse constraints hold exactly, so $y\in(P_n-P_{256})\mathcal H_{10}$. The high component has norm $\|v\|^2=\sum_jY_j^2-r^{-1}\sum_ks_k^2$. Integer arithmetic and complete energy enclosures give:

| Cells $n$ and complete certificate | $\|v\|^2$ | Strict enclosure of $\mathfrak w(y)/\|v\|^2$ |
| --- | --- | --- |
| [$8192$](https://github.com/the-omega-institute/trureturing-books/issues/5883) | $562949943358645/2$ | $(10084/1000,10085/1000)$ |
| [$16384$](https://github.com/the-omega-institute/trureturing-books/issues/5901) | $1125899894983301/4$ | $(9424/1000,9425/1000)$ |

Complete the square using the established $H_{2048}\succ0$, retaining the entire finite-rank correction:

$$
\begin{aligned}
\mathfrak w(y)
 &=\langle v,E_{2048}v\rangle
   +\bigl\|H_{2048}^{1/2}
       (a+H_{2048}^{-1}F_{2048}^*v)\bigr\|^2,\\
\frac{\langle v,E_{2048}v\rangle}{\|v\|^2}
 &\le\frac{\mathfrak w(y)}{\|v\|^2}.
\end{aligned}
$$

Acceptance of the table's enclosures requires no numerical inverse or eigenvalue. Let $b_d$ be the dyadic coefficient candidates of the existing complete $65536$-cell Toeplitz kernel, whose operator error is below $10^{-13}$. Put $q=65536/n$; combining groups of $q$ cells gives the exact compressed coefficients $\widehat t_d=q^{-1}\sum_{i,j=0}^{q-1}b_{|qd+i-j|}$. Orthogonal compression does not increase the error. Use the integer correlations $C_d=\sum_{j=0}^{n-1-d}Y_jY_{j+d}$ to compute

$$
\begin{aligned}
\widehat W&=\widehat t_0C_0+
                   2\sum_{d=1}^{n-1}\widehat t_dC_d,\\
|\mathfrak w(y)-\widehat W|&\le10^{-13}C_0.
\end{aligned}
$$

Divide $\widehat W\pm10^{-13}C_0$ by the exact norm in the table and compare with its rational endpoints to obtain each strict enclosure. The $16384$-cell acceptance also checks every correlation independently by polynomial multiplication with arbitrary-precision integers. The kernel retains the complete Gamma tail, all $322$ signed arithmetic terms and the three primitive corrections.

The $8192$-cell witness excludes $E_{2048}\succeq(335/32)I$ and hence $E_{2048}\succeq(5/8)A_{2048}$. The $16384$-cell witness gives $\mathfrak w(y)/\|v\|^2<19/2<10$, so lowering the proposed gap to $10$ still fails. Any positive scalar lower bound $E_{2048}\succeq\gamma I$ used in the residual certificate must satisfy $\gamma<19/2$, forcing $c=\gamma^{-1}>2/19>1/10$; the matrix margin must also be checked with a valid coefficient. Both witnesses have positive Weil energy. They supply no negative direction for the complete form and do not invalidate the general residual identity. Continuous positivity still needs an independent proof.

**The interval support is part of the gap condition.** For every $\gamma>0$, square completion above gives the exact equivalence

$$
E_{2048}\succeq\gamma I
\quad\Longleftrightarrow\quad
\mathfrak w(y)\ge\gamma\|T_{2048}y\|^2
\quad(y\in Q_{256}\mathcal H_{10}\cap\mathcal Q).
$$

Here $\mathcal Q$ is the closed form domain. The forward implication follows from the nonnegative square; for the converse, take $a=-H_{2048}^{-1}F_{2048}^*v$ for each $v\in T_{2048}\mathcal H_{10}\cap\mathcal Q$. Thus the target is nonnegativity of $\mathcal L-(17/2)Q_{2048}$ on the original interval's $Q_{256}$ subspace; the retained low details receive no $17/2$ shift.

**Gamma interpolation that preserves support.** We can cancel the positive reference form's cross term inside the original interval, then pay only for the remaining signed coupling. The following gives a complete conditional criterion and proof (`ARGUED`); it does not assert acceptance of the actual CM matrices. Put $\mathcal H=Q_{256}\mathcal H_{10}$, $N=2048$, $\gamma=17/2$, and define on this space

$$
\begin{aligned}
A&=\mathcal G_{\mathcal H}+a_0I-\gamma Q_N,&
K&=Q_{256}V_{10}Q_{256},\\
\mathcal B&=A+K,&
\mathfrak b(f)&=\mathfrak w(f)-\gamma\|Q_Nf\|^2.
\end{aligned}
$$

Here $\mathcal G_{\mathcal H}$ is the self-adjoint operator associated with the complete Gamma form restricted to $\mathcal H$; no whole-line inverse is used. The length-ten arithmetic operator $V_{10}=V$ retains all $322$ signed terms and the three primitive corrections. The zero-cell-mean Robin bound and $\pi>25/8$ give

$$
\begin{aligned}
\mathcal G_{\mathcal H}
 &\succeq\tau_0(\pi\cdot256/10)I\succ\frac{1259}{100}I,\\
\sum_{j=0}^{255}\frac{16\cdot80^2}
 {(2j+1)((2j+1)^2+4\cdot80^2)}
 &>\frac{1259}{100},\\
A&\succ\left(\frac{1259}{100}-\frac{103}{50}-\frac{17}{2}\right)I
 =\frac{203}{100}I\succ2I.
\end{aligned}
$$

The second line is the rational lower bound used in the first; all remaining Gamma terms are positive. The last line uses the established $a_0>-103/50$. A bounded self-adjoint shift preserves closedness and the operator domain, so $A^{-1}$ is bounded and positive, with $\|A^{-1}\|<1/2$. This step does not require positivity of the complete CM form.

Take $m$ divisible by $N$, let $J_m:\mathbb C^{m-256}\to\mathcal H$ isometrically embed $(P_m-P_{256})\mathcal H_{10}$, and put $T=Q_m$. Define the moment Gram matrix and interpolating columns by

$$
\mathsf M=J_m^*A^{-1}J_m,\qquad
Z=A^{-1}J_m\mathsf M^{-1}.
$$

For nonzero $c$, we have $c^*\mathsf Mc=\|A^{-1/2}J_mc\|^2>0$, so the finite matrix $\mathsf M$ is invertible. Consequently,

$$
J_m^*Z=I,\qquad AZ=J_m\mathsf M^{-1},\qquad
TAZ=0,\qquad Z^*AZ=\mathsf M^{-1}.
$$

For any $f\in\mathcal H$ in the form domain, put $c=J_m^*f$ and $h=f-Zc$. Since $J_m^*h=0$ and $h\in\mathcal H$, we obtain $P_mh=0$. Thus $h$ remains supported in $(0,10)$ and has zero means on every fine cell; also $\mathfrak a_A(h,Zc)=\langle h,AZc\rangle=0$. The interpolant therefore minimizes the $A$ energy among vectors with its prescribed moments: every other vector adds precisely the nonnegative term $\mathfrak a_A(h)$. The complete shifted form becomes

$$
\begin{aligned}
C&=\mathsf M^{-1}+Z^*KZ,&R&=TKZ,\\
\mathfrak b(f)&=c^*Cc+2\operatorname{Re}\langle h,Rc\rangle
                  +\mathfrak b(h).
\end{aligned}
$$

The projection $T$ is essential: the retained component of $KZ$ is orthogonal to $h$ and should not be charged again as a tail cost. If a separate argument proves $\mathfrak b(h)\ge d\|h\|^2$ for every $h\in T\mathcal H\cap\mathcal Q$, with $d>0$, square completion gives

$$
\mathfrak b(f)\ge c^*\left(C-\frac{R^*R}{d}\right)c
                    +d\left\|h+\frac{Rc}{d}\right\|^2.
$$

Thus $C-R^*R/d\succeq0$ suffices for the original $E_{2048}\succeq(17/2)I$. The exact shifted-form equivalence above still retains the finite-rank Schur correction; this has not replaced $E_{2048}$ by its uncorrected high block. No commutation of $A$ with the projections or with $K$ is assumed.

**Trial acceptance without forming the moment inverse.** Computation can work directly with approximate columns. Take any $Y:\mathbb C^{m-256}\to\mathcal H$ with columns in $\operatorname{Dom}A$, requiring only that $E=J_m^*Y$ be invertible. For example, certify $\|E-I\|<1$; there is no need first to adjust the moments to the exact identity matrix. Put

$$
C_Y=Y^*\mathcal BY,\qquad R_Y=T\mathcal BY.
$$

For any $f$, take $c=E^{-1}J_m^*f$ and $h=f-Yc$ in the proof. Then $P_mh=0$, and the same identity and square bound hold with $C_Y,R_Y$ in place of $C,R$. Acceptance can therefore remain in the trial coordinates:

$$
\begin{aligned}
\|E-I\|&<1,\\
C_Y&\succeq\widehat C-\varepsilon_CI,
&\widehat G&\succeq R_Y^*R_Y,\\
\widehat C-\varepsilon_CI-\frac{\widehat G}{d}&\succeq0.
\end{aligned}
$$

These finite conditions require neither $E^{-1}$ nor the exact Riesz inverse to be computed. Invertibility of $E$ ensures that the decomposition covers all of $\mathcal H$; omitting it can leave a negative direction entirely outside the trial space. For any finite matrix $\Lambda$, retain the complete solve residual:

$$
D_Y=AY-J_m\Lambda,\qquad
R_Y=T(D_Y+KY).
$$

If $Y$ contains a fine-cell tail, $TD_Y$ includes $-\gamma TY$. Dropping either the Gamma solve error or this shift changes the criterion. Combine residuals before taking their Gram. For $n$ divisible by $m$, orthogonal decomposition gives the exact relation

$$
R_Y^*R_Y=
 \bigl((P_n-P_m)\mathcal BY\bigr)^*
 \bigl((P_n-P_m)\mathcal BY\bigr)
 +\bigl((I-P_n)\mathcal BY\bigr)^*
  \bigl((I-P_n)\mathcal BY\bigr).
$$

The first term is only a lower bound. For fine-cell step trials, the complete logarithmic Gamma action and signed translation-error estimates below can enclose the second term; acceptance of $\widehat G$ needs that upper enclosure.

A noncommuting rational example makes the projection and solve error explicit. Take

$$
A=\begin{pmatrix}4&1&1\\1&5&2\\1&2&12\end{pmatrix},\quad
K=\begin{pmatrix}20&0&1\\0&25&-1\\1&-1&-2\end{pmatrix},\quad
J_m=(e_1,e_2),\quad T=\operatorname{diag}(0,0,1).
$$

$A$ commutes with neither $K$ nor $T$. The leading principal minors of $A$ are $4,19,211$, and those of $K+3I$ are $23,644,593$. On the tail $A$ is $12$, so $d=9$ is valid. The exact interpolant is

$$
Z=\begin{pmatrix}1&0\\0&1\\-1/12&-1/6\end{pmatrix}.
$$

The leading principal minors of $C-R^*R/9$ are $15283/648$ and $912925/1296$, both positive; charging the unprojected $KZ$ instead gives first diagonal $-2213/108$. Next put $Z_0=Z+e_3(1/120,-1/100)$. The complete residual's first column has squared norm $25/16$; omitting the Gamma solve error understates it as $529/400$. Let

$$
Y=Z_0E,\qquad
E=\begin{pmatrix}1&1/10\\-1/20&1\end{pmatrix}.
$$

Then $J_m^*Y=E$, $\|E-I\|\le1/10$, and $\det E=201/200$. The leading principal minors of $C_Y-R_Y^*R_Y/9$ are $763872371/32400000$ and $10243734371461/14400000000$, both positive. This criterion and the one for $Z_0$ are related exactly by congruence $E^*(\cdot)E$. The [exact rational diagnostics and receipt](https://gist.github.com/AlyciaBHZ/77f3a93e63eee6fb92d8b577500a6bdf/c26d9e177fb48e64abf636ea29a42d4e70f1c7ed) also check the entire block identity and square remainder. These computations illustrate the criterion; they are not acceptance of the actual CM matrices.

Retaining carrier endpoint phases, the [localization argument](appendix-b-cm-localization.md#sec-ou-appb-cm-complement) also gives $\|V_{\rm cross}\|<97/1024<1/10$ for arbitrarily many aligned carriers with independent complex envelopes. It controls arithmetic crossings; the same-carrier blocks, complete Gamma coupling and remaining complement must still be retained.

The missing continuous input can also be stated explicitly. If $V_{10}\succeq-\nu_m I$ is proved on $Q_m$, any rational number satisfying

$$
0<d\le a_0+\tau_0(\pi m/10)-\gamma-\nu_m
$$

is valid. The established absolute arithmetic norm supplies one potentially expensive choice; changing Gamma coordinates alone does not reduce it. We next exclude obtaining the arithmetic floor $-17$ merely by refining the cells. The original interval's continuous $17/2$ gap and the actual trial's complete Gram upper enclosure remain unresolved.

**Finite-cell projection does not raise the arithmetic lower edge.** This obstruction preserves length-ten support throughout and is a manual derivation (`ARGUED`). On $\mathcal H_{10}$ write $V_{10}=\frac12\sum_n a_n(T_{r_n}+T_{r_n}^*)$, where $r_n=\log n$ and $T_r f(x)=\widetilde f(x-r)$ uses zero extension. Retain all $322$ terms and the three primitive corrections. For any finite-dimensional subspace $F$, let $P_F$ be its orthogonal projection and define

$$
\lambda_F=\inf_{0\ne f\in F^\perp}
 \frac{\langle f,V_{10}f\rangle}{\|f\|^2}.
$$

In fact $\lambda_F=\lambda_{\{0\}}$, without requiring rational independence of the shifts. Put $U_tf(x)=e^{itx}f(x)$. Modulation respects zero extension, so

$$
\begin{aligned}
U_t^*T_rU_t&=e^{-itr}T_r,\\
\|U_t^*V_{10}U_t-V_{10}\|
 &\le\sum_n|a_n|\,|e^{itr_n}-1|.
\end{aligned}
$$

Compactness of the finite torus supplies $t_k\to+\infty$ with every $e^{it_kr_n}\to1$: take a convergent subsequence of the phase vectors at integer times, then subtract its $k$th time from its $2k$th time. These differences tend to infinity and their phase ratios tend to the identity. Thus the displayed norm bound tends to zero. Fix any unit vector $f$. The Riemann-Lebesgue lemma gives $U_{t_k}f\rightharpoonup0$, since $f\overline g\in L^1(0,10)$ for every $g\in\mathcal H_{10}$. Finite rank then gives $P_FU_{t_k}f\to0$. Set $h_k=(I-P_F)U_{t_k}f$. Boundedness of $V_{10}$ yields

$$
\|h_k\|\longrightarrow1,\qquad
\langle h_k,V_{10}h_k\rangle
 \longrightarrow\langle f,V_{10}f\rangle.
$$

Hence $\lambda_F\le\langle f,V_{10}f\rangle$. Taking the infimum over unit $f$ and using the reverse inequality from subspace inclusion proves equality. This holds for each fixed $F$; no limits in cell count and modulation frequency have been interchanged.

The existing [compatible-prime-phase witness](appendix-b-cm-schur-inverses.md#sec-ou-appb-cm-truncation-boundary) gives a stronger concrete obstruction. Its unit envelope $g$ uses positive integer weights on $256$ cells in the length-ten interval; all powers of each prime share one phase. Kronecker density and the existing exact autocorrelation formula give a sequence of modulated energies tending to $q$. The [program recomputing all signed terms, integer input and rational receipt](https://gist.github.com/AlyciaBHZ/395d30289063de6345052bd1bec01932/97deca686614645be168f5a4054b701693aabcad) certify $q<-24127/1000$, using only integer intervals and exact rational arithmetic for acceptance. Consequently,

$$
\begin{aligned}
\lambda_F=\lambda_{\{0\}}&\le q<-\frac{24127}{1000}<-24,\\
\forall m\in\mathbb N_{>0}\quad
\exists\,0\ne h\in Q_m\mathcal H_{10}:\quad
\langle h,V_{10}h\rangle&<-24\|h\|^2.
\end{aligned}
$$

Take $F=P_m\mathcal H_{10}$ for the second line. The witness can also be chosen in $C_c^\infty(0,10)$ while retaining $P_mh=0$: first approximate in $L^2$ by smooth functions, then subtract in each cell a fixed interior smooth bump of integral one, multiplied by that cell's integral error. The norm of the finitely many corrections tends to zero, and boundedness preserves the strict negative margin. Thus $Q_mV_{10}Q_m\succeq-17I$ fails for every finite $m$, including $m=524288$, even when tests must lie in the complete Gamma form domain.

This excludes only the sufficient certificate that replaces the arithmetic part alone by $-17I$. Modulation does not preserve the unbounded Gamma energy, and the limits above do not control it. They therefore do not refute the complete form's $17/2$ Schur gap. Continuing requires a joint estimate of signed arithmetic and complete Gamma energy, or a proved larger arithmetic budget, followed by acceptance of the complete projected residual Gram. A finite-dimensional change of reference coordinates cannot remove this arithmetic obstruction.

Replacing this target by the same inequality on the whole real line fails. Extend only the existing length-ten arithmetic operator

$$
V_{10}=\frac12\sum_n a_n(T_{r_n}+T_{r_n}^*),
\qquad r_n=\log n,
$$

together with $a_0I$ and the complete Gamma form to $L^2(\mathbb R)$, and denote the auxiliary form by $\widetilde{\mathfrak w}_{10}$. Its symbol is

$$
\begin{aligned}
\ell(t)&=a_0+\tau_0(t)+\sum_n a_n\cos(tr_n),\\
\tau_0(t)&=2\sum_{j=0}^\infty
 \frac{t^2}{\alpha_j(\alpha_j^2+t^2)},
\qquad \alpha_j=j+\tfrac12.
\end{aligned}
$$

Take $h=5/1024$, $t_*=(370688/5)\pi$, $L=80$, and put

$$
f_*(x)=L^{-1/2}e^{it_*x}\mathbf1_{[0,L]}(x).
$$

It has norm one and occupies $16384$ fine cells. Every $h$-cell contains exactly $181$ complete periods, so its whole-line cell-average projections at widths $h$ and $8h$ both vanish exactly. This uses neither numerical means nor an approximate plane wave.

**Retain the signed boundary correction.** The autocorrelation is $C(v)=(1-|v|/L)_+e^{it_*v}$. With $K(v)=1/(2\sinh(v/2))$, the complete Gamma energy is $2\int_0^\infty K(v)(1-\operatorname{Re}C(v))\,dv$, giving

$$
\begin{aligned}
\widetilde{\mathfrak w}_{10}(f_*)
 &=\ell(t_*)-\frac1L\sum_n a_nr_n\cos(t_*r_n)+\varepsilon_\Gamma,\\
\varepsilon_\Gamma
 &=\frac2L\int_0^L vK(v)\cos(t_*v)\,dv
     +2\int_L^\infty K(v)\cos(t_*v)\,dv,\\
|\varepsilon_\Gamma|
 &\le\frac2{Lt_*}+2\log\coth(L/4)
 <\frac1{9000000}.
\end{aligned}
$$

The first line uses $r_n<10<L$ for every retained shift. In the first integral on the second line, $g(v)=vK(v)$ decreases from $1$ to $0$; integration by parts gives $|\int_0^L g(v)\cos(t_*v)\,dv|\le1/t_*$. The tail integral is bounded by $\int_L^\infty K(v)\,dv=\log\coth(L/4)$. Thus the boundary error includes the complete Gamma tail. Near zero the autocorrelation defect is $O(v)$, whose product with $K(v)=O(1/v)$ is integrable, so this compact test belongs to the form domain.

The [exact program, inputs and rational receipt](https://gist.github.com/AlyciaBHZ/ec3539108f1a62efe950c8e4c3fbee19/403436f14472491791af66009a6bed95dc40b3aa) retain all $322$ signs and the three primitive corrections, certifying

$$
\frac{8473}{1000}
 <\widetilde{\mathfrak w}_{10}(f_*)
 <\frac{339}{40}<\frac{17}{2}.
$$

Acceptance encloses logarithms, $\pi$ and cosines with integer interval endpoints. Beyond the first $2048$ Gamma terms, set $a=2048+1/2$; the complete tail lies between $\log(1+t_*^2/a^2)$ and that value plus $2t_*^2/(a(a^2+t_*^2))$. All final comparisons are exact rational arithmetic; the continuous argument remains a manual derivation (`ARGUED`).

This excludes a $17/2$ lower bound for the auxiliary whole-line form on the zero-coarse-mean subspace, even if required only for compact tests of length eighty. The test is not supported in $(0,10)$; the actual length-eighty CM form would also add arithmetic terms. It neither refutes the original length-ten gap nor supplies a negative direction for the actual CM form. The continuous $17/2$ bound with the original support remains unproved, and the residual acceptance below remains conditional on it.

**Clipping the twisted circle multiplier.** A different test keeps the original support. Center the interval at $I=(-5,5)$, extend tests by zero to a centered interval of length $20$, and impose the boundary relation $F(x+20)=e^{i\theta}F(x)$. No wrapped shift meets $I$, since each shift has magnitude less than $10$. Thus all signed shifts have the exact circle symbol $\ell(t)$ above. Replace this symbol on the circle by $\min(\ell(t),d)$, with $d>17/2$, and retain the entire correction from the circle Gamma form to the interval Gamma form.

The individual Gamma kernel $e^{-a|x-y|}$, $a=j+1/2$, has an image correction
$$
c_a e^{ax}e^{-ay}+\overline{c_a}e^{-ax}e^{ay},
\qquad
c_a=\frac{e^{-20a+i\theta}}{1-e^{-20a+i\theta}} .
$$
It enters the interval form with a plus sign because the line and circle Gamma forms each subtract their corresponding kernel. For even tests its quadratic value is $2\operatorname{Re}(c_a)|\langle e^{a\cdot},f\rangle|^2$. The real part is nonnegative when $\cos\theta\ge e^{-10}$, which includes the periodic choice. For cells of width $h=10/m$, the squared norm ratio of the projected exponential is
$$
\frac{\|Q_m e^{\pm a\cdot}\|^2}{\|e^{\pm a\cdot}\|^2}
=1-\frac{\tanh(ah/2)}{ah/2}\le\frac{a^2h^2}{12}.
$$
Direct cell integration gives the equality, and $\tanh v\ge v-v^3/3$ for $v\ge0$ gives the inequality. Summing the absolute corrections on $Q_{256}$ bounds them by $h^2e^{-5}(1+e^{-10})/[24(1-e^{-10})^3]<43/10^8$ on unit vectors. The sum also converges in operator norm before projection, since the terms are bounded by $e^{-10a}/[a(1-e^{-20a})]$.

For $k=370688$, take the even unit vector $f(x)=\sqrt{2/10}\cos(2\pi kx/10)$ on $I$. Each $2048$-cell contains $181$ complete periods, so $Q_{2048}f=Q_{256}f=f$. The circle grid splits into two orthonormal exponential bases on $I$, each carrying half the weight on the zero extension. In the basis shifted by $q=\theta/(4\pi)$ in units of $2\pi/10$, the coefficients at indices $\pm k$ have values
$$
\frac{\operatorname{sinc}(\pi q)+\operatorname{sinc}(\pi(q\pm2k))}{\sqrt2},
\qquad
\operatorname{sinc}(z)=\frac{\sin z}{z},\quad \operatorname{sinc}(0)=1 .
$$
The lower bound $1-(\pi q)^2/6$ on the first term and $|q|/(2k-|q|)<10^{-6}$ on the second term's magnitude give the squared coefficient bounds in the table. The frequencies have absolute values $t_*\pm|\theta|/20$.

| Phase range | Samples used | Squared coefficient lower bound | Symbol upper bound | Ceiling for $d$ | Negative margin at the ceiling |
| --- | --- | --- | --- | --- | --- |
| $\lvert\theta\rvert\le\pi/8$ | Both | $497/1000$ | Mean $139/20$ | $10$ | $1584957/10^8$ |
| $\lvert\theta\rvert\le\pi/4$ | Both | $49/100$ | Mean $39/5$ | $9$ | $8799957/10^8$ |
| $\lvert\theta\rvert\le\pi/2$ | The nearer frequency in absolute value | $47/100$ | $169/20$ | $1703/200$ | $27457/10^8$ |

For the first two rows, average the signed trigonometric terms at the paired frequencies. Each term takes the form $a_n\cos(t_*r_n)\cos(|\theta|r_n/20)$. The degree-two Taylor bound with an absolute degree-four remainder gives the stated means, using Gamma monotonicity to bound the Gamma mean. For the third row the arithmetic second derivative exceeds $420$ on sixteen interval boxes covering $[t_*-\pi/40,t_*]$, so the larger endpoint upper bound controls the whole interval. The Gamma value at $t_*$ bounds its contribution above. Integer intervals enclose the logarithms, $\pi$, cosines, and complete Gamma tail. The rational comparisons use all $322$ signed terms and the three primitive corrections. [Original inputs](https://gist.github.com/AlyciaBHZ/ec3539108f1a62efe950c8e4c3fbee19/403436f14472491791af66009a6bed95dc40b3aa) · [Rational verifier](https://github.com/the-omega-institute/trureturing-experiments/tree/45e19e08b4b04dea2cf4d84abf6fdb3f7e7cdd2c/experiments/cm-twisted-clipping)

Since the clipped symbol is bounded by $d$, the paired sample bounds $\mu,B$ give an upper bound $d-17/2-\mu(d-B)+43/10^8$ on the shifted trial after adding the full interval correction. With one sample the coefficient of $d-B$ is $\mu/2$. Each table entry gives strict negativity throughout the stated range $17/2<d$ up to its ceiling, since decreasing $d$ decreases the clipped form. These are bounds for the interval-supported trial in the clipped representation. The original untruncated $17/2$ gap remains open.

**Periodize only the Gamma term.** For the original support $I=(-R,R)$ with $R>0$, take the zero extension $f\in L^2(\mathbb R)$ and assume $f(-x)=\sigma f(x)$ almost everywhere, where $\sigma=\pm1$. Give the Gamma term period $2R$ with boundary multiplier $\sigma$. The even sector uses periodic boundaries, and the odd sector uses antiperiodic boundaries. At $R=5$ the arithmetic term is still the zero-extended operator $V_{10}$ on the original interval.

Set $u(s)=f(R-s)$ for $s>0$ and write $M_a=\int_{-R}^R e^{ax}f(x)\,dx$. Reflection gives $M_{-a}=\sigma M_a$, and the change of variables gives $\int_0^\infty e^{-as}u(s)\,ds=e^{-aR}M_a$. Thus at $a=n+1/2$ the two image directions have coefficient $c_a=\sigma e^{-2Ra}/(1-\sigma e^{-2Ra})$ and give the correction $2\sigma c_a|M_a|^2$. Summing these terms gives the full correction $\mathcal C_\sigma(f)$.

$$
\begin{aligned}
K_\sigma(t)&=2\sum_{n=0}^\infty
  \frac{e^{-(n+1/2)t}}{1-\sigma e^{-2R(n+1/2)}} \quad (t>0),\\
\mathcal C_\sigma(f)&=\operatorname{Re}\int_0^\infty\int_0^\infty
  K_\sigma(s+t)\overline{u(s)}u(t)\,ds\,dt .
\end{aligned}
$$

Let $H(u)$ be the half-line quadratic form with $e^{-t/2}/(1-e^{-t})$ in place of $K_\sigma(t)$. Its kernel gives a sum of squared Laplace moments, so termwise comparison of the weights gives

$$
\frac{2H(u)}{1+e^{-R}}\le\mathcal C_\sigma(f)
\le\frac{2H(u)}{1-e^{-R}},\qquad
0\le H(u)\le\pi\|f\|_2^2 .
$$

The unweighted kernel is at most $1/t$. The Carleman $L^2$ bound provides an integrable majorant for interchanging the full series and double integral, including the endpoint singularity. Comparing finite sums of the nonnegative Gamma terms and then passing to the limit gives equal Gamma form domains in each matched reflection sector. The interval form exceeds the circle form by $\mathcal C_\sigma(f)$. The length-ten $17/2$ lower bound still requires a joint estimate for the full Gamma form and the signed arithmetic term. [Lean source for the full correction](https://github.com/the-omega-institute/trureturing-experiments/blob/ad225f5f5074575df49b8f1580e575ccfb72da8d/experiments/cm-twisted-clipping/IntervalWindingProbe.lean)

Finite-precision acceptance follows the preceding Gamma trial-solve argument. Suppose

$$
\begin{aligned}
S_N&\succeq\underline S,&
\mathsf J_Z&\preceq\widehat J+\varepsilon_JI,\\
\mathcal E_0^*\mathcal E_0&\preceq\widehat\Gamma,&
\|\mathcal E_0\|&\le b,&
\|\mathcal E_Z-\mathcal E_0\|&\le\varepsilon_E.
\end{aligned}
$$

All norms map the orthonormal coarse-cell coefficient space into the complete $L^2$ space. With $c=\gamma^{-1}$, the sufficient condition is

$$
\underline S-\widehat J-c\widehat\Gamma
 -\bigl(\varepsilon_J+c(2b\varepsilon_E+\varepsilon_E^2)\bigr)I
 \succeq0.
$$

One may define $Z$ as the rational step candidate itself, without proving proximity to an ideal trial solve: the identity holds for every such $Z$. The solves for $H_N^{-1}C_N$ and $H_N^{-1}F_N^*Z$, and the kernel integrals, still need error enclosures. Because $\mathcal L$ is unbounded, an error bound on $V_Z$ in $L^2$ alone is insufficient. Errors in the same step space must be controlled by the complete action Gram $(\mathcal L\iota_m)^*(\mathcal L\iota_m)$, together with kernel approximation error.

**Account directly for a rational candidate's finite residual.** There is no need to enclose two ideal linear solves separately. Fix $N=2048$, $m=4096$, choose a rational cell-coordinate matrix $X_0$, and let $V_0=\iota_mX_0$ satisfy $P_{256}V_0=\iota$. Set

$$
\begin{aligned}
r&=J_N^*\mathcal L V_0,& Z&=-T_NV_0,\\
V_Z&=V_0-J_NH_N^{-1}r,& K_0&=V_0^*\mathcal L V_0,\\
e_0&=T_N\mathcal L V_0.
\end{aligned}
$$

Substituting $V_0=\iota+J_Nv-Z$ gives $r=C_N+H_Nv-F_N^*Z$, so this $V_Z$ is precisely the trial with the finite-rank correction above. Expanding the quadratic form gives

$$
\begin{aligned}
S_N-\mathsf J_Z&=K_0-r^*H_N^{-1}r,\\
\mathcal E_Z&=e_0-F_NH_N^{-1}r.
\end{aligned}
$$

If $H_N\succeq4I$ is certified, the first line is at least $K_0-\|r\|^2I/4$. The existing [complete tail action bound](appendix-b-cm-schur-inverses.md#sec-ou-appb-cm-complete-schur) also gives $\|\mathcal L\iota_{2048}\|<64$. With Gamma cutoff parameter $J=2048$, the finite part has norm below $22$. For $b=2048-1/2$ and $\Delta_N=10/2048$, we have $b\Delta_N>9$, and the squared tail action norm is below $584/405<4$. Adding $|a_0|<3$ and $\|V\|<26$ proves the bound. Consequently,

$$
\|\mathcal E_Z-e_0\|\le16\|r\|.
$$

This uses the complete action on a fixed cell space; it imposes no norm bound on the unbounded operator $\mathcal L$ over its whole domain.

**A complete Gram upper bound from a fine-cell projection.** Let $\Delta=10/m$, $n=qm$, where $q\ge2$ is even, $h=\Delta/q$, and let $D=\nabla_mX_0$ include both zero-extension endpoint jumps. Write $H(t)=\log\coth(t/4)$, $B=H(\Delta/2)$, and define

$$
\begin{aligned}
\omega_0&=\omega_m=\tfrac12,&\omega_j&=1\quad(0<j<m),\\
\ell_j&=[B-H(j\Delta)]_++[B-H(10-j\Delta)]_+,\\
\mathsf N_q&=\frac2q\left(1+\frac{1-2/q}{\pi^2}\right)
                 D^*\operatorname{diag}(\omega_j)D,\\
\mathsf F_q&=\frac{2+2B}{\pi^2q^2}
                 D^*\operatorname{diag}(\ell_j)D.
\end{aligned}
$$

Here $[x]_+=\max(x,0)$, with the corresponding positive part taken as zero when $H(0)=+\infty$. For any $\eta>0$, the complete Gamma projection error satisfies

$$
\bigl((I-P_n)\mathcal GV_0\bigr)^*
 \bigl((I-P_n)\mathcal GV_0\bigr)
 \preceq(1+\eta)\mathsf N_q+(1+\eta^{-1})\mathsf F_q.
$$

To prove this, split each $\Phi$ at distance $\Delta/2$ from its jump. The cutoffs lie on fine-cell boundaries, and the near pieces have disjoint supports. On a cell adjacent to the singularity, $|H'(t)|\le1/t$ and the pairwise-difference variance identity bound the squared projection error by $h$, since $\log t$ has variance $1$ on $(0,1)$. Cellwise Poincare bounds the remaining near cells by $h(1-2/q)/\pi^2$ on each side. An interval endpoint has only one side. This proves $\mathsf N_q$.

The derivative of a far piece within each cell is controlled by $w(t)=\mathbf1_{|t|>\Delta/2}/(2\sinh(|t|/2))$. Since $w_0(t)=1/(2\sinh(t/2))$ satisfies $w_0''=w_0/4+2w_0^3>0$, summing over the translated lattice and comparing with an integral gives

$$
\operatorname*{ess\,sup}_u\sum_{j\in\mathbb Z}w(u-j\Delta)
 \le\frac{2+2B}{\Delta},\qquad
\int_0^{10}w(u-j\Delta)\,du=\ell_j.
$$

Weighted Cauchy and cellwise Poincare now give $\mathsf F_q$; Young's inequality combines the near and far parts. Cell averaging removes the constant on each singular cell, so there is no extra $\log q$ factor. The proof uses the complete $\Phi$ throughout and discards no Gamma energy.

Group the arithmetic error by its fine-cell positions as well. Write $V=\sum_s\beta_sT_{r_s}$, retaining the positive and negative shifts of all $322$ terms. The operator $T_r$ uses zero extension, and $\beta_s$ keeps its original sign. Put

$$
\begin{aligned}
k_s&=\lfloor r_s/h\rfloor,&\theta_s&=r_s/h-k_s,\\
b_s&=|\beta_s|\sqrt{\theta_s(1-\theta_s)},&
c_g&=\sum_{s:\,k_s\equiv g\pmod q}b_s,\\
w_j&=\frac1q\sum_s
 \mathbf1_{\{0\le qj+k_s<n\}}c_{k_s\bmod q}b_s,&
\mathsf A_q&=D^*\operatorname{diag}(w_j)D.
\end{aligned}
$$

A shifted jump leaves a centered step within its fine cell, with squared unit-cell norm $\theta_s(1-\theta_s)$. Different residue classes occupy orthogonal collections of fine cells. Weighted Cauchy within each class proves $\|(I-P_n)VV_0x\|^2\le x^*\mathsf A_qx$. Absolute values enter only this error bound; the finite action and its Gram retain every arithmetic sign and all three primitive corrections.

Let

$$
\mathsf G_n=
 \bigl((P_n-P_N)\mathcal LV_0\bigr)^*
 \bigl((P_n-P_N)\mathcal LV_0\bigr).
$$

Since $P_nV_0=V_0$, the scalar term vanishes in the unprojected error. The two orthogonal projections and the preceding estimates give the complete continuous upper bound

$$
\begin{aligned}
e_0^*e_0\preceq\mathsf G_n
 &+(1+\xi)\bigl((1+\eta)\mathsf N_q
                         +(1+\eta^{-1})\mathsf F_q\bigr)\\
 &+(1+\xi^{-1})\mathsf A_q\qquad(\xi>0).
\end{aligned}
$$

The lower-bound direction of the finite projected Gram has therefore been respected: an explicit positive error matrix supplies the entire unprojected residual.

**The fixed trial's residual margin and its limitation.** The [rational candidate, complete programs and acceptance receipts](https://github.com/the-omega-institute/trureturing-books/issues/5836) use $q=16$, $n=65536$, and $\eta=\xi=1$. The denominator of $X_0$ is $2^{40}$; each group of $16$ rows sums exactly to $4$ times its coarse coordinate. The program certifies $H_{2048}\succeq4I$ and $\|r\|<1/250000000$, and encloses all error weights using $B<81/10$, $\pi>25/8$ and rational intervals.

Gamma cell coefficients are recomputed by integrating the singular logarithm analytically and enclosing the smooth remainder with degree-$23$ polynomials. Every one of the $322$ signed arithmetic terms and the corrections at $25,625,15625$ is enumerated afresh. Convolution uses a binary transform with rational root-of-unity enclosures and explicit forward errors under IEEE binary64 rounding to nearest; numerical eigenvalues play no role in acceptance. For the final candidate matrix, residual checks of a triangular factor and its candidate inverse prove a factor floor above $11/10^8$, factor residual below $1/(5\cdot10^{10})$, and total kernel, projection, matrix-arithmetic and finite-solve correction error below $1/(2\cdot10^7)$. The first bound strictly exceeds the other two combined. Thus a complete enclosure $\widehat\Gamma\succeq\mathcal E_Z^*\mathcal E_Z$ satisfies

$$
S_{2048}-\mathsf J_Z-\frac{32}{335}\widehat\Gamma
 \succeq\frac1{2000000}I.
$$

**A weaker gap needs a matching smaller margin.** The continuous gap accompanying the preceding bound has been excluded; changing its value does not preserve the matrix conclusion. For the same rational trial, the [complete residual budget and rational directional witness](https://github.com/the-omega-institute/trureturing-books/issues/5917) certify that coefficient $2/17$ retains margin $1/10^8$, but cannot retain the original $1/2000000$. This remains a manual analytic and computational certificate (`ARGUED`).

Write $\widehat K,\widehat G,\widehat T$ for the program's energy, projected Gram and projection-error matrices, with operator errors $\varepsilon_K,\varepsilon_G,\varepsilon_T$, and choose a rational upper bound $d\ge16\|r\|$. First certify the complete residual norm separately:

$$
e_0^*e_0\preceq\widehat G+\widehat T
 +(\varepsilon_G+\varepsilon_T)I\preceq\frac94I.
$$

Thus the error formula's $b=4$ can be sharpened to $b=3/2$. Since $\|\mathcal E_Z-e_0\|\le d$, the new complete upper enclosure and its margin are

$$
\begin{aligned}
\widehat\Gamma_{3/2}
 &=\widehat G+\widehat T+
   (\varepsilon_G+\varepsilon_T+3d+d^2)I
 \succeq\mathcal E_Z^*\mathcal E_Z,\\
S_{2048}-\mathsf J_Z-\frac2{17}\widehat\Gamma_{3/2}
 &\succeq\frac1{10^8}I.
\end{aligned}
$$

Acceptance retains the same complete kernel and signed arithmetic terms, including the error in $S_{2048}-\mathsf J_Z\succeq\widehat K-(\varepsilon_K+\|r\|^2/4)I$. The final triangular factor floor exceeds $3/10^8$, its factor residual is below $1/10^{10}$, and the remaining total error is below $1/(4\cdot10^7)$; the first strictly exceeds the other two combined. This proves the new matrix inequality. If the continuous bound $E_{2048}\succeq(17/2)I$ is proved separately, the preceding square completion implies nonnegativity of the complete length-ten Weil form; that continuous bound is not proved here.

**An actual direction excludes the old margin.** Take the certificate's nonzero integer coarse-cell vector $x$ and put $k_x=x^*\widehat Kx/\|x\|^2$, $g_x=x^*\widehat Gx/\|x\|^2$. A rational number $b_x$ satisfies $b_x^2\ge g_x+\varepsilon_G$, hence $\|(P_n-P_N)e_0x\|\le b_x\|x\|$. Using the projected Gram only as a lower bound and including the complete finite-solve correction gives

$$
\begin{aligned}
\frac{\|\mathcal E_Zx\|^2}{\|x\|^2}
 &\ge g_x-\varepsilon_G-2b_xd,\\
\frac{x^*(S_{2048}-\mathsf J_Z-
                  \frac2{17}\mathcal E_Z^*\mathcal E_Z)x}{\|x\|^2}
 &\le k_x+\varepsilon_K-
       \frac2{17}(g_x-\varepsilon_G-2b_xd)
 <\frac{33}{10^8}<\frac1{2000000}.
\end{aligned}
$$

Every final strict comparison uses exact rational arithmetic. This excludes the original margin for the same trial at coefficient $2/17$, even with a tighter complete Gram upper bound; it does not exclude a smaller positive margin or other trials.

The new conditional residual budget therefore holds, while the continuous gap $17/2$ still needs an independent proof. Complete length-ten Weil positivity, CM zero localization for arbitrary support, and a complete human proof independent of the existing Dirichlet GRH proof each require their own arguments.

