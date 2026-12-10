# Pick inertia and multiplicity recovery at heat collisions

The [finite-jet comparison class](appendix-m-finite-jets-and-simplicity.md#sec-appm-finite-jets-positivity) explains why a fixed matrix order can miss nonreal zeros. Moving probes with a heat collision changes the information boundary. This page derives a two-probe negative direction, full inertia and the limit of oversampling from the local Hermite model, then uses a Riccati identity to recover unknown multiplicity. Finally it gives an explicit degree bound for finite-time ambiguity and the exact threshold guaranteeing reconstruction for every probe bank under a known degree cap, comparing exact-cubic one-sample identification and its noise limits with exact-quartic spatial and temporal sampling thresholds, precise designed-bank resonances, optimal two-time reconstruction for finite readings and a pole-inclusive equally spaced three-time scheme. Every argument is a manual derivation.

## Two moving probes and the local heat model {#sec-appm-heat-pick-collisions}

**Two probes moving with a heat collision: complete manual derivation.** The [obstruction in a fixed high half-plane](appendix-m-finite-jets-and-simplicity.md#sec-appm-finite-jets-positivity) does not imply failure for two probes approaching a collision. Let $F(t,z)$ be jointly holomorphic near $(0,a)$, with $a\in\mathbb R$, satisfying $F_t=-F_{zz}$ and $F(\bar t,\bar z)=\overline{F(t,z)}$, and suppose

$$
F(0,a+w)=a_mw^m+a_{m+1}w^{m+1}+\cdots,\qquad
a_m\ne0,\quad m\ge1,\quad b=a_{m+1}/a_m\in\mathbb R.
$$

For real times and nonzero-value points, retain $h_t=-F_z/F$ and the original-real-axis kernel $K_t(z,w)=(h_t(z)-\overline{h_t(w)})/(z-\overline w)$. If $m\ge2$, fix $A>B$ above the largest root of the Hermite polynomial below. For all sufficiently small $\tau>0$, the function values at

$$
z_A(\tau)=a-2b\tau+iA\sqrt\tau,\qquad
z_B(\tau)=a-2b\tau+iB\sqrt\tau
$$

satisfy $F(-\tau,z_A(\tau))\ne0$ and $F(-\tau,z_B(\tau))\ne0$. Their order-two matrix $[K_{-\tau}(z_j(\tau),z_k(\tau))]_{j,k\in\{A,B\}}$ has positive diagonal entries but strictly negative determinant. The choice $A=4m$, $B=2m$ works for every $m\ge2$. The following proof gives both the scaled limit and its error; it requires neither a finite global zero divisor nor reality of remote zeros.

First define the local model by integer-coefficient polynomials:

$$
\begin{aligned}
Q_m(u)&=\sum_{j=0}^{\lfloor m/2\rfloor}
 \frac{m!}{j!(m-2j)!}u^{m-2j},\\
P_m(y)&=\sum_{j=0}^{\lfloor m/2\rfloor}
 \frac{(-1)^jm!}{j!(m-2j)!}y^{m-2j},\qquad Q_m(iy)=i^mP_m(y).
\end{aligned}
$$

Comparing coefficients gives $Q_{m+1}=uQ_m+2Q_m'$, $Q_m'=mQ_{m-1}$ and $P_{m+1}=yP_m-2mP_{m-1}$. The polynomial $P_m$ is the characteristic polynomial of the real symmetric tridiagonal matrix $J_m$ with zero diagonal and adjacent off-diagonal entries $\sqrt{2j}$, $1\le j<m$: expanding the determinant along its last row gives the same recurrence and initial values $P_0=1,P_1=y$. Thus all roots are real. The first coordinate of an eigenvector determines every subsequent coordinate through the successive rows; if it vanishes, the vector is zero. Every eigenspace has dimension at most one, so diagonalizability of a real symmetric matrix makes all roots simple. Alternating coordinate signs conjugates $J_m$ to $-J_m$, giving opposite root pairs; for $m\ge2$ the matrix is nonzero, so at least one nonzero pair occurs. The maximum absolute row sum bounds each root modulus by $2\sqrt{2(m-1)}<2m$.

Write the positive roots as $r_j>0$ and let $w_0\in\{0,1\}$ record the zero root. Then $Q_m(u)=u^{w_0}\prod_j(u^2+r_j^2)$. For $y>\max_jr_j$, put

$$
\begin{aligned}
g(y)&=\frac{P_m'(y)}{P_m(y)}
=\frac{w_0}{y}+\sum_j\frac{2y}{y^2-r_j^2}>0,\\
g'(y)&=-\frac{w_0}{y^2}-\sum_j\frac{2(y^2+r_j^2)}{(y^2-r_j^2)^2}<0,\\
(yg(y))'&=-\sum_j\frac{4yr_j^2}{(y^2-r_j^2)^2}<0.
\end{aligned}
$$

The nonzero root pair makes the last two inequalities strict. Since $-Q_m'(iy)/Q_m(iy)=ig(y)$, the model matrix is

$$
L_m=\begin{pmatrix}
g(A)/A&(g(A)+g(B))/(A+B)\\
(g(A)+g(B))/(A+B)&g(B)/B
\end{pmatrix}.
$$

Both diagonal entries are positive, whereas direct factorization gives

$$
\det L_m=
\frac{(Ag(A)-Bg(B))(Ag(B)-Bg(A))}{AB(A+B)^2}<0.
$$

The first factor is negative because $yg(y)$ strictly decreases; the second is positive because $g(B)>g(A)>0$ and $A>B$. Two probes therefore already detect one negative direction, which a single positive diagonal reading cannot detect. For $m=1$, $Q_1=u$ and $g(y)=1/y$ give a positive semidefinite rank-one limiting matrix with determinant zero.

The model must still be transferred to the original analytic function. Set $s=\sqrt\tau$. The heat equation gives the Taylor coefficient of $t^kw^\ell$ as $(-1)^k(\ell+2k)!a_{\ell+2k}/(k!\ell!)$, so every term of parabolic weight $\ell+2k<m$ vanishes. Convergence of the joint Taylor series therefore makes

$$
\frac{F(-s^2,a+su)}{a_ms^m}
=Q_m(u)+bsQ_{m+1}(u)+O(s^2)
$$

extend holomorphically across $s=0$, locally uniformly for bounded $u$. This starts with an existing jointly holomorphic heat family; it does not assert convergent heat evolution for arbitrary analytic initial data. Apply the real horizontal drift correction and use $Q_{m+1}=uQ_m+2Q_m'$ to obtain

$$
\begin{aligned}
G(s,u)&=\frac{F(-s^2,a-2bs^2+su)}{a_ms^m}
=Q_m(u)(1+bsu)+O(s^2),\\
r_s(u)&=-\frac{G_u(s,u)}{G(s,u)}
=-\frac{Q_m'(u)}{Q_m(u)}-bs+O(s^2).
\end{aligned}
$$

On sufficiently small closed neighborhoods of $iA,iB$, the polynomial $Q_m$ is nonzero. The locally uniform expansion and its $u$ derivative keep $G$ nonzero for small $s$ and justify the quotient expansion. The real constant $-bs$ cancels from the kernel numerator, and the drift center remains real. Hence

$$
\begin{aligned}
s^2K_{-s^2}(a-2bs^2+su,a-2bs^2+sv)
&=\frac{r_s(u)-\overline{r_s(v)}}{u-\overline v},\\
\tau\bigl[K_{-\tau}(z_j(\tau),z_k(\tau))\bigr]_{j,k\in\{A,B\}}
&=L_m+O(\tau).
\end{aligned}
$$

The denominators are $i(A+B)$, $2iA$ or $2iB$, all nonzero. Reality makes the matrix Hermitian; continuity transfers the positive diagonals and negative determinant to the original family. Without the drift correction, the same limit holds, but the entry error supplied by this expansion is generally only $O(\sqrt\tau)$.

**Error margin and scope.** At the fixed rational choice $A=4m,B=2m$, the identity $g=P_m'/P_m$ makes every entry of $L_m$ rational. Write $L_m=\left(\begin{smallmatrix}\alpha&c\\c&\beta\end{smallmatrix}\right)$ and $\Delta=c^2-\alpha\beta>0$. Then $v=(c,-\alpha)$ satisfies $v^TL_mv=-\alpha\Delta$. If the maximum absolute entry error of the scaled matrix is bounded by $E\tau$, then

$$
v^*\bigl(\tau[K_{-\tau}]+\tau N\bigr)v
\le-\alpha\Delta+(E\tau+\tau\|N\|_{\max})(c+\alpha)^2.
$$

Thus a strict margin making the right side negative tolerates a Hermitian measurement perturbation $N$ of the original matrix; $\|N\|_{\max}$ denotes its maximum absolute entry. The constant $E$ and the expansion's valid time range depend on the original analytic germ and fixed bank, rather than giving a uniform effective bound for an unknown function. Even when a finite-time matrix already has negative determinant, the fixed model vector need not yet have a negative reading: the margin must actually hold. For $m=1$, the zero limiting determinant does not control the sign of smaller corrections. A negative reading at an arbitrary finite time is not itself a converse multiplicity criterion, because the analytic background and other zeros also contribute.

**From one negative direction to the full inertia.** Two probes reveal one negative direction. Can all negative directions at the same collision be counted exactly? The following continues the manual derivation, with no additional Lean verification claim. Write inertia as the counts of positive, negative and zero eigenvalues $(n_+,n_-,n_0)$.

First take distinct real supports $r_1,\ldots,r_d$ with positive weights $\omega_\ell$, and require the weighted support to be invariant under $r\mapsto-r$; one zero support is allowed. Put $R=\max_\ell|r_\ell|$, choose distinct fixed heights $x_1,\ldots,x_n>R$, and set

$$
\begin{aligned}
g(x)&=\sum_{\ell=1}^d\frac{\omega_\ell}{x-r_\ell},\\
L_{ik}&=\sum_{\ell=1}^d
\frac{\omega_\ell}{(x_i-r_\ell)(x_k+r_\ell)}
=\frac{g(x_i)+g(x_k)}{x_i+x_k}.
\end{aligned}
$$

The last equality follows by a common denominator and reflection pairing; reflection also makes $L$ real symmetric. Write $V(x)=\prod_{i<k}(x_k-x_i)$ and let $V(r_S)$ be the Vandermonde product for a subset $S$ in its inherited order. The two Cauchy matrices $A_{i\ell}=1/(x_i-r_\ell)$ and $B_{i\ell}=1/(x_i+r_\ell)$ give $L=A\operatorname{diag}(\omega)B^T$, hence

$$
\det L=(-1)^{n(n-1)/2}V(x)^2
\sum_{\substack{S\subset\{1,\ldots,d\}\\|S|=n}}
\frac{V(r_S)^2\prod_{\ell\in S}\omega_\ell}
{\prod_{i=1}^n\prod_{\ell\in S}(x_i^2-r_\ell^2)}.
$$

To check the sign, the two square minors are

$$
\det A_S=\frac{(-1)^{n(n-1)/2}V(x)V(r_S)}
{\prod_{i,\ell\in S}(x_i-r_\ell)},\qquad
\det B_S=\frac{V(x)V(r_S)}
{\prod_{i,\ell\in S}(x_i+r_\ell)},
$$

where each abbreviated product runs over all $n$ heights in its first index. The ordinary plus-sign Cauchy formula has a direct proof: after clearing all denominators, the determinant is alternating in each variable family and has total degree $n(n-1)$, so it is a constant times the two Vandermonde products. Taking the residue at $x_n=-r_n$ cancels the cross factors and reduces the constant inductively to one at $n=1$. Replacing the second variable family by $-r$ gives the minus-sign formula. Now expand $A\operatorname{diag}(\omega)B^T$ by determinant multilinearity: repeated selected columns give zero, and grouping the remaining terms by their selected subset gives precisely the Cauchy–Binet sum above.

For $n\le d$, every summand is strictly positive. Thus each leading principal minor $\Delta_k$ satisfies

$$
\operatorname{sgn}\Delta_k=(-1)^{k(k-1)/2},
\qquad 1\le k\le n\le d,\qquad \Delta_0=1.
$$

Nonzero leading minors allow symmetric elimination, giving $L=TDT^T$ with $T$ invertible unit lower triangular and $D_{kk}=\Delta_k/\Delta_{k-1}$. At each step, eliminate the first column and row together using their nonzero pivot and recurse on the Schur complement; the pivot products are exactly the corresponding leading minors. The pivot signs are therefore $+,-,+,-,\ldots$. Invertible congruence preserves inertia, so

$$
\operatorname{inertia}(L)=
\begin{cases}
(\lceil n/2\rceil,\lfloor n/2\rfloor,0),&n\le d,\\
(\lceil d/2\rceil,\lfloor d/2\rfloor,n-d),&n>d.
\end{cases}
$$

The second line also uses the feature factorization's rank bound $d$ and nonsingularity of any principal $d$-node block: that block's positive and negative subspaces already exhaust the full matrix's nonzero rank. Reordering the heights does not affect the result. Reflection pairing with equal reflected weights is necessary for the symmetry and inertia argument.

For the heat collision, use all $m$ real roots of $P_m$, including the negative roots and possible zero, with $d=m$ and $\omega_\ell=1$. Their distinctness and modulus bound below $2m$ were proved above, so rational heights $x_i=2m+i$, $1\le i\le n$, are available. Every entry of

$$
L_{ik}=\frac{P_m'(x_i)/P_m(x_i)+P_m'(x_k)/P_m(x_k)}{x_i+x_k}
$$

is then rational; approximating Hermite roots is unnecessary. The preceding analytic expansion works on every fixed finite bank by choosing root-free neighborhoods of all the $ix_i$. Consequently, for $z_i(\tau)=a-2b\tau+ix_i\sqrt\tau$,

$$
\tau[K_{-\tau}(z_i(\tau),z_k(\tau))]_{i,k=1}^n
=L+O(\tau).
$$

If $n\le m$, the model has no zero eigenvalues. Continuity of Hermitian eigenvalues transfers its entire inertia for all sufficiently small $\tau>0$, rather than only one negative direction. Set $q=\lfloor m/2\rfloor\ge1$. Then $2q$ probes recover all $q$ model negative directions, while any smaller such fixed bank has at most $q-1$. Even multiplicity therefore needs $m$ probes, whereas odd multiplicity needs only $m-1$. This minimum concerns distinct fixed imaginary-axis model heights above the root strip and their small-time limit; it makes no claim about arbitrary complex probes, confluent jets or nodes inside the strip. Moreover, the same order-$n$ inertia occurs for every $m\ge n$: it provides no upper bound on an unknown multiplicity and does not distinguish $m=2q$ from $m=2q+1$. A complete negative-direction count still requires independently acquired multiplicity information.

Rational elimination also supplies an explicit negative subspace. If the columns of $U$ are the even-position standard basis vectors, then $V=T^{-T}U$ satisfies $V^TLV=\operatorname{diag}(D_{22},D_{44},\ldots)\prec0$. To control the full inertia of the actual matrix, take any positive $M\ge\max_{i,k}|L_{ik}|$ and put

$$
B=nM,\qquad \delta_0=\frac{|\det L|}{B^{n-1}}>0
\qquad(n\le m).
$$

The row-sum bound puts every eigenvalue's modulus below or equal to $B$, and their absolute product is $|\det L|$, so every modulus is at least $\delta_0$. Rational heights allow rational $M,\delta_0$. If the maximum entry error is bounded by $E\tau$ on an acquired interval $0<\tau<\tau_1$, and $N_\tau$ is Hermitian noise in the original matrix, a sufficient condition is

$$
n\tau\bigl(E+\|N_\tau\|_{\max}\bigr)<\delta_0.
$$

The left side bounds the total scaled perturbation's operator norm, so the straight-line path from $L$ to the perturbed matrix encounters no zero eigenvalue. The constants $E$ and $\tau_1$ must be supplied separately. An $O(\tau)$ expansion and a rational model gap alone give no uniform effective detection time for an unknown actual multiple zero.

**Why the model's zero modes do not transfer with a fixed sign.** For $n>m$, continuity preserves at least $\lceil m/2\rceil$ positive and $\lfloor m/2\rfloor$ negative directions. The analytic background can determine the remaining signs. Consider the real polynomial heat family

$$
F_c(t,z)=z^2-2t+c(z^4-12tz^2+12t^2),\qquad c\ne0.
$$

Direct differentiation gives $F_t=-F_{zz}$. For either sign of $c$, the zero at $(t,z)=(0,0)$ has exact multiplicity two and $b=0$. The scaled polynomial is $Q_2(u)+c\tau Q_4(u)$. Put $v=c\tau$ and $R_v(y)=P_2(y)-vP_4(y)$, and at $x=(4,5,6)$ set

$$
A(v)_{ik}=\frac{R_v'(x_i)/R_v(x_i)+R_v'(x_k)/R_v(x_k)}{x_i+x_k}.
$$

This is the actual scaled order-three matrix, since $Q_2(iy)+vQ_4(iy)=-R_v(y)$. Here $P_2=y^2-2$ and $P_4=y^4-12y^2+12$. Substitution into these rational functions gives

$$
\begin{aligned}
w&=(7,-23,17)^T,& A(0)w&=0,& \sum_iw_i&=1,\\
w^TA'(0)w&=-2,&
\left.\frac{d}{dv}\det A(v)\right|_{v=0}
&=\frac4{49\cdot529\cdot289}>0.
\end{aligned}
$$

For example, the derivative requires only $\left.\partial_v(R_v'/R_v)\right|_0=-(P_4/P_2)'=-2y-16y/(y^2-2)^2$. In the invertible basis $(e_1,e_2,w)$, the leading order-two block retains one positive and one negative direction near zero. Its cross terms with $w$ are $O(v)$, while the final diagonal entry is $-2v+O(v^2)$. The final Schur complement is therefore also $-2v+O(v^2)$. For all sufficiently small $\tau>0$,

$$
\operatorname{inertia}(A(c\tau))=
\begin{cases}(1,2,0),&c>0,\\(2,1,0),&c<0.\end{cases}
$$

The same local double collision thus gives opposite signs for the extra direction. The $c>0$ initial polynomial already has distant nonreal roots. This refutes only an exact full-inertia claim for oversized banks under local heat hypotheses alone; it is not a counterexample under an additional global real-divisor assumption.

These probes have heights proportional to $\sqrt\tau$ and eventually leave every fixed positive-height region, consistently with the high-half-plane counterexample on the companion page. This is a structural connection between local heat deformation and the original-axis Pick kernel. It supplies none of the compact RH proof's arithmetic upper-bound, spanning or determinant inputs, and neither establishes nor excludes multiple zeros of the actual $\Xi$. Classical RH and Dirichlet GRH retain their established proof status; this bridge does not resolve actual zero simplicity or the open general Hecke, Dedekind and Artin GRH frontiers.

## A Riccati reading without a prior multiplicity bound {#sec-appm-heat-riccati-multiplicity}

The fixed-order inertia above is the same for every $m\ge n$. The heat equation and variation of the readings with height supply different information: a nonlinear scalar tends directly to the multiplicity, without a prior upper bound. This remains a **complete manual derivation, with no additional Lean verification**. A known real base point $a$ and an existing jointly holomorphic real heat family remain inputs; RH does not acquire these data, and no heat evolution from arbitrary analytic initial data is constructed.

Retain $F_t=-F_{zz}$ and $h_t=-F_z/F$, now allowing the finite vanishing order of $F(0,a+w)$ to be $m\ge0$; $m=0$ means the base point is not a zero. For $\tau>0$ define

$$
\begin{aligned}
g_\tau(y)&=\sqrt\tau\,\operatorname{Im}h_{-\tau}(a+iy\sqrt\tau),\\
J_\tau(y)&=yg_\tau(y)-2g_\tau(y)^2-2g_\tau'(y).
\end{aligned}
$$

There exist $0<r<1/4$, $\tau_0>0$ and finite nonnegative constants $A,G,M_3$, depending on this analytic germ, such that all readings are defined for $0<\tau\le\tau_0$ and $|y-1/2|\le r$, with

$$
|J_\tau(1/2)-m|\le A\tau,\qquad
|g_\tau(1/2)|\le G,\qquad
\sup_{|y-1/2|\le r}|g_\tau'''(y)|\le M_3.
$$

**Why one model height works for every finite multiplicity.** The polynomial $P_m$ above is monic and integral: each coefficient's absolute value is the integer $\binom m{2k}(2k)!/k!$. Comparing coefficients gives

$$
2P_m''(y)-yP_m'(y)+mP_m(y)=0,\qquad
2^mP_m(1/2)=1+\sum_{k=1}^{\lfloor m/2\rfloor}
\frac{(-1)^km!4^k}{k!(m-2k)!}\equiv1\pmod4.
$$

Each integer coefficient in the sum is multiplied by $4^k$, so the right side is nonzero, including when $m=0,1$. Thus height $1/2$ avoids every $P_m$ root without an estimate of the largest root. On a root-free neighborhood of that point put $g=P_m'/P_m$; dividing the differential equation by $P_m$ yields

$$
g'(y)=\frac{yg(y)-m}{2}-g(y)^2,\qquad
yg(y)-2g(y)^2-2g'(y)=m.
$$

No positivity or monotonicity of $g$ is needed; the height can lie below the top transverse pole. A common nonzero model height does not supply a root-free neighborhood or denominator lower bound uniform over all $m$.

**Evenness cancels the first complete-background correction.** Put $s=\sqrt\tau$ without a horizontal drift and define

$$
U(s,u)=\frac{F(-s^2,a+su)}{a_ms^m},\qquad
R(s,u)=-\frac{U_u(s,u)}{U(s,u)}.
$$

The joint Taylor coefficient formula above still applies to $m=0$. Every term of parabolic weight below $m$ vanishes, so $U$ extends jointly holomorphically across $s=0$, with $U(0,u)=Q_m(u)$. Since $Q_m(i/2)\ne0$, choose a small product neighborhood of $(0,i/2)$ where $U$ never vanishes; on a smaller closed box, $R$ and every fixed-order derivative are bounded. For real $s,y$, reality gives

$$
\begin{aligned}
U(-s,iy)&=(-1)^m\overline{U(s,iy)},\\
U_u(-s,iy)&=(-1)^{m+1}\overline{U_u(s,iy)},\\
R(-s,iy)&=-\overline{R(s,iy)},\qquad
R(0,iy)=i\frac{P_m'(y)}{P_m(y)}.
\end{aligned}
$$

Consequently $\operatorname{Im}R(s,iy)$ is even in $s$. Its real-analytic Taylor expansion and fixed-order $y$ derivatives are uniform on a smaller closed interval, giving $g_\tau=g+O(\tau)$ and $g_\tau'=g'+O(\tau)$, with a uniform third $y$ derivative bound. Substitution into the model identity gives the stated $A,G,M_3$. Their existence does not supply computable values for an unknown analytic germ.

**Three ordinary readings implement the derivative.** For integers $n\ge3$ take

$$
\tau_n=n^{-6},\qquad \delta_n=1/n,\qquad
z_{n,j}=a+in^{-3}(1/2+j/n),\quad j=-1,0,1.
$$

The three points are distinct and lie in the upper half-plane. If complex measurements satisfy $|\widehat h_{n,j}-h_{-\tau_n}(z_{n,j})|\le\varepsilon$, set

$$
\widehat g_{n,j}=n^{-3}\operatorname{Im}\widehat h_{n,j},\qquad
\widehat m_n=\tfrac12\widehat g_{n,0}-2\widehat g_{n,0}^2
-n(\widehat g_{n,1}-\widehat g_{n,-1}).
$$

Whenever $n^{-6}\le\tau_0$ and $1/n\le r$, the complete error bound is

$$
\begin{aligned}
|\widehat m_n-m|\le{}&\frac A{n^6}+\frac{M_3}{3n^2}
+\left(\tfrac12+4G\right)\frac\varepsilon{n^3}\\
&+\frac{2\varepsilon^2}{n^6}+\frac{2\varepsilon}{n^2}.
\end{aligned}
$$

To prove it, expand each endpoint of a real $C^3$ function $f$ to degree two. Each Taylor remainder has magnitude at most $\delta^3\sup|f'''|/6$, hence

$$
\left|\frac{f(y+\delta)-f(y-\delta)}{2\delta}-f'(y)\right|
\le\frac{\delta^2}{6}\sup|f'''|.
$$

Each scaled reading has error at most $\eta=n^{-3}\varepsilon$, so the central difference pays another $\eta/\delta$; the derivative's coefficient in $J$ is two. If $|\widehat f-f|\le\eta$, expanding the square gives

$$
|y\widehat f-2\widehat f^2-(yf-2f^2)|
\le(|y|+4|f|)\eta+2\eta^2.
$$

Take $y=1/2$ and $\delta=1/n$, then add $A\tau_n$ to obtain the bound. The physical adjacent spacing is $n^{-4}$, not $1/n$. For every fixed finite $\varepsilon$, the right side tends to zero, so rounding $\widehat m_n$ to the nearest integer eventually recovers $m$ exactly. Certifying a particular $n$ still requires the actual validity box and constants, and the **complete right side must be strictly below $1/2$**. Each time uses only three readings, but the guarantee concerns a sequence of moving-time experiments, rather than a global algorithm with three fixed queries.

**Why finite times need an analytic-germ error bound.** For any real $c$, the entire family

$$
F_c(t,z)=e^{cz-c^2t}(z-2ct)
$$

directly satisfies $F_t=-F_{zz}$, and $F_c(0,z)=e^{cz}z$ has exact multiplicity one at zero. Put $x=2c\sqrt\tau$. The real exponential factor contributes only a real constant to $h$, so

$$
g_\tau(y)=\frac y{x^2+y^2},\qquad
J_\tau(y)=\frac{y^2}{x^2+y^2}
-\frac{2x^2}{(x^2+y^2)^2}.
$$

For $c=1$, $\tau=1/16$ and $y=1/2$, we get $J_\tau=-3/2$; at any fixed positive $\tau$, taking $|c|\to\infty$ instead makes this reading tend to zero. For every fixed $c$, it still tends to one as $\tau\downarrow0$. Thus the sign or rounding at an arbitrary finite time cannot certify multiplicity, and this observable has no common time threshold over all permitted analytic germs. This is not an impossibility theorem for every algorithm using additional data.

## A degree certificate for finite-time ambiguity {#sec-appm-fixed-time-degree-bound}

The preceding counterexample concerns one Riccati observable. How much can an arbitrary finite bank of readings identify at a fixed time? The following complete manual argument in real polynomial heat families gives a quantitative answer: a finite bank can agree with any initial multiplicity at an explicit degree bound; a known degree cap, in turn, permits recovery from sufficiently many exact readings. The statements use different prior information. Neither has additional Lean verification.

**Preserving observed jets while prescribing initial jets.** Translate the known real base point $a$, using $x=z-a$. Fix $\tau>0$, distinct positive heights $y_1,\ldots,y_n$ and nonnegative integers $K_i$. Prescribe arbitrary complex data $b_{i,k}$ at $t=-\tau$, $x=iy_i$, for $0\le k\le K_i$, with conjugate data at $-iy_i$. Put

$$
\begin{aligned}
r_i&=\left\lceil\frac{K_i+1}{2}\right\rceil,\qquad
R(x)=\prod_{i=1}^n(x^2+y_i^2)^{r_i},\\
d&=2\sum_{i=1}^n r_i,\qquad q(x)=R(x)^2.
\end{aligned}
$$

For every integer $m\ge0$ and real numbers $\beta_0,\ldots,\beta_m$, there is a real polynomial $S$ of degree at most $2d+m$ such that

$$
\begin{aligned}
F(t,a+x)&=\exp(-(t+\tau)D_x^2)S(x),\\
D_x^kF(-\tau,a+iy_i)&=b_{i,k}\quad(0\le k\le K_i),\\
D_x^jF(0,a)&=\beta_j\quad(0\le j\le m).
\end{aligned}
$$

The exponential of the differential operator is a finite sum on polynomials. Thus $F$ is entire in $(t,z)$, respects real conjugation, satisfies $F_t=-F_{zz}$ and retains the spatial degree bound. Taking $\beta_j=0$ for $j<m$ and $\beta_m=m!$ gives exact initial vanishing order $m$ at $a$; for $m=0$ the value is one, so this is not a zero. If $a$ is known to be a zero, use only $m\ge1$. For an empty bank take $R=q=1$, $d=0$.

First let $N=2\sum_i(K_i+1)$. Ordinary polynomial Hermite interpolation gives a unique $S_0$ of degree less than $N$: homogeneous jet data force divisibility by all the appropriate powers of the distinct-node factors, whose product has degree $N$. A homogeneous solution of degree less than $N$ is therefore zero, making the linear map between equal-dimensional finite spaces surjective. Conjugate compatibility and uniqueness make $S_0$ real. For the empty bank use $S_0=0$. Since $2r_i\ge K_i+1$, every candidate below preserves the observations exactly and has degree at most $2d+m$:

$$
S(x)=S_0(x)+q(x)\sum_{\ell=0}^m c_\ell x^\ell.
$$

The remaining target equations involve a time separation. Define the real matrix and target difference

$$
\begin{aligned}
A_{j\ell}&=\left[D_x^j\exp(-\tau D_x^2)(q(x)x^\ell)\right]_{x=0},\\
\delta_j&=\beta_j-\left[D_x^j\exp(-\tau D_x^2)S_0(x)\right]_{x=0},
\qquad 0\le j,\ell\le m.
\end{aligned}
$$

It suffices to solve $Ac=\delta$. Ordinary node interpolation alone does not guarantee that this matrix is invertible; the square factor $q$ is essential.

**A Gaussian Gram determinant guarantees invertibility.** Let $X$ have the standard real Gaussian law, let $\sigma=\sqrt{2\tau}$, and let $\mathrm{He}_j$ be the monic probabilists' Hermite polynomial, namely $(-1)^je^{X^2/2}D_X^je^{-X^2/2}$. Comparing monomials and Gaussian moments, then integrating by parts $j$ times, gives for every complex polynomial $P$

$$
\begin{aligned}
\left[\exp(-\tau D_x^2)P(x)\right]_{x=0}
&=\mathbb E P(i\sigma X),\\
\mathbb E P^{(j)}(i\sigma X)
&=(i\sigma)^{-j}\mathbb E[\mathrm{He}_j(X)P(i\sigma X)].
\end{aligned}
$$

The first identity uses vanishing odd Gaussian moments and $\mathbb E X^{2k}=(2k)!/(2^kk!)$. In the second, all boundary terms vanish because a polynomial times any derivative of the Gaussian density tends to zero at both ends; the chain rule contributes $(i\sigma)^j$. These are finite polynomial identities and require no heat evolution of arbitrary analytic germs.

Since $R$ is real and even, $W(X)=R(i\sigma X)$ is a real polynomial of degree $d$, with leading coefficient $\gamma=(i\sigma)^d$. Define

$$
H_{j\ell}=\mathbb E[X^{j+\ell}W(X)^2],\qquad
B_{j\ell}=\mathbb E[\mathrm{He}_j(X)X^\ell W(X)^2].
$$

The matrix $H$ is positive definite: the square of a nonzero real polynomial times $W^2$ vanishes at only finitely many points and has strictly positive Gaussian integral. The coefficient matrix $T$ expressing $\mathrm{He}_j$ in monomials is lower unit triangular, so $B=TH$. The Gaussian identities also give

$$
\begin{aligned}
A_{j\ell}&=(i\sigma)^{\ell-j}B_{j\ell},\qquad
A=D_0^{-1}BD_0,\quad (D_0)_{jj}=(i\sigma)^j,\\
\det A&=\det B=\det H>0.
\end{aligned}
$$

Thus $Ac=\delta$ has a unique real solution, completing the construction. The matrix $A$ is generally nonsymmetric; the positive definite object is the Gaussian Gram matrix $H$.

The proof also supplies an explicit lower bound. Expand $WX^\ell$ in $\mathrm{He}_k$, with coefficients $C_{k\ell}$, for $0\le k\le d+m$. The same integration by parts gives Hermite orthogonality and squared norms $k!$, hence

$$
H=C^T\operatorname{diag}(0!,1!,\ldots,(d+m)!)C.
$$

Rows $d,\ldots,d+m$ of $C$ form an upper triangular square block: for $\ell<j$, the degree of $WX^\ell$ is less than $d+j$, so $C_{d+j,\ell}=0$, and all diagonal entries are $\gamma$. Every term in the Cauchy–Binet expansion is a squared real minor times positive factorials. Retaining just this row set gives

$$
\det A\ge L:=(2\tau)^{d(m+1)}\prod_{j=0}^m(d+j)!>0.
$$

For a supplied positive bound $M\ge\max_{j,\ell}|A_{j\ell}|$, expanding each cofactor into its $m!$ terms further gives

$$
\|A^{-1}\|_\infty\le\frac{(m+1)m!M^m}{L},\qquad
\max_\ell|c_\ell|\le\frac{(m+1)m!M^m}{L}\max_j|\delta_j|.
$$

The matrix norm is maximum absolute row sum; for $m=0$ the empty cofactor is one. This is not a uniform stability conclusion for every interpolation stage: close observation nodes can make $S_0$ ill-conditioned, and matrix entries can grow with height. If $\tau,y_i$ are positive rational numbers, $b_{i,k}\in\mathbb Q(i)$ and $\beta_j\in\mathbb Q$, then $S_0,q,A,\delta,S$ are rational data, constructible by exact elimination within the stated degree. When all $K_i$ are odd, $N=2d$; arbitrary observation and target jets have $N+m+1$ independent real coordinates, too many for a polynomial space of degree less than $N+m$. The universal degree bound is then optimal for full jet interpolation, without claiming optimality for a particular reading transcript.

**Identical finite readings, different initial multiplicities.** For $n$ ordinary readings of $h=-F_z/F$, take $K_i=1$, giving $2d=4n$. Use the nonzero observed values and first derivatives of the stationary family $F(t,a+x)=x$ as data. For every $m\ge1$, the construction gives a heat family of degree at most $4n+m$ and exact initial order $m$, preserving all $F,F_z$ and therefore all readings $h=-1/(iy_i)$. To preserve jets of $h$ through order $k_i$, it suffices to preserve $F$ through $K_i=k_i+1$, because the preserved denominators are nonzero.

A double-zero example that can be checked by hand is $\tau=y_1=1$ and

$$
\begin{aligned}
S(x)&=x+(x^2+1)^2\left(\frac{98}{433}-\frac{x}{49}+\frac{9x^2}{433}\right),\\
f(x)&=\exp(-D_x^2)S(x)\\
&=x^2+\frac{18}{49}x^3-\frac{154}{433}x^4
-\frac1{49}x^5+\frac9{433}x^6.
\end{aligned}
$$

Direct substitution gives $S(i)=i$ and $S'(i)=1$, while $f$ has order two at zero. Its value, derivative and logarithmic derivative at $t=-1,z=i$ therefore agree exactly with the stationary family whose initial zero is simple.

In particular, suppose a degree cap $D\ge2$ is known. If a deterministic algorithm using only ordinary $h$ readings at one fixed negative time on this vertical line stops on the stationary baseline after $n$ distinct heights, with $4n+2\le D$, the identical complete transcript also comes from a double-zero family within the same degree cap. Adaptive heights do not distinguish this transcript: after fitting the final finite bank, induction in query order gives the same answers and next deterministic choices. Thus every universally correct algorithm of this kind needs at least $\lfloor(D-2)/4\rfloor+1$ distinct readings on that baseline before certifying simplicity. Repeated queries add no constraint. This is a sufficient ambiguity bound, not an exact minimum query count.

**Reconstruction with a known degree.** Conversely, let $D\ge1$. Suppose nonzero real polynomials $S,T$ of degree at most $D$ are nonzero and have the same logarithmic derivative at $D$ distinct positive imaginary nodes. Their Wronskian $S' T-ST'$ vanishes at those nodes and their conjugates, giving $2D$ zeros. Its degree is at most $2D-2$: if both degrees are $D$, the leading terms cancel; otherwise the sum of the degrees minus one is already at most this bound. The Wronskian therefore vanishes identically. On a real open interval where $T$ is nonzero, $S/T$ has derivative zero, and the polynomial identity principle gives $S=cT$ for $c\in\mathbb R\setminus\{0\}$. Heat evolution preserves proportionality and therefore initial multiplicity.

Given exact algebraic values of $\tau,y_i,h_i$, solve the real homogeneous linear equations in degree at most $D$

$$
S'(iy_i)+h_iS(iy_i)=0,\qquad 1\le i\le D.
$$

The true observed slice is a nonzero solution. Even if a candidate vanishes at a probe, the linear relation still makes its Wronskian with the true slice zero there; the same argument forces every nonzero solution to be proportional to the true slice. The solution space is therefore one-dimensional, and all its nonzero members have nonzero observed values. Apply $\exp(-\tau D_x^2)$ and read the first nonzero target coefficient to obtain the initial multiplicity. This requires a valid degree cap, $D$ probes with nonzero true denominators and exact arithmetic; these inputs are not acquired for actual $\Xi$.

**The exact threshold for a guarantee over every bank: manual derivation.** Write $h_S=-S'/S$. For integers $D\ge1$ and $n\ge0$, let $U(D,n)$ mean: for every bank of $n$ distinct positive heights $y_i$ and every pair of nonzero real polynomials $S,T$ of degree at most $D$, if all $S(iy_i)T(iy_i)\ne0$ and $h_S(iy_i)=h_T(iy_i)$, then the polynomials are proportional. Precisely,

$$
U(D,n)\quad\Longleftrightarrow\quad n\ge D.
$$

The Wronskian argument above proves sufficiency. Necessity only requires constructing one bank of $D-1$ valid nodes; it does not say that every such bank fails, and is not an adaptive query lower bound. Constants, $D=0$, need no readings; for $D=1,n=0$ use $S=z,T=1$. We now construct a counterexample for every $D\ge2$, retaining real-rooted initial slices and a known zero when $D\ge3$.

Fix $\tau>0$, write $N=D-1$, and define the finite heat polynomials

$$
Q_n(z)=\exp(\tau D_z^2)z^n,\qquad P_n(y)=i^{-n}Q_n(iy).
$$

Comparing coefficients in the finite sums gives $Q_n'=nQ_{n-1}$, while $P_n$ is real and monic with the parity of $n$, satisfying

$$
P_0=1,\qquad P_1=y,\qquad
P_{n+1}=yP_n-2\tau nP_{n-1}.
$$

Induction shows that $P_n$ has $n$ simple real roots and consecutive root sets interlace. Indeed, if $r_1<\cdots<r_n$ are the roots of $P_n$, interlacing and monicity give $\operatorname{sgn}P_{n-1}(r_j)=(-1)^{n-j}$. The recurrence gives $P_{n+1}(r_j)$ sign $(-1)^{n-j+1}$, placing a root in every adjacent gap. Its rightmost value is negative and its sign at positive infinity is positive; its leftmost value has sign $(-1)^n$ and its sign at negative infinity is $(-1)^{n+1}$, giving one further root on each side. These $n+1$ distinct roots exhaust its degree, are all simple, and establish the next interlacing step; $P_0,P_1$ start the induction.

Let $A$ be the roots of $P_N$ and choose a positive lower bound $\delta$ on their pairwise separation; when $N=1$, $A=\{0\}$ and any $\delta>0$ suffices. Set

$$
\begin{aligned}
0<\epsilon&\le\frac{\delta^2}{64N},\qquad r=\frac\delta4,\\
P(y)&=\prod_{a\in A}(y-a),\qquad
R(y)=y+\epsilon\sum_{a\in A}\frac1{y-a},\\
V(y)&=P(y)^2+\epsilon\bigl(P''(y)P(y)-P'(y)^2\bigr).
\end{aligned}
$$

The root set is symmetric about zero, so $R$ is odd and $V$ is a real even monic polynomial of degree $2N$. Away from the poles $V=P^2R'$; at each pole $a$, $V(a)=-\epsilon P'(a)^2<0$. At $a\pm r$, all other poles are at least $3\delta/4$ away, so

$$
\epsilon\sum_{b\in A}\frac1{(a\pm r-b)^2}
\le\frac{\epsilon}{\delta^2}\left(16+\frac{16(N-1)}9\right)
\le\frac14.
$$

Thus $V(a\pm r)>0$. The intermediate value theorem supplies a root in each of $(a-r,a)$ and $(a,a+r)$. These $2N$ intervals are disjoint, so the roots exhaust the degree of $V$, are all simple and nonzero, and occur in opposite pairs. Exactly $N$ roots $y_1,\ldots,y_N$ are positive, and none is a pole.

The critical values must also be nonzero for the readings to be valid. At any critical point $y$, Cauchy–Schwarz gives

$$
\left|\epsilon\sum_{a\in A}\frac1{y-a}\right|
\le\epsilon\sqrt{N\sum_{a\in A}\frac1{(y-a)^2}}
=\sqrt{N\epsilon}\le\frac\delta8.
$$

If its interval adjoins a nonzero pole $a$, symmetry and separation give $|a|\ge\delta/2$ and $|y|>\delta/4$, hence $|R(y)|>\delta/8$. If it adjoins the central pole, then $0<|y|<\delta/4$; write the other poles as $\pm a_j$, where $a_j\ge\delta$ and $k=(N-1)/2$. Then

$$
\frac{R(y)}y=1+\frac\epsilon{y^2}
+2\epsilon\sum_{j=1}^k\frac1{y^2-a_j^2},\qquad
\left|2\epsilon\sum_{j=1}^k\frac1{y^2-a_j^2}\right|
\le\frac{32\epsilon k}{15\delta^2}<\frac1{60}.
$$

Thus $R(y)/y>0$ in the central case as well. Now take the real monic observed slices

$$
T(z)=\prod_{a\in A}(z-ia)=Q_N(z),\qquad
S(z)=zT(z)-\epsilon T'(z).
$$

Symmetry makes the coefficients real; their degrees are $N$ and $N+1=D$. The identity $S(z)/T(z)=iR(-iz)$ gives $(S/T)'(iy_j)=R'(y_j)=0$, and nonzero critical values give $S(iy_j)T(iy_j)\ne0$. Hence all $N=D-1$ ordinary complex readings agree although the polynomials are not proportional. Taking subsets also disproves every $n<D-1$, completing necessity for $U$.

**Even with real-rooted initial slices and a known zero.** Place these observed slices at time $-\tau$: take $F_S(t,z)=\exp(-(t+\tau)D_z^2)S(z)$, and similarly for $F_T$. The finite heat operator is invertible and preserves degree; the families satisfy $F_t=-F_{zz}$. For $j\ge1$, termwise differentiation gives $D_z^{2j}(zT)=zD_z^{2j}T+2jD_z^{2j-1}T$; inserting the $j=0$ term directly then gives

$$
\begin{aligned}
\exp(-\tau D_z^2)(zT)
&=(z-2\tau D_z)\exp(-\tau D_z^2)T,\\
F_T(0,z)&=z^N,\\
F_S(0,z)&=z^{N-1}\bigl(z^2-N(2\tau+\epsilon)\bigr).
\end{aligned}
$$

Both initial slices are real-rooted, with exact orders at zero $N$ and $N-1$. When $D\ge3$, both have a known zero, so even in this restricted class the threshold guaranteeing identification of initial multiplicity for every valid bank is exactly $D$. This does not require every root to be simple.

Small degrees differ. When $D=1$ and a zero is known, no readings are needed to know its order is one. For $D=2$, write the initial slices as $az^2+bz$ and $cz^2+dz$; at time $-\tau$ the slices are $a(z^2+2\tau)+bz$ and $c(z^2+2\tau)+dz$. Their Wronskian is

$$
(ad-bc)(z^2-2\tau).
$$

At $z=iy$ with $y>0$ the second factor is nonzero, so one valid matching reading forces proportionality; zero readings cannot distinguish $z$ from $z^2$. Thus the thresholds in the class with a known initial zero and real-rooted initial slices are $0,1,D$ for $D=1,2,\ge3$, respectively.

**An explicit cubic example with a simple and a double zero.** Set $\tau=1$. The observed slices $S=z^3+z$ and $T=z^2+2$ come from

$$
F_S(t,z)=z^3-(5+6t)z,\qquad F_T(t,z)=z^2-2t.
$$

Both families satisfy the heat equation. Their initial slices are $z(z^2-5)$ and $z^2$, with a simple and a double zero at zero, respectively; both remain real-rooted for every real $t\ge0$. Direct calculation gives

$$
S'T-ST'=z^4+5z^2+2,\qquad
y_\pm=\sqrt{\frac{5\pm\sqrt{17}}2}.
$$

The two heights are distinct and positive, and neither squared height is $1$ or $2$, so $S(iy_\pm)T(iy_\pm)\ne0$, while both Wronskian values vanish. The ordinary $h$ readings agree exactly at these two valid probes at the same time $-1$. This example preserves only those logarithmic derivatives, not unobserved $F,F_z$ values or higher derivatives. These results concern a degree cap; a supplied exact degree is different information, and a worst bank does not supply an adaptive minimum query count.

**One complex reading identifies multiplicity when the degree is exactly three: manual derivation.** The preceding example compares polynomials of different degrees. Knowing that the initial polynomial has exact degree three and a zero at zero supplies different information. After division by the nonzero leading coefficient, every such real polynomial and its heat family take the form

$$
\begin{aligned}
f_{b,c}(z)&=z^3+bz^2+cz,\qquad b,c\in\mathbb R,\\
F_{b,c}(t,z)&=z^3+bz^2+(c-6t)z-2bt,\\
P_{b,c}(z)&=F_{b,c}(-\tau,z)
=z^3+bz^2+(c+6\tau)z+2\tau b,\qquad \tau>0.
\end{aligned}
$$

Direct differentiation gives $F_t=-F_{zz}$. The initial order at zero is one, two or three according as $c\ne0$, $c=0,b\ne0$ or $b=c=0$. For any $y>0$ with $P_{b,c}(iy)\ne0$, read the full complex number $h_{b,c}(iy)=-P_{b,c}'(iy)/P_{b,c}(iy)$. One such valid reading uniquely determines the initial multiplicity; this conditional result does not even require initial real-rootedness.

The proof identifies coefficients rather than invoking a generic rank count. Compare $(b,c)$ and $(B,C)$, writing $P=P_{b,c}$ and $Q=P_{B,C}$. Direct expansion gives

$$
W(z):=P'Q-PQ'
=(B-b)(z^4+12\tau^2)+2(C-c)z^3
+(bC-cB)(z^2-2\tau).
$$

When both denominators are nonzero, equal readings are equivalent to $W(iy)=0$. Its imaginary part is $-2(C-c)y^3$, so $C=c$; its real part is then

$$
(B-b)\bigl(y^4+c(y^2+2\tau)+12\tau^2\bigr)=0.
$$

If $c\ne0$, both initial zeros are simple. If $c=0$, the bracket is strictly positive, so $B=b$, distinguishing double from triple zeros as well. This exhausts the cases. Normalizing a nonmonic polynomial changes neither its logarithmic derivative, multiplicity nor denominator nonvanishing. Zero readings cannot distinguish the initially real-rooted polynomials $z^3-z,z^3+z^2,z^3$, so the threshold over valid banks in the exact-cubic class is precisely one full complex probe. This leaves the three-probe threshold for degree cap three intact and supplies no formula for other exact degrees.

**Multiplicity identification need not reconstruct the polynomial.** The same calculation describes the complete fiber: provided both samples are valid, readings agree if and only if

$$
C=c,\qquad \bigl(B=b\ \lor\ c=c_*\bigr),\qquad
c_*:=-\frac{y^4+12\tau^2}{y^2+2\tau}.
$$

If $y^2\ne2\tau$, every real $b$ in the exceptional fiber gives a valid sample, since

$$
\begin{aligned}
P_{b,c_*}(iy)&=(2\tau-y^2)
\left(b+\frac{2iy^3}{y^2+2\tau}\right)\ne0,\\
h_{b,c_*}(iy)&=\frac{2iy}{y^2-2\tau}.
\end{aligned}
$$

The bracket has positive imaginary part. Since $c_*<0$, the initial quadratic factor has discriminant $b^2-4c_*>0$ and nonzero roots. Thus the entire exceptional fiber is initially real-rooted with all roots simple. At $\tau=1/2,y=2$, the polynomials $z^3-(19/5)z$ and $z^3+z^2-(19/5)z$ both give $4i/3$. If $y^2=2\tau$, then $c_*=-4\tau$ and every member of the exceptional fiber vanishes at the probe, so none counts as a valid reading. Conversely, at this special height with $c\ne-4\tau$, put $u=\operatorname{Re}h$ and $r=y\operatorname{Im}h$. Direct substitution gives

$$
h=-\frac{2b}{c+4\tau}+\frac{ic}{y(c+4\tau)},\qquad
c=\frac{4\tau r}{1-r},\qquad b=-\frac{2\tau u}{1-r}.
$$

Here $r\ne1$, so a valid reading at the special height even reconstructs the normalized cubic, but does not guarantee acquisition of a valid reading throughout the class.

**Safe acquisition and noisy identification still need separate arguments.** In the initially real-rooted exact-cubic class, a height is valid for every member if and only if $y^2>6\tau$. Indeed,

$$
P_{b,c}(iy)=b(2\tau-y^2)+iy(c+6\tau-y^2).
$$

If this vanished with $y^2>6\tau$, it would first force $b=0$ and then $c=y^2-6\tau>0$, contradicting real-rootedness of $z(z^2+c)$. Conversely, for $0<y^2\le6\tau$, the initially real-rooted polynomial $z^3+(y^2-6\tau)z$ has observed slice $z^3+y^2z$, which vanishes at $iy$, including the equality boundary.

A single Pick diagonal cannot replace the full complex reading. At $\tau=1/2,y=1$, taking $c=0$ gives $h=-b$. The initial polynomials $z^3$ and $z^3+z^2$ have valid readings $0,-1$, but both have $K_h(i,i)=\operatorname{Im}h(i)=0$, where $K_h(z,w)=(h(z)-\overline{h(w)})/(z-\bar w)$.

Even full complex readings supply no uniform positive noise tolerance. Still at $\tau=1/2,y=1$, the initial polynomials $f_\epsilon=z^3+z^2-\epsilon z$ and $g=z^3+z^2$ have simple and double zeros, respectively, for $0<\epsilon<1$. The former has quadratic-factor discriminant $1+4\epsilon>0$, and the latter factors as $z^2(z+1)$, so both are real-rooted, and

$$
h_\epsilon=\frac{-2-i\epsilon}{2-\epsilon},\qquad h_g=-1,\qquad
|h_\epsilon-h_g|=\frac{\sqrt2\epsilon}{2-\epsilon}\le\sqrt2\epsilon.
$$

For any noise radius $\eta>0$, choose $0<\epsilon<\min(1,\eta)$. The midpoint of the two readings lies inside both error disks of radius $\eta$. The same obstruction holds for any fixed finite bank of positive heights: the observed slice of $g$ never vanishes on the positive imaginary axis, since its real part can vanish only at $y=1$, where its imaginary part is two. Hence, as $\epsilon\to0$, all denominators in the finite bank remain nonzero and all reading differences tend to zero. This is a noisy fixed-bank obstruction, not an adaptive-sampling lower bound; exact identifiability cannot replace an acquired coefficient separation or another error margin.

**Exact quartic degree still has universal threshold four: a manual derivation.** The cubic saving does not extend automatically. Fix $\tau>0$, let the initial real polynomial $f$ have exact degree four and $f(0)=0$, put $F_f(t,z)=\exp(-tD_z^2)f(z)$ and $P_f(z)=F_f(-\tau,z)$, and, only when $P_f(iy)\ne0$, read the full complex number $h_f(iy)=-P_f'(iy)/P_f(iy)$. For an integer $n\ge0$, require that, for every pair of such initially real-rooted polynomials and every bank of $n$ distinct positive heights valid for both, equal readings imply equal initial multiplicities. This guarantee holds if and only if $n\ge4$.

First prove sufficiency, without needing initial real-rootedness. After monic normalization, write

$$
\begin{aligned}
f&=z^4+bz^3+cz^2+dz,\\
g&=f+uz^3+vz^2+wz,\\
P_f&=z^4+bz^3+(c+12\tau)z^2+(d+6\tau b)z+2\tau c+12\tau^2,\\
P_g-P_f&=uz^3+vz^2+(w+6\tau u)z+2\tau v.
\end{aligned}
$$

Set $W=P_f'P_g-P_fP_g'$. The degree-seven terms cancel, so its degree is at most six unless it vanishes. Four matching valid readings give four positive imaginary roots; real coefficients supply their four negative imaginary conjugates. These eight distinct roots force $W=0$. Its coefficients in degrees six, five and four are respectively $u$, $2v$ and $(6\tau-c)u+bv+3w$, giving $u=v=w=0$ successively. Thus four readings even recover the whole normalized polynomial; with more readings, take any four.

Necessity requires initial slices of the same quartic degree. At $\tau=1$ take

$$
\begin{aligned}
f&=z^4-7z^2=z^2(z^2-7),\\
g&=z^4+z^3-7z^2+4z=zq(z),\qquad q(z)=z^3+z^2-7z+4,\\
F_f(t,z)&=z^4-(7+12t)z^2+14t+12t^2,\\
F_g(t,z)&=F_f(t,z)+z^3+(4-6t)z.
\end{aligned}
$$

Direct differentiation verifies the heat equation and initial values. The initial zero orders are two and one. The former is visibly real-rooted; for the latter, $q(-4)=-16$, $q(-3)=7$, $q(0)=4$, $q(1)=-1$ and $q(2)=2$ give a root in each of the disjoint intervals $(-4,-3)$, $(0,1)$ and $(1,2)$, exhausting the cubic degree. It too is real-rooted. At observation time $-1$, write

$$
\begin{aligned}
P&=z^4+5z^2-2,\qquad Q=P+z^3+10z,\\
P'Q-PQ'&=(z^2+2)(z^4+23z^2+10),\\
s_0&=2,\qquad s_\pm=\frac{23\pm\sqrt{489}}2,\qquad y_j=\sqrt{s_j}.
\end{aligned}
$$

The latter two are roots of $s^2-23s+10$; their positive sum, positive product and positive discriminant make them distinct and positive, while $2^2-23\cdot2+10=-32$ excludes two. Thus the three positive heights are distinct and the Wronskian vanishes at their probes.

Each denominator must also be nonzero. With $s=y^2$,

$$
P(iy)=A(s):=s^2-5s-2,\qquad Q(iy)=A(s)+iy(10-s).
$$

At $s_0=2$ we have $A=-8$; at either other root, $A=18s-12$, which could vanish only at $s=2/3$, whereas $(2/3)^2-23(2/3)+10=-44/9\ne0$. All three $P$ values are therefore nonzero, and all three $Q$ values have the same nonzero real parts. The three full complex readings agree exactly despite different initial multiplicities. Ordinary Pick matrices formed from these readings agree as well; no positivity is needed or asserted here.

Finally put $a=\sqrt\tau>0$, replace the initial polynomials by $f_a(z)=a^4f(z/a)$ and $g_a(z)=a^4g(z/a)$, and use the heat families $a^4F_f(t/a^2,z/a)$ and its counterpart for $g$. The chain rule preserves the heat equation, while real-rootedness, exact degree and multiplicity are preserved too. At time $-\tau$,

$$
P_{f_a}(z)=a^4P(z/a),\qquad P_{g_a}(z)=a^4Q(z/a),\qquad
h_{f_a}(iay)=\frac{h_f(iy)}a,\qquad h_{g_a}(iay)=\frac{h_g(iy)}a.
$$

The three scaled heights therefore give valid matching readings at every positive observation scale; subsets refute every smaller number of readings, including zero. This proves necessity. The lower bound concerns a guarantee over all valid banks; it neither says that every three-probe bank fails nor excludes a shorter designed or adaptive acquisition.

**One fixed height, varying times: the quartic threshold remains four, a manual derivation.** Can samples be saved by fixing the probe at $iy$, with $y>0$, and reading at different negative times? Keep an initial real polynomial $f$ of exact degree four with $f(0)=0$, but now write $P_f(\tau,z)=F_f(-\tau,z)=\exp(\tau D_z^2)f(z)$. When $P_f(\tau,iy)\ne0$, read $h_f(\tau,iy)=-\partial_zP_f(\tau,iy)/P_f(\tau,iy)$. For each fixed $y>0$ and integer $n\ge0$, require that, for every pair of such initially real-rooted polynomials and every bank of $n$ distinct positive times $\tau_j$ valid for both, equal full complex readings imply equal initial multiplicities. This guarantee again holds if and only if $n\ge4$.

First normalize to monic polynomials, retaining $f=z^4+bz^3+cz^2+dz$ and $g=f+uz^3+vz^2+wz$, and put $s=y^2$. The observed values expand directly as

$$
\begin{aligned}
P_f(\tau,iy)&=A+iyB,&\quad \partial_zP_f(\tau,iy)&=C+iyD,\\
A&=s^2-(c+12\tau)s+2\tau c+12\tau^2,& B&=d+(6\tau-s)b,\\
C&=d+(6\tau-3s)b,&D&=2c+24\tau-4s.
\end{aligned}
$$

Set $W=(\partial_zP_f)P_g-P_f\partial_zP_g$. With both denominators nonzero, matching readings are equivalent to $W(\tau,iy)=0$. Writing $W(\tau,iy)=R(\tau)+iyI(\tau)$, real-coefficient expansion gives

$$
I(\tau)=2\{s(du-bw)+(12\tau^2-4s\tau+s^2)v\}.
$$

Three distinct times force this polynomial of degree at most two to vanish identically, so $v=0$ and $du=bw$. With $v=0$, the real part is $R=\alpha u+\beta w$, where

$$
\begin{aligned}
\alpha&=-72\tau^3-12(3s+c)\tau^2+6s^2\tau-s^2(s+c),\\
\beta&=-12\tau^2-2(6s+c)\tau+s(3s-c).
\end{aligned}
$$

Four distinct times also make this polynomial of degree at most three identically zero. Its cubic coefficient $-72u$ gives $u=0$, then its quadratic coefficient $-12w$ gives $w=0$. Thus four readings recover the whole normalized initial quartic; sufficiency does not require initial real-rootedness. For explicit reconstruction, split each equation $\partial_zP_f(\tau_j,iy)+h_jP_f(\tau_j,iy)=0$ into real affine equations in $b,c,d$. The true polynomial is a solution. Any candidate solution, even before its denominator is known to be nonzero, gives the same zeros of $W$ by cross multiplication with the true solution; the degree argument still forces equality. Hence the system has exactly one solution, whose validity follows as well.

For the failure with three readings, first take $y=1$:

$$
\begin{aligned}
f&=z^4-100z^2=z^2(z-10)(z+10),\\
g&=z^4+z^3-100z^2-(19/20)z=zq(z),\\
q(z)&=z^3+z^2-100z-19/20,\\
F_f(t,z)&=z^4-(100+12t)z^2+200t+12t^2,\\
F_g(t,z)&=F_f(t,z)+z^3+(-19/20-6t)z.
\end{aligned}
$$

Both heat families satisfy $F_t=-F_{zz}$, and their initial zero orders are two and one. The roots of $f$ are real; for $q$ the endpoint values are

$$
\begin{aligned}
(q(-11),q(-10))&=(-2219/20,1981/20),\\
(q(-1),q(0))&=(1981/20,-19/20),\\
(q(9),q(10))&=(-1819/20,1981/20).
\end{aligned}
$$

The intermediate value theorem gives a root in each of the disjoint intervals $(-11,-10)$, $(-1,0)$ and $(9,10)$, exhausting the cubic degree. Thus $g$ too is real-rooted, with four distinct roots. At $z=i$,

$$
\begin{aligned}
P_f(\tau,i)&=A_0(\tau)=12\tau^2-212\tau+101,\\
P_g(\tau,i)&=A_0(\tau)+i(6\tau-39/20),\\
20W(\tau,i)&=K(\tau)=-1440\tau^3+23508\tau^2-3452\tau+23.
\end{aligned}
$$

$K$ has a distinct positive root in each of $(0,1/100)$, $(1/10,1/5)$ and $(16,17)$: the respective endpoint pairs are $(23,-114633/12500)$, $(-2214/25,1307/5)$ and $(64599,-339569)$. All three readings must also be valid. In the first two intervals, $A_0(\tau)>101-212/5=293/5>0$; in the third,

$$
A_0(17)-A_0(\tau)=(17-\tau)\{12(17+\tau)-212\}>0,
\qquad A_0(17)=-35.
$$

Hence all three $P_f$ values are nonzero; all three $P_g$ values have the same nonzero real parts. At the three positive roots of $K$, the full complex readings therefore agree exactly despite different initial multiplicities. The third time's large separation is a genuine feature of this permitted bank; no claim is made for a prescribed bounded time window or evenly spaced times.

Finally, for any $a>0$ put $f_a(z)=a^4f(z/a)$ and $g_a(z)=a^4g(z/a)$, with heat families $a^4F_f(t/a^2,z/a)$ and its counterpart for $g$. At the same fixed height $y=a$ and the three times $a^2\tau_j$,

$$
P_{f_a}(a^2\tau_j,ia)=a^4P_f(\tau_j,i),\qquad
h_{f_a}(a^2\tau_j,ia)=\frac{h_f(\tau_j,i)}a,
$$

and likewise for $g$. Scaling preserves the heat equation, initial real-rootedness, exact degree, multiplicity and nonzero denominators. Thus every positive height has one failing three-time bank; subsets exclude $n=0,1,2$, completing the exact threshold together with four-time sufficiency. This remains a guarantee over every valid bank: it neither says that every three-time bank fails nor provides a lower bound for designed, adaptive or noisy sampling.

**Two designed times and their exact resonance: a manual derivation.** The universal threshold quantifies over every valid bank. A fixed two-time bank can nevertheless recover many quartics. Fix $y=1$ and $\tau_1=1,\tau_2=2$, and compare arbitrary monic real quartics

$$
f=z^4+bz^3+cz^2+dz,\qquad g=f+uz^3+vz^2+wz,
$$

with valid full complex readings at both probes. Use the same $P_f$, $W$, $R$ and $I$ as above. Equality of the readings gives $I(1)=I(2)=0$, while

$$
I(2)-I(1)=64v.
$$

Thus $v=0$ and $du=bw$. The remaining real equations are

$$
\begin{pmatrix}-103-13c&-21-3c\\-709-49c&-69-5c\end{pmatrix}
\begin{pmatrix}u\\w\end{pmatrix}=0,\qquad
\Delta(c)=-2(41c^2+872c+3891).
$$

If $\Delta(c)\ne0$, both $u$ and $w$ vanish, so this two-time bank recovers the entire normalized quartic, without requiring initial real-rootedness. For example, the previously used real-rooted baseline $f=z^4-7z^2$ has $\Delta(-7)=408\ne0$ and

$$
P_f(1,i)=-6,\quad P_f(2,i)=4,\qquad
h_f(1,i)=i,\quad h_f(2,i)=-15i/2.
$$

Both denominators are nonzero. Any valid monic quartic with a zero at the origin and these two full readings must equal $f$, including its double initial zero.

The exceptional coefficients are real and negative:

$$
c_\pm=\frac{-436\pm\sqrt{30565}}{41},\qquad
r(c)=-\frac{103+13c}{21+3c}.
$$

For either $c=c_\pm$, the matrix has rank one, with kernel $w=r(c)u$. Its denominator is nonzero because $41(-7)^2+872(-7)+3891=-204\ne0$. The additional equation $du=bw$ therefore gives an exact alternative: if $d\ne b r(c)$, the same two readings still force $g=f$; if $d=b r(c)$, their complete monic-quartic fiber is

$$
g_u=z^4+(b+u)z^3+cz^2+r(c)(b+u)z,\qquad u\in\mathbb R.
$$

All members of this fiber have valid readings: their observed real parts at $\tau=1,2$ are respectively $1+c$ and $25+3c$, both nonzero. Indeed, the quadratic $Q(c)=41c^2+872c+3891$ satisfies $Q(-1)=3060$ and $Q(-25/3)=-4756/9$. The kernel equations make both $W$ values zero, proving that all these valid full readings agree. Conversely, the equations just derived exclude every other candidate.

The resonance can hide initial multiplicity even within the real-rooted class. Set $b=d=0$ and choose either exceptional $c$. Then $f=z^2(z^2+c)$ is real-rooted with initial order two, while for sufficiently small nonzero $u$,

$$
g_u=z\{z^3+uz^2+cz+r(c)u\}
$$

has initial order one and is also real-rooted. To check the latter claim, the cubic factor has discriminant

$$
-4c^3+\{c^2+18c r(c)-27r(c)^2\}u^2-4r(c)u^4>0
$$

for all sufficiently small $|u|$, since $c<0$. Thus it has three distinct real roots. Also $r(c)\ne0$, since $Q(-103/13)=-75060/169\ne0$, so zero is not one of these cubic roots. This supplies valid simple/double counterexamples at the very same two designed times. The nonresonance criterion and exact exceptional fibers complement the universal four-probe theorem; they provide neither a uniform two-probe guarantee nor a positive noise margin, actual $\Xi$ multiplicity result, or independent arithmetic RH proof.

**Two prescribed times are already optimal: a manual derivation.** The resonance at times one and two is not an obstruction for every two-time bank. Fix any $y>0$ and, before the polynomial is known, prescribe

$$
s=y^2,\qquad r=\sqrt{19},\qquad
a=\frac{s(r-2)}6,\qquad b=\frac{s(r+2)}6.
$$

Both times are positive and distinct. For real polynomials of exact degree four with a known initial zero at the origin, these two valid full complex readings recover the entire normalized polynomial, without requiring initial real-rootedness. Conversely, at every positive height and every single prescribed positive time, there exist initially real-rooted quartics with valid matching readings but initial zero orders two and one. Thus two is the minimum number of prescribed temporal readings for multiplicity identification, conditional on reading validity.

For reconstruction, normalize to monic polynomials and retain $f,g,P_f,W,R,I,\alpha,\beta$, temporarily denoting the cubic coefficient of $f$ by $B$ to distinguish it from time $b$. Matching full readings give $W(a)=W(b)=0$, while

$$
I(b)-I(a)=\frac{16}3(r-1)s^2v,
$$

so $v=0$. Put

$$
\begin{aligned}
A(\tau)&=s^2-(c+12\tau)s+2\tau c+12\tau^2,&D(\tau)&=2c+24\tau-4s,\\
E(\tau)&=(6\tau-s)u+w,&J(\tau)&=E(\tau)-2su.
\end{aligned}
$$

Now $P_g-P_f=iyE$, $\partial_zP_g-\partial_zP_f=J$ and $\operatorname{Im}\partial_zP_f=yD$, giving

$$
\begin{aligned}
R(\tau)&=-sD(\tau)E(\tau)-A(\tau)J(\tau)=\alpha(\tau)u+\beta(\tau)w,\\
\alpha(a)\beta(b)-\alpha(b)\beta(a)&=4(9+2r)sA(a)A(b),\\
A(a)&=\frac{s(r-5)}3(c+2rs),\\
A(b)&=\frac{s(r-1)}3\left(c+\frac23(r-2)s\right).
\end{aligned}
$$

These identities follow by expansion using $r^2=19$. If $A(a)A(b)\ne0$, the two real equations $R(a)=R(b)=0$ have nonzero determinant, giving $u=w=0$. A zero determinant does not itself imply ambiguity. Choose a sampled time with $A(\tau_0)=0$; the identities

$$
\begin{aligned}
A(\tau)-(\tau-s/2)D(\tau)&=-(12\tau^2-4s\tau+s^2),\\
12\tau^2-4s\tau+s^2&=12(\tau-s/6)^2+\frac23s^2>0
\end{aligned}
$$

give $D(\tau_0)\ne0$. Since $R(\tau_0)=-sD(\tau_0)E(\tau_0)=0$, we obtain $E(\tau_0)=0$. The candidate value difference is therefore zero there, and the derivative difference is $-2su$. The full complex equation becomes $0=W(\tau_0)=2suP_f(\tau_0,iy)$. True denominator validity forces $u=0$, then $E=0$ gives $w=0$. Together with $v=0$, this proves equality of the monic polynomials. Here $A=0$ means only that the real part vanishes; odd coefficients may still give a nonzero true denominator, so the full complex equation is essential.

Given true valid readings, split $\partial_zP_g(\tau,iy)+h_\tau P_g(\tau,iy)=0$ for $\tau=a,b$ into four real affine equations in the three monic coefficients. The true polynomial supplies a solution. Cross multiplication of any candidate solution with the true denominator gives the two Wronskian zeros above, without dividing by a candidate denominator. Thus the system has exactly one solution and also excludes candidate poles. This is exact algebraic reconstruction, with no numerical conditioning guarantee.

To show that one reading never suffices, fix arbitrary $y,\tau>0$. The displayed $A,\alpha,\beta$ are nonzero affine polynomials in $c$: the latter two have $c$ coefficients $-(12\tau^2+s^2)$ and $-(2\tau+s)$, respectively. The coefficient in $A$ is $2\tau-s$; if it vanishes, the constant term is $-2s^2\ne0$. Hence at most three values of $c$ are excluded by $A\alpha\beta=0$, leaving at least one of $-s,-2s,-3s,-4s$ available. Choose such a negative value and put

$$
q=-\frac{\alpha}{\beta}\ne0,\qquad
f=z^2(z^2+c),\qquad g_u=z\{z^3+uz^2+cz+qu\},\qquad u\ne0.
$$

Both denominators have the same nonzero real part $A$, while $I=0$ and $R=u\alpha+qu\beta=0$, so their full readings are valid and equal. The polynomial $f$ is real-rooted with a double zero; $g_u$ has a simple zero at the origin. Its cubic factor has discriminant

$$
\operatorname{Disc}(u)=-4c^3+(c^2+18cq-27q^2)u^2-4qu^4.
$$

This is strictly positive at $u=0$, so continuity gives three distinct real roots for all sufficiently small nonzero $u$. The constant term $qu\ne0$ excludes a zero cubic root. Thus $g_u$ has four distinct real roots. The same counterexample also excludes zero readings, completing optimality.

The two-reading validity condition cannot be dropped: the initially real-rooted $f=z^4-2rsz^2$ has a zero denominator at $\tau=a$. At $y=1$, the perturbation $f_0,f_\epsilon$ below also applies to this optimal bank: its common observed real parts $A(a),A(b)$ are nonzero because $c=-7$ equals neither $-2\sqrt{19}$ nor $-\frac23(\sqrt{19}-2)$; the imaginary difference is $\epsilon(6\tau-8)$. As $\epsilon\to0$, both reading differences tend to zero while the initial zero orders remain two and one. For any positive noise radius, sufficiently small $\epsilon$ places each pair's midpoint inside both error disks, so exact reconstruction still gives no uniform positive noise tolerance. This optimal count makes no claim about adaptive sampling or probes whose heights change with time.

**Three prescribed equally spaced times eliminate resonance: a pole-inclusive manual derivation.** Recording poles as exact readings gives a three-time scheme without excluding sample zeros. Fix arbitrary $y>0$ and $\delta>0$, and use the same probe at $\tau=\delta,2\delta,3\delta$. For real polynomials of exact degree four with a known initial zero at the origin, define the homogeneous reading $Q_f(\tau)=[-\partial_zP_f(\tau,iy):P_f(\tau,iy)]$: nonzero complex pairs are identified up to a common nonzero factor; a nonzero denominator gives $h=-P'_f/P_f$, while a zero denominator is recorded as $\infty=[1:0]$.

This reading is defined at every real time. After normalization, retain the preceding $A,D,s$. If $P_f=P'_f=0$, then $A=D=0$, contradicting the proved identity $A-(\tau-s/2)D=-\{12(\tau-s/6)^2+2s^2/3\}<0$. Thus equality of two homogeneous readings is exactly $W=0$, including at poles. The elimination below then proves that the three prescribed readings uniquely recover the monic polynomial, without initial real-rootedness.

The known-zero condition cannot simply be dropped: $f=(z^2-s)(z^2-9s)$ initially has four distinct real roots, but $P_f(s,z)=(z^2+s)^2$ has both value and derivative zero at $iy$. Here $f(0)=9s^2\ne0$, outside the stated class.

Divide by their nonzero leading coefficients, retain the preceding $f,g,P_f,W,R,I$, and put $s=y^2>0$. The three imaginary parts vanish, while

$$
I(3\delta)-2I(2\delta)+I(\delta)=48\delta^2v,
$$

so $v=0$. Thus $R=\alpha u+\beta w$, with the coefficient polynomials expanded above. Set

$$
\begin{aligned}
E_2&=w+(c+3s+36\delta)u,\\
E_1&=(c+6s)w-(3s^2+396\delta^2)u.
\end{aligned}
$$

Direct subtraction gives

$$
\begin{aligned}
R(3\delta)-2R(2\delta)+R(\delta)&=-24\delta^2E_2,\\
R(2\delta)-R(\delta)&=-36\delta^2E_2-2\delta E_1.
\end{aligned}
$$

Both left sides vanish, giving $E_2=E_1=0$ successively. The decisive elimination identity is

$$
\begin{aligned}
(c+6s)E_2-E_1&=M(c,s,\delta)u,\\
M(c,s,\delta)&=c^2+(9s+36\delta)c+21s^2+216s\delta+396\delta^2\\
&=\left(c+\frac{9s+36\delta}{2}\right)^2
+\frac{3s^2+216s\delta+288\delta^2}{4}>0.
\end{aligned}
$$

Strict positivity uses $s,\delta>0$, so $u=0$, and then $E_2=0$ gives $w=0$. Together with $v=0$, this proves equality of the monic polynomials; no unknown coefficient was divided out. At $y=\delta=1$, the positive multiplier is $(c+45/2)^2+507/4$, so time three excludes both resonance fibers of times one and two.

This also gives exact reconstruction including poles. Given true records $[N_j:D_j]$, put $N_g=-\partial_zP_g$ and $D_g=P_g$, and split

$$
N_g(j\delta,iy)D_j-D_g(j\delta,iy)N_j=0,\qquad j=1,2,3,
$$

into six real affine equations in the three monic coefficients. The true polynomial supplies a solution. Any candidate solution gives the same three Wronskian zeros, so the same elimination forces equality with the true solution, even when some $D_j=0$. Finite readings use $[N_j:D_j]=[h_j:1]$, recovering the original affine system. Three is an unconditional upper bound for homogeneous readings; this proves neither the minimum over all prescribed projective time banks nor numerical conditioning.

**The complete pole fiber of the optimal finite-reading pair: a manual derivation.** The conditionally optimal $a,b$ above do not remain injective after adding poles. Retain $r=\sqrt{19}$ and $s=y^2$. The complete monic fiber of the records $(\infty,i/(2y))$ is

$$
g_u(z)=z^4+uz^3-2rsz^2+(3-r)suz,\qquad u\in\mathbb R.
$$

Indeed, $A(a)=s(r-5)(c+2rs)/3$ and $\operatorname{Im}P_f(a,iy)/y=d+(r-3)sB$. Since $4<r<5$, the first record being a pole forces $c=-2rs$ and $d=(3-r)sB$. Putting $u=B$, direct expansion gives

$$
\begin{aligned}
P_{g_u}(a,iy)&=0,&P'_{g_u}(a,iy)&=-2su-12iys,\\
P_{g_u}(b,iy)&=-8s^2+4iysu,&P'_{g_u}(b,iy)&=2su+4iys.
\end{aligned}
$$

The first derivative is nonzero, the second value has nonzero real part, and $P'_{g_u}(b,iy)+(i/(2y))P_{g_u}(b,iy)=0$. Thus every $u$ gives the stated record pair; conversely, the pole equations have already excluded every other candidate.

The whole fiber is initially real-rooted. Write $q=(3-r)s<0$, $c=-2rs$ and $L=\sqrt{-q}>0$. Then $g_u=zC_u$, $C_u=z^3+uz^2+cz+qu$, and

$$
C_u(-L)=-L(c-q)>0,\qquad C_u(L)=L(c-q)<0,\qquad c-q=-(r+3)s<0.
$$

Together with the cubic's signs at the two infinities, the intermediate value theorem gives one root in each of $(-\infty,-L)$, $(-L,L)$ and $(L,\infty)$, all distinct. For $u\ne0$, $C_u(0)=qu\ne0$, yielding four distinct real roots; at $u=0$, the polynomial is $z^2(z^2-2rs)$, with a double zero at the origin. This ambiguity refutes projective recovery only for this particular two-time bank and lies wholly outside its finite-reading theorem's domain. An exact pole label also carries more information than an unclassified acquisition failure; it supplies neither a pole-identifying instrument nor guaranteed finite readings.

Valid readings still have to be acquired. For example, at $y=\delta=1$, the initially real-rooted $f=z^4-z^2$ has $P_f(1,i)=0$, so the prescribed bank is not free of poles throughout the class. Exact reconstruction also supplies no uniform positive noise margin. At the same bank, put

$$
f_0=z^2(z^2-7),\qquad f_\epsilon=z(z+\epsilon)(z^2-7),\qquad 0<\epsilon<1.
$$

Both are initially real-rooted, with zero orders two and one at the origin. At the three times, the former has observed values $A_j=(-6,4,38)_j$; the latter has the same nonzero real parts and imaginary parts $\epsilon(6j-8)$. Their Wronskian values are respectively $(-12,-128,-844)\epsilon$, so

$$
|h_\epsilon(j,i)-h_0(j,i)|
=\frac{|W(j,i)|}{|P_{f_\epsilon}(j,i)P_{f_0}(j,i)|}
\le\frac{|W(j,i)|}{A_j^2}\le8\epsilon,\qquad j=1,2,3.
$$

For any noise radius $\eta>0$, choose $0<\epsilon<\min(1,\eta/4)$. The midpoint of each pair of readings lies inside both error disks of radius $\eta$. Thus three exact readings reconstruct the coefficients but cannot distinguish simple from double zeros under uniform positive noise. This successful equally spaced three-time bank and the optimal two-time bank above are both consistent with the four-time threshold quantified over every valid bank; they neither prove success for all shorter banks nor determine the minimum for adaptive sampling.

Inertia counts, the Riccati limit and known-degree reconstruction use different information. The Riccati reading uses a known base point, the heat equation, actual values and their variation, and a moving-time limit, respecting the [finite-jet and noisy fixed-height boundaries](appendix-m-finite-jets-and-simplicity.md). General fixed-time interpolation preserves no global real-zero condition; the Hermite counterexample above additionally retains real-rooted initial slices, while preserving no arithmetic identities, common growth or coefficient bound, or prescribed germ error constants. Exact-cubic identification also uses the exact degree and still supplies no uniform noisy guarantee; for exact quartics, varying heights at one fixed time or varying times at one fixed height both have universal threshold four, while two suitably prescribed times conditionally recover the normalized polynomial and three equally spaced times unconditionally recover the same polynomial class when poles are recorded exactly. These use different information from the three-sample moving-time limit for each germ. These arguments neither acquire nor exclude actual multiple $\Xi$ zeros, supply the inputs of an independent arithmetic RH proof, nor resolve general Hecke, Dedekind or Artin GRH.
