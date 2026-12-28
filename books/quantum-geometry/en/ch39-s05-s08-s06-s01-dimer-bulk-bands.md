# O.2.6.1 Bulk bands and end states at dimer filling {#sec-ch39-p2e-dimer-bulk-edges}

The bulk gap at dimer filling stays open for every $0<\rho<1$ in the Tribonacci chain. Cutting the chain can create localized states. On a half-line or a finite chain of at least 28 sites, the number of positive eigenvalues in the weak-coupling window below equals the number of ends whose first two bonds read inward are both $A$. Even when the chemical potential must be chosen separately for different finite chains, the interval entropy at fixed particle number obeys a uniform area law.

**Manual derivation.** Write $a=\rho^2$, $d=\rho-a$, and $\eta=\rho/2$. In the two-sided Tribonacci hull, $H_x$ has zero diagonal and hopping $(t_A,t_B,t_C)=(a,\rho,1)$ along the bond word $x$. A physical ray or finite chain retains a contiguous set of sites with just its internal bonds. The reference coupling range is $0<\rho<1/(2\sqrt2)$. [Appendix O.2.6 gives the finite-chain filling and entropy estimates.](ch39-s05-s08-s06-open-chain-spectrum.md#sec-ch39-s05-s08-s06-open-chain-spectrum)

**Sites between dimers.** The substitution is $\sigma(A)=AB$, $\sigma(B)=AC$, $\sigma(C)=A$. Every image starts with $A$, and any $B$ or $C$ is its last letter. The $B,C$ bonds are therefore a matching. An $AAA$ would require consecutive one-letter images of $C$, which are absent. The three third iterates are $ABACABA$, $ABACAB$, and $ABAC$. An $AA$ starts at the last bond of each $ABACABA$ tile and straddles the next tile. The bond immediately before and the bond immediately after it are both $B$. The gaps between consecutive parent $A$ letters are empty, $C$, or $B$. Hence consecutive $AA$ starts are separated by $7,11,13$ bonds, with strong-bond lists $BCB,BCBCB,BCBBCB$, respectively. In the bulk, the sites uncovered by the matching are exactly the sites between the two bonds of an $AA$. Call these sites singletons. All these descriptions pass from the substitution word to the hull by finite factors.

Two shortest connectors in succession would require $AAA$ in the parent word. A shortest connector next to the middle-length type would require $AAC$ or $CAA$. Reading those factors in first-level images forces $CB$ or $BC$ in their preimage. Thus each shortest connector has longest connectors on both sides. Every hull phase contains the shortest connector, since $AABACABAA$ occurs in $\sigma^7(A)$ and the primitive substitution is uniformly recurrent.

**The central bulk edge.** In the order of singleton sites followed by dimer sites, let $H_S$ and $D$ be the diagonal compressions of $H$, and let $K$ couple singletons to dimer sites. In the bulk $H_S=0$. The dimer compression is a direct sum of even paths. Its internal weak bonds form a matching, so $\operatorname{spec}D$ avoids $(-d,d)$ by perturbing the isolated dimers by norm at most $a$. For $|E|<d$ the Schur criterion tests $E-H$ on the singleton sites through
$$
 F(E)=K^*(E-D)^{-1}K,\qquad S(E)=EI-H_S-F(E),\qquad
 S'(E)=I+K^*(E-D)^{-2}K\ge I .
$$

For a complete block of $m$ dimers with strengths $d_j$, the endpoint cofactor of $E-D$ gives the magnitude $t(E)$ of its off-diagonal contribution to $F(E)$.
$$
 t(E)=\frac{a^{m+1}}{\prod_{j=1}^m d_j}
       \prod_{j=1}^m(1-E^2/s_j^2)^{-1},
$$
where $s_j\ge d$ are the positive block energies. Indeed, the endpoint cofactor is the product of all internal hoppings, and the determinant is $\prod_j(E^2-s_j^2)$ with $\prod_j s_j=\prod_j d_j$ by the triangular odd-even block. At zero the three link magnitudes are $\rho^6,\rho^9,\rho^{10}$ in increasing connector length. The diagonal of $F(0)$ vanishes by alternating site signs. In the bulk $\|F(0)\|\le 2\rho^6<a/2$. Since $S(E)\ge EI-F(0)$ for $0\le E<d$, the bulk gap at $\eta$ contains $[a/2,d)$.

Let $b$ be the highest energy of the central cluster. For small $\rho$, the same bound excludes positive central energies above $2\rho^6$. On $0\le E\le2\rho^6$ write $S(E)=EM(E)-T(E)$, with $T(E)$ the off-diagonal part of $F(E)$. The diagonal contribution of a block to $M(E)-I$ at an exterior endpoint $e$ is $a^2\langle e,(D^2-E^2)^{-1}e\rangle$. At zero, triangular back substitution gives $a^2/d_1^2$ multiplied by
$$
 1+\sum_{j=2}^m\prod_{i=2}^j(a/d_i)^2 ,
$$
with the dimers counted from that endpoint. Both ends of each complete block have $d_1=\rho$, so the contribution is $\rho^2+O(\rho^4)$. Replacing zero by $E$ changes it by $O(a^2 E^2/d^4)$. Thus $M(E)=(1+2\rho^2)I+O(\rho^4)$ uniformly. The cofactor formula gives $t(E)=t(0)(1+O(\rho^{10}))$. Rows at shortest-link endpoints sum in absolute value to at most $\rho^6+O(\rho^{10})$, because their other link is the longest type. Other rows sum to $O(\rho^9)$.

It follows that $S(E)$ is positive for $E>\rho^6/(1+2\rho^2)+C\rho^{10}$ up to $2\rho^6$, for a sufficiently large uniform $C$. At $E_*=\rho^6/(1+2\rho^2)$, a unit vector supported with equal magnitudes on one shortest link, with signs chosen for its positive eigenvalue, has $\|S(E_*)v\|=O(\rho^{10})$. Lifting it to $(v,(E_*-D)^{-1}Kv)$ gives a vector of norm at least one whose only residual is on the singleton sites. The self-adjoint spectral distance bound proves that the two central bulk edges are $\pm b(\rho)$, where
$$
 b(\rho)=\rho^6-2\rho^8+O(\rho^{10}).
$$
Alternating site signs give the negative edge.

Uniform recurrence copies finitely supported approximate eigenvectors between all phases and arbitrarily far into either ray. Conversely, a singular Weyl sequence of a ray, extended by zero, has vanishing cut residual because its cut coordinate tends to zero. Thus all whole-line phases have the same spectrum, and this is the essential spectrum of either ray.

**The dimer edge.** For $0<\rho\le1/8$, let $\lambda_{\rm dim}$ be the bottom of the positive band near $\rho$, separated by the $A$-bond norm bound $\sqrt2\,a$ from the bands near $0$ and $1$. The spacing pattern above shows that $CAC$ is absent. Deleting the $C$-dimer sites leaves finite components, since $C$ occurs with bounded gaps. Compressing each component to its $B$-dimer sites yields isolated $B$ dimers and four-site $BAB$ paths. The latter occur in the complete context $CABABAC$, since the only consecutive $B$'s in a strong-bond list sit in the middle of $BCBBCB$. The smaller positive energy of the four-site path is
$$
 e_{\rm pair}=\frac{\sqrt{4\rho^2+a^2}-a}{2}
              =\rho-\frac{\rho^2}{2}+\frac{\rho^3}{8}+O(\rho^5).
$$
If a remaining component has $k_B$ bonds of type $B$, interlacing puts its largest $k_B$ eigenvalues at or above $e_{\rm pair}$. All its other eigenvalues are at most $\sqrt2\,a$, by perturbing the isolated $B$ dimers.

The $C$-site compression consists of isolated strength-one dimers. For $E\in[\rho/2,3\rho/2]$, eliminating them introduces a correction of norm at most $2a^2/(1-3\rho/2)\le3a^2$. This excludes energies in the $B$ band below $e_{\rm pair}-3a^2$. The occurrence of $CABABAC$ in $\sigma^5(A)$ supplies, in every phase, a four-site eigenvector at $e_{\rm pair}$ after deletion. Lifting it through the $C$-site equation gives residual at most $3a^2$ and norm at least one. The interval $[e_{\rm pair}-3a^2,e_{\rm pair}+3a^2]$ lies in $[\rho/2,3\rho/2]$, where all spectral points belong to the $B$ band. Therefore $|\lambda_{\rm dim}-e_{\rm pair}|\le3a^2$, and the width of the positive bulk gap is
$$
 \lambda_{\rm dim}-b=\rho-\frac{\rho^2}{2}+\frac{\rho^3}{8}+O(\rho^4)
 \qquad(\rho\downarrow0).
$$
The remainder is uniform. Alternating signs give the gap of the same width on the negative side.

**Exact count in the end-state window.** In the full reference range, set $J=(a/2,d)$. An $AA$ end has two $A$ bonds first when read inward. Its first site has lost its exterior $B$ partner, and the first inward bond joins it to the $AA$ singleton. Thus $H_S$ has one isolated edge of strength $a$ per $AA$ end and vanishes on all other components. A cut can also shorten the dimer block in $F(0)$ at that end. If such a block with $m\ge1$ dimers joins two singletons, its off-diagonal contribution to $F(0)$ has magnitude $a^{m+1}/\prod_jd_j\le\rho^{m+2}\le\rho^3$.

A chain of $N\ge28$ sites has at least 27 bonds. Its first 27 bonds contain two disjoint intervals of 13 candidate starts for a complete $AA$. Since the maximum spacing is 13, each interval contains a marker. The two shortened regions are thus separated by a full connector, so no singleton sees two shortened links. This also holds on a ray, which has only one cut. The row bound is consequently $\|F(0)\|\le\rho^3+\rho^6<a/2$.

Let $U$ be the span of the positive unit eigenvectors on the isolated $a$ edges. On $U^\perp$, $H_S\le0$, so the compression of $S(E)$ is strictly positive for $a/2\le E<d$. On $U$, the compression of $F(0)$ has norm at most $\rho^6$, since its diagonal vanishes and any link between two such edges passes through a full block. Also $\|K|_U\|\le a/\sqrt2$, since each positive unit vector couples through just its inner endpoint and these endpoints couple to distinct dimer sites. Writing $P_U$ for the orthogonal projection onto $U$, the resolvent identity at $E=a/2$ gives
$$
 \big\|P_U(F(E)-F(0))P_U\big\|
 \le\frac{a^2}{2d(d-E)}E\le\frac{9}{35}E ,
$$
using $\rho<3/8$. Hence the compression of $S(a/2)$ to $U$ is bounded above by $[-a/2+\rho^6+(9/35)(a/2)]I<0$. At $\eta$, all of $S(\eta)$ is positive since $\eta>a+\rho^3+\rho^6$, as follows from $\rho<9/25$.

Eliminating $U^\perp$ gives a matrix on $U$ whose quadratic form minimizes that of $S(E)$ over the complementary coordinates. Since $S'(E)\ge I$, this matrix increases at least as fast as $EI$. It starts negative and is positive at $\eta$. Each of its $\dim U$ ordered eigenvalues crosses zero once. Positivity persists for $\eta\le E<d$. Thus the number in $J$, all below $\eta$, is exactly the number of $AA$ ends for either ray or any physical chain with $N\ge28$. Each eigenvalue is simple by the Jacobi recurrence from an end, and alternating signs give its negative partner.

For any such unit eigenvector $\psi$, zero extension to a compatible whole line gives a residual supported on the missing exterior neighbors. At fixed $\rho$, the compact interval $[a/2,\eta]$ has a positive distance $\delta_\rho$ from the common bulk spectrum. Conjugating $H_x$ by the exponential of $\gamma$ times the distance to those neighbors, truncated at any height, changes the operator by at most $2(e^\gamma-1)$. Choose $\gamma>0$ with this bound less than $\delta_\rho/2$. The conjugated inverse has norm at most $2/\delta_\rho$. Applying it to the residual and removing the truncation bounds $|\psi_j|$ by $C_\rho e^{-\gamma\,\operatorname{dist}(j,\partial)}$, where $\partial$ consists of the missing neighbors. The constants are uniform in start and length.

**Chemical potential and the long-chain comparison.** For a physical $N$-site chain with $k$ intact $B,C$ bonds, $\mu=-\eta$ and $+\eta$ select the sectors of $k$ and $N-k$ particles. Along the path from zero to the physical $A$ hoppings, the perturbation norm is at most $\sqrt2\,a$, so the distance from either chemical potential to the spectrum is at least $\eta-\sqrt2\,a>0$, uniformly even for short chains. No level crosses either chemical potential along this path, so the counts are those of the isolated dimers and singletons. The limiting densities are $1-\beta^{-1}$ and $\beta^{-1}$, with $\beta^3=\beta^2+\beta+1$ and $\beta>1$, by uniform letter frequencies. These limits also give the densities of the bulk Fermi projections. For a polynomial of $H_x$, its diagonal entries depend on a fixed neighborhood. The normalized finite-chain trace therefore differs from the bulk spatial average by a vanishing boundary error. Uniform approximation by polynomials extends this to a continuous function that equals the occupation step on the spectra, using the common gap at the chosen chemical potential.

In the hull, for $0<\rho\le1/8$, moving $|\mu|$ anywhere in $(b,\lambda_{\rm dim})$ selects the same bulk projections. The distance to the bulk spectrum there is $\min\{|\mu|-b,\lambda_{\rm dim}-|\mu|\}$, and at $|\mu|=\eta$ its small-$\rho$ expansion is $\rho/2-\rho^2/2+\rho^3/8+O(\rho^4)$.

The estimate for $\lambda_{\rm dim}$ also holds for the lowest positive dimer energy of every sufficiently long finite factor. For the lower bound, the surviving $B$-site blocks are the same isolated dimers and $BAB$ paths or their truncations, and the same $C$-site Schur estimate applies. For the upper bound, uniform recurrence ensures a complete $CABABAC$ in every sufficiently long factor. Physical chains beginning with $AA$ can be arbitrarily long and still have an end eigenvalue in $J$. At the two reference chemical potentials the uniform gap survives, and the finitely many end levels contribute zero to the limiting densities. The exact endpoints of the bulk gap at general coupling and the phase-resolved surface spectrum between the central bulk edge and $a/2$ remain open.

**Whole-line gaps at the two $B,C$ dimer fillings (computer-assisted manual proof).** Let $X$ be the two-sided hull of the Tribonacci fixed word for $\sigma(A)=AB$, $\sigma(B)=AC$, $\sigma(C)=A$. For $x\in X$ use zero onsite energy and normalize the strongest hopping to one.

$$
(H_x(\rho)u)_j=t_{x_{j-1}}u_{j-1}+t_{x_j}u_{j+1},
\qquad (t_A,t_B,t_C)=(\rho^2,\rho,1).
$$

Write $r=\beta^{-1}$ for the $A$ frequency, so $r^3+r^2+r=1$, and put $\theta=\pi(1-r)$, $c=\cos\theta$, $s=\sin\theta$, $E_0=2c$. For every $0<\rho<1$ there are whole-line gaps at integrated densities of states (IDS) $r$ and $1-r$. One may use $\mu=\pm E_0$ on $[7/20,1)$ and $\mu=\pm\rho/2$ on $(0,7/20)$. In each case the positive sign selects $r$. With a constant onsite energy $V_0$, add $V_0$ to all energies, including the chemical potentials.

**Transfer matrices and cone test.** At $E_0$, use the state $(u_j,t_{x_{j-1}}u_{j-1})^{\mathsf T}$. Its step, and its conjugate scaled by $t>0$, are

$$
M_t=\begin{pmatrix}2c/t&-1/t\\ t&0\end{pmatrix},\qquad
tF^{-1}M_tF=\begin{pmatrix}c&-s\\ (t^2-c^2)/s&c\end{pmatrix},
\quad F=\begin{pmatrix}1&0\\ c&s\end{pmatrix}.
$$

The physical matrix $M_t$ has determinant one. Initialize $(X_0,Y_0,Z_0)$ with the three scaled conjugates and the respective signs $(+,-,-)$. For a physical word $UV$, the matrix of $V$ multiplies that of $U$ on the left. Thus

$$
(X_{n+1},Y_{n+1},Z_{n+1})=(Y_nX_n,Z_nX_n,X_n).
$$

At each depth these matrices are the conjugated transfers of the three tiles, times the signed scalar $(-1)^{L-\#A}\prod_j t_{x_j}$ for a tile of length $L$. This follows at depth zero by definition and is preserved by concatenation.

For $\det(v,w)>0$, use the cone $\{\alpha v+\gamma w:\alpha,\gamma\ge0\}$. Test the two boundary images of each tile matrix using

$$
\det(v,Qv),\quad\det(v,Qw),\quad\det(Qv,w),\quad\det(Qw,w)>0
$$

These inequalities put both images strictly inside the cone. After dividing by the product of the hoppings and retaining the sign, each certified matrix in the basis $(v,w)$ thus has determinant one and positive entries.

**Exact interval certificate.** All decimal inputs below are rational. Set $S=10^{30}$. The integer pairs $C,J$ enclose $c,s$ in units of $S^{-1}$.

$$
\begin{aligned}
C&=[136822548778471459117318515793,\ 136822548778471459117318515794],\\
J&=[990595573453547589710891061437,\ 990595573453547589710891061438].
\end{aligned}
$$

To check them, take $r_-=0.54368901269207636157085597180174798652520329765098$ and $r_+=r_-+10^{-50}$. The cubic $r^3+r^2+r-1$ is increasing there and has opposite signs at the two endpoints. In Machin's formula $\pi=16\arctan(1/5)-4\arctan(1/239)$, bracket each arctangent by the first 32 terms and the same sum plus the next term. These are the lower and upper bounds, respectively. Call the resulting bounds $\pi_-,\pi_+$. Put $x_\pm=\pi_\pm(r_\pm-1/2)$, with $0<x_-<x_+<1/5$. For $c=\sin(\pi(r-1/2))$, use the first 16 sine terms at $x_-$ as a lower bound and the first 17 at $x_+$ as an upper bound. They lie strictly within $C/S$. For $s>0$, check $J_-^2+C_+^2<S^2<J_+^2+C_-^2$. The same endpoints give $0.13<C_-/J_+\le c/s\le C_+/J_-<0.14$.

For interval addition, add corresponding endpoints. For multiplication, take the minimum and maximum of the four endpoint products divided by $S$, rounding the lower endpoint down and the upper up. For division by a strictly positive interval, do the same with the four ratios $S a/b$, with numerator endpoint $a$ and denominator endpoint $b$. Integer scaling is exact, with endpoints reordered as needed. These rules enclose every operation by induction, including matrix products and determinants.

| Closed $\rho$ band | $v$ | $w$ | Accepted subintervals | Maximum depth |
|---|---|---|---:|---:|
| $[.35,.39]$ | $(4,1)$ | $(-5,1)$ | 200 | 3 |
| $[.39,.48]$ | $(5,2)$ | $(-5,1)$ | 85 | 4 |
| $[.48,.72]$ | $(5,3)$ | $(-5,1)$ | 38 | 4 |
| $[.72,.85]$ | $(4,3)$ | $(-5,1)$ | 16 | 5 |
| $[.85,.92]$ | $(5,4)$ | $(-3,1)$ | 19 | 6 |
| $[.92,1-10^{-14}]$ | $(1,2)$ | $(-1,1)$ | 816 | 41 |

~~~text
For each row, multiply both band endpoints by S and put that integer pair on a stack.
While the stack is nonempty:
    Pop the integer pair I = [l,h], representing the closed interval [l/S,h/S].
    Use t² = (I²)², I², [S,S] in the scaled conjugates.
    Initialize X,Y,Z with the respective signs +,-,-.
    For n = 0,...,41:
        If all 12 lower determinant endpoints are positive:
            Record n and accept [l,h].
            Exit this depth loop.
        If any matrix-entry endpoint has magnitude > 16*S:
            Exit this depth loop.
        Set X,Y,Z simultaneously to Y*X,Z*X,X.
    If [l,h] was not accepted:
        Set m = floor((l+h)/2).
        Assert l < m < h and h-l > floor(S/10^23).
        Push [m,h] and [l,m].
Compare the number of accepted intervals and their largest depth with the row.
~~~

Here $I^2$ is one interval multiplication. The two children of every failed interval cover that interval including its midpoint. The verified 1174 accepted intervals thus cover all six bands. For each parameter in a band, the accepted depth and strict cone work for all three tiles. From the experiment repository root, run `python3 experiments/quantum-geometry/replay/dimer-gap-certificate.py` to reproduce all six rows and the near-uniform estimates below.

**Analytic estimate up to $\rho=1$.** Let $\varepsilon=-\log\rho$ and $d=c/s$. A letter of weight $\omega=2,1,0$ for $A,B,C$, respectively, has $t=e^{-\varepsilon\omega}$. In the $F$ coordinates the unsigned, determinant-one step factors exactly as $R_\theta\exp(\varepsilon\omega K)$, where $R_\phi$ is counterclockwise rotation by $\phi$ and

$$
K=\begin{pmatrix}-1&0\\-2d&1\end{pmatrix}.
$$

In fact $R_{-\theta}F^{-1}M_tF$ has diagonal $(t,t^{-1})$, upper-right entry zero and lower-left entry $d(t-t^{-1})$, the entries of the stated exponential. For a tile $U$ of length $L$, moving its rotations to the left gives

$$
R_\theta^L
\prod_{j=L-1}^{0}\exp(\varepsilon\omega_j R_{-j\theta}KR_{j\theta}),
\qquad
H_U=L^{-1}\sum_{j=0}^{L-1}\omega_jR_{-j\theta}KR_{j\theta}.
$$

The rightmost factor has index $0$. Put $\xi=\varepsilon L$. Since $\|K\|\le 1+2d<1.28$, the product following the rotation has norm at most $e^{2.56\xi}$ and equals $I+\xi H_U$ with a remainder bounded by $(2.56\xi)^2 e^{2.56\xi}/2<3.31\xi^2$ for $\xi\le1/500$. This follows by summing the product of exponential series by total degree. The sum of the norms at each degree is bounded by the corresponding term of the scalar series.

Define $\Delta(U)=\#A(U)-r|U|$ and $A_j=\sigma^j(A)$, $B_j=\sigma^j(B)$, $C_j=\sigma^j(C)$. Both $|A_j|$ and $\#A(A_j)$ follow the Tribonacci recurrence with characteristic polynomial $\lambda^3-\lambda^2-\lambda-1$. Perron convergence removes the growing root $\beta$ from $\Delta(A_j)$. The other roots are $z=u+iv$ and $\bar z$, with $u=(1-\beta)/2$, $v=\sqrt{r-u^2}>0$ and $|z|=\sqrt r$. The initial discrepancies are $\Delta_0=1-r$ and $\Delta_1=1-2r$. Solving for the two coefficients gives the bound

$$
|\Delta(A_j)|\le |z|^j
\sqrt{\Delta_0^2+\bigl((u\Delta_0-\Delta_1)/v\bigr)^2}
<0.49q^j,\qquad q=0.74.
$$

The root bracket gives $|z|<q$, $-.4197<u<-.4196$, $v>.6062$, $0<\Delta_0<.45632$ and $|u\Delta_0-\Delta_1|<.105$. In checking the last two root-dependent bounds one can substitute $u_\pm=(1-1/r_\pm)/2$, $\Delta_{0,\pm}=1-r_{\mp}$ and $\Delta_{1,\pm}=1-2r_{\mp}$. In particular $.45632^2+(.105/.6062)^2<.49^2$. Since $C_n=A_{n-1}$ and $B_n=A_{n-1}A_{n-2}$ for $n\ge2$, all three tile discrepancies are bounded by $1.56q^n$, using $.49(q^{-1}+q^{-2})<1.56$.

For a tile $U$ set $p_U=e^{2i\theta|U|}$, $Z_U=\sum_j\omega_j e^{2ij\theta}$ and $D_U=Z_U/|U|$. Compute the three depth-26 pairs $(p,Z)$ from the common $p=(c+is)^2$ and $Z=2,1,0$ at depth zero. For $UV$, use $(p_Up_V,Z_U+p_UZ_V)$ and add the lengths. At each depth form the concatenations $(AB,AC,A)$ of the previous three tiles. Use the real interval rules above for the real and imaginary components of complex addition and multiplication. If $[a_-,a_+]$ and $[b_-,b_+]$ are the integer endpoints for $Z$ at depth 26, all three tiles pass the exact tests

$$
365S L<1000a_-\le1000a_+<367S L,\qquad
-175S L<1000b_-\le1000b_+<-172S L.
$$

In any deeper tile, each prefix preceding a depth-26 constituent is the depth-26 image of a proper prefix of its ancestor tile. Descend through the images $AB,AC,A$ to that prefix's end. At each depth the only full child that can precede the descent is an $A$ child. The expanded prefix is therefore a concatenation with at most one $A_j$ at each depth $j\ge26$. From $e^{2i\theta l}=e^{2\pi i\Delta}$ at prefix length $l$, its phase differs from one by at most $2\pi\cdot.49q^{26}/(1-q)$. Since every $|Z_U|/|U|\le2$, the normalized weighted sum differs from the length-weighted mean of its constituent $D_U$ by less than $4\pi_+\cdot.49q^{26}/(1-q)<.01$. Thus every tile of depth $\ge26$ satisfies

$$
.35<\Re D_U<.38,\qquad -.19<\Im D_U<-.16.
$$

Rotation of $K$ in the first-order sum gives

$$
H_U=\begin{pmatrix}a&b+k\\ b-k&-a\end{pmatrix},
\quad a=-\Re D_U-d\,\Im D_U,\quad b=\Im D_U-d\,\Re D_U,\quad
k=\frac dL\sum_j\omega_j\in[0,.28].
$$

For $v=(1,2)$, $w=(-1,1)$, the linear terms of the two determinants that vanish at the identity are $\det(v,H_Uv)=-4a-3b-5k$ and $\det(H_Uw,w)=-2a+2k$. Both exceed $.51$ using $a\le-.35+.14\cdot.19$ and $b\le-.16-.13\cdot.35$.

For $1-10^{-14}\le\rho<1$, choose the largest $n$ with $\varepsilon|A_n|\le1/500$. The length recursion starts with $(1,1,1)$ and maps $(a,b,c)$ to $(a+b,a+c,a)$. It gives $|A_{42}|=148323355432$. The bound $\varepsilon\le10^{-14}/(1-10^{-14})<1.001\cdot10^{-14}$ then gives $n\ge42$. The lengths are ordered $|C_n|\le |B_n|\le |A_n|$ and $|A_{n+1}|\le2|A_n|$, $|A_n|\le2|C_n|$. By maximality, $1/2000<\xi\le1/500$ for each of the three tiles.

The sign $(-1)^{L-\#A(U)}$ makes the signed rotation exactly $R_{\pi\Delta(U)}$, since $\theta L=\pi(L-\#A(U))+\pi\Delta(U)$. Its distance from $I$ is at most $\pi_+\cdot1.56q^{42}<.000016$. For the signed determinant-one tile transfer $Q$, the norm error relative to $I+\xi H_U$ is at most

$$
3.31\xi^2+.000016 e^{.00512}.
$$

In each determinant the error is at most five times this norm, since $\|v\|^2=5$, $\|w\|^2=2$. Using $e^{.00512}\le (1-.00512)^{-1}$, the rotation term after multiplication by five is less than $.000081$, whereas $(.51-5\cdot3.31/500)/2000>.000081$. Both first-order determinants are positive. The other two start at $3$ and change by at most $5\|Q-I\|<.03$. The last bound follows from $\|Q-I\|\le (1+.000016)e^{.00512}-1$. These strict tests give the same cone for all three tiles for each parameter in the analytic range.

**Green function and the whole-line resolvent.** Fix a certified parameter and depth. Each hull word admits a tiling by the three tiles. To see this, realize increasingly large centered windows of the word as factors of the fixed word at occurrences arbitrarily far from its origin. Restrict the fixed word's aligned depth-$n$ tiling to those windows and take a subsequence on which the tile boundaries and types converge on every finite window.

In the cone basis, the signed determinant-one tile matrices have positive entries. For such a matrix with entries $a,b,c,d$, its slope map is $z\mapsto(c+dz)/(a+bz)$ on $z>0$. Its derivative in log slope is $z/((a+bz)(c+dz))$, bounded by $(ad+bc)^{-1}<1$. The images lie in compact subintervals of positive slopes. Conjugating each inverse by $\operatorname{diag}(1,-1)$ gives another positive matrix, so inverses have the same contraction property on the opposite cone. Nested images of the forward cone from the past and of the opposite cone from the future give invariant lines in disjoint compact sets of slopes. The angular derivative of any determinant-one product $P$ at a unit vector $f$ is $1/\|Pf\|^2$. On the compact slope sets, log slope and angle have derivatives bounded above and away from zero relative to one another. Forward contraction therefore gives exponential expansion of the forward line, and inverse contraction gives exponential expansion backwards on the other line. Equivalently, these lines decay exponentially backwards and forwards, respectively. The signed and unsigned transfers act on the same lines with the same norms. Transfers between arbitrary sites factor into complete tiles and at most two partial tiles, or a single partial product. The finite set of partial-tile products and their inverses have bounded norms. Hence both exponential estimates and angular separation hold at arbitrary sites, uniformly over hull phases.

Take solutions $u^-,u^+$ along the lines decaying to the left and right, respectively. The Wronskian

$$
\mathcal W=t_{x_j}(u^-_j u^+_{j+1}-u^-_{j+1}u^+_j)
$$

is constant and nonzero. The kernel of $(H_x-E_0)^{-1}$ is

$$
G(i,j)=\frac{u^-_{\min(i,j)}u^+_{\max(i,j)}}{\mathcal W}.
$$

Indeed the recurrence gives zero away from $i=j$ and gives $\mathcal W/\mathcal W=1$ at $i=j$. At the source site, the product of the two transfer-state norms divided by $|\mathcal W|$ is uniformly bounded by angular separation. Decay of the appropriate solution away from that site gives $|G(i,j)|\le C_\rho e^{-\kappa_\rho|i-j|}$, with constants independent of the hull phase. Row and column sums give a bounded operator and the recurrence and symmetry give a two-sided inverse. This proves the common open gap about $E_0$. Alternating site signs $De_j=(-1)^je_j$ satisfy $DH_xD=-H_x$, giving the gap about $-E_0$.

**IDS at the uniform endpoint and in the gaps.** Every finite-support quasimode can be transplanted to every phase by recurrence of the finite bond factor, including the bonds one step outside the support. This gives a common spectrum for $X$. The IDS is the limit of the empirical eigenvalue measures of finite open restrictions, uniformly in phase and starting site. For a polynomial of fixed degree, normalized traces are averages of functions of finite bond windows except at a bounded number of end sites. Primitivity gives uniform frequencies of these windows. Uniform polynomial approximation on $[-2,2]$ gives convergence for continuous test functions. The limiting measure is the hull average of the single-site spectral measure and has no mass inside a common gap.

For finite restrictions the hopping perturbation satisfies $\|H(\rho)-H(\rho')\|\le4|\rho-\rho'|$ by row sums. At fixed $\rho$ with a common gap about $E_0$, choose $E_0\pm\eta$ strictly in that gap. For $4|\rho-\rho'|<\eta$, Weyl's bound sandwiches the finite count below $E_0$ at $\rho'$ between the counts below $E_0-\eta$ and $E_0+\eta$ at $\rho$. Passing to the IDS shows that its value at $E_0$ is locally constant on $[7/20,1)$, hence constant by connectedness. The same sandwich with reference parameter $1$ gives its limit as $\rho\uparrow1$, because the uniform chain has continuous IDS at $E_0$. The dispersion $2\cos k$ for uniform $k$ on $[0,2\pi]$ gives that limit as $1-\theta/\pi=r$. Chiral symmetry gives $1-r$ at $-E_0$. For $0<\rho<7/20$, the preceding matching estimate applies also on the whole line. The discarded $A$ bonds have norm at most $\sqrt2\,\rho^2<\rho/2$, so $\pm\rho/2$ are in the resolvent. The finite counts there are $N-k$ and $k$ for $k$ strong bonds, and the $A$ frequency gives the same two labels in the limit. At $\rho=1$ the spectrum is $[-2,2]$ and the uniform IDS is strictly increasing in its interior. The two densities are interior and their gaps close there. In fact the spectra converge in Hausdorff distance by the same norm bound, so bulk spectral points approach $E_0$ and $-E_0$ from both sides as $\rho\uparrow1$.

**Interval entropy and physical ends.** For fixed $\rho$ and a certified $\mu$, let $\delta>0$ be the distance to the spectrum common to all phases. Write $Q$ for the projection onto a finite interval and $P=\mathbf1_{(-\infty,\mu)}(H_x)$. At $\mu+iy$, for $y\ne0$, cut the interval's boundary bonds to obtain a block-diagonal operator. The resolvent identity factors the cross-interval block through the boundary coupling from the complement to the interval. That coupling has rank at most two and norm at most two, so the block has rank at most two and norm at most $\min(\delta^{-1},2/y^2)$. The vertical-line formula for $P-\tfrac12 I$, applied to this block, bounds $\|QP(1-Q)\|_1$ by the integral of twice this function divided by $2\pi$. For the Slater state with covariance $P$, the interval entropy is $\operatorname{Tr}h(QPQ|_{\operatorname{ran}Q})$. The inequality $h(x)\le2\sqrt{x(1-x)}$ and $QP(1-Q)PQ=QPQ-(QPQ)^2$ bound this entropy by $2\|QP(1-Q)\|_1$. This gives an area law uniform over phases and intervals. The boundary-state spectrum beyond the small-$\rho$ regime, the first closure of a gap common to all sufficiently long physical open chains, and the exact bulk gap edges at general $\rho$ remain open. A half-line eigenvalue in a bulk gap requires its decaying solution to satisfy the Dirichlet condition at the physical end.

**Interval entropy at fixed particle number.** Fix $0<\rho<1$. In an actual $N$-site factor let $k$ count its $B,C$ bonds. Filling its $k$ lowest levels gives an entropy bounded by a constant depending only on $\rho$, uniformly over the chain length, the starting site and the contiguous interval $I$. The same bound holds for $N-k$ particles. In particular it also applies when different finite chains require different chemical potentials.

For $\rho<7/20$ the finite-chain gap in [Appendix O.2.6](ch39-s05-s08-s06-open-chain-spectrum.md) gives the area law. For $7/20\le\rho<1$, start at $u=7/20$ with chemical potential $-u/2$, which selects exactly $k$ occupied levels in every factor since $\sqrt2\,u^2<u/2$ also at $u=7/20$. Move the chemical potential to $-E_0$ at this fixed $u$, then increase the hopping parameter to $\rho$ at fixed chemical potential. The first segment lies in one bulk gap. Indeed the integrated density of states at its endpoints is the same, and the density-of-states measure has the common bulk spectrum as support. To see the support statement, choose a nonnegative continuous test function in an open energy interval, positive at a spectral point. Its operator has a positive site diagonal somewhere. This persists on an open set of hull phases by uniform polynomial approximation, and every nonempty open set has positive substitution measure. The cone argument keeps the second segment in the gap. By norm continuity of the operators, the chemical potential has a positive minimum distance $\delta$ to the bulk spectrum along the compact path.

Every finite factor has at most two eigenvalues in $[\mu-\delta/2,\mu+\delta/2]$ at each point of this path. Otherwise their spectral subspace contains a nonzero vector vanishing at both end sites. Extending that vector by zero into a compatible hull word gives $\|(H-\mu)v\|\le(\delta/2)\|v\|$, contradicting the bulk distance. Divide the path into $m$ pieces so that $4|\Delta u|+|\Delta\mu|<\delta/2$ on each piece. The finite hopping matrices change in norm by at most $4|\Delta u|$. Weyl's inequality therefore bounds the change in the number of levels below the chemical potential by two per piece. This controls the occupation error for every factor individually.

At the final parameter choose $\mu_F$ at the midpoint of the largest subinterval of $[\mu-\delta/2,\mu+\delta/2]$ between its endpoints and the enclosed eigenvalues. Its distance to the finite spectrum is at least $\gamma=\delta/6$. For $R=\mathbf1_{(-\infty,\mu_F)}(H_F)$ and the interval projection $Q$, at most two hopping bonds cross $Q$, so $\|[Q,H_F]\|_1\le4$. Integrating the resolvent commutator on the vertical line through $\mu_F$ gives
$$
\|QR(1-Q)\|_1\le\frac1{2\pi}\int_{\mathbb R}\frac{4\,dt}{\gamma^2+t^2}=\frac2\gamma .
$$
The finite Jacobi matrix has simple eigenvalues since its positive hoppings determine an eigenvector from its first entry. The $k$-particle projection $P_k$ is nested with $R$ and their ranks differ by at most $2m+2$. Thus $\|P_k-R\|_1\le2m+2$. Applying the Slater bound $S(I)\le2\|QP_k(1-Q)\|_1$ from Appendix O.2.6 yields $S(I)\le24/\delta+4m+4$. Alternating the site signs takes $P_k$ to the complement of $P_{N-k}$ and gives equal entropies for the two fillings.

**Fillings in any bulk gap (manual derivation).** The argument above applies to every bulk gap and needs no deformation path. Fix $0<\rho<1$. Let the chemical potential $\mu$ lie outside the spectrum common to all phases, at distance $\delta$ from it. Every actual finite open chain, of either parity and with any starting site, has at most two eigenvalues in the open window $(\mu-\delta,\mu+\delta)$, for the same reason as before. Some nonzero combination of three eigenvectors vanishes at both end sites, and its extension by zero satisfies $\|(H-\mu)v\|<\delta\|v\|$. Split the window at the enclosed eigenvalues and choose $\mu_F$ at the midpoint of the longest piece. Its distance to the finite spectrum is $\gamma\ge\delta/3$, and the numbers of levels below $\mu_F$ and below $\mu$ differ by at most two. When all levels below $\mu_F$ are filled, the commutator integral above gives $S(I)\le2\|QR(1-Q)\|_1\le4/\gamma\le12/\delta$. Each particle added or removed changes the interval correlation matrix by a rank-one positive semidefinite term. The new eigenvalues interlace the old ones, so the intervals between them have disjoint interiors; $h$ rises by $\log2$ on $[0,\tfrac12]$ and falls by $\log2$ on $[\tfrac12,1]$, so $\sum_jh(\lambda_j)$ changes by at most $\log2$. Write $n_F(\mu)$ for the number of levels of the chain below $\mu$. For every particle number $n$ and every contiguous site interval $I$, the $n$-particle ground state satisfies
$$
S(I)\le\frac{12}{\delta}+\log2\,\bigl(\lvert n-n_F(\mu)\rvert+2\bigr).
$$
The bound is uniform in the chain length, the starting site and the interval. It depends only on the gap distance and on the particle-number offset. When $\mu$ lies between two points of the spectrum, replacing the commutator integral by the dyadic scale iteration below replaces the first term by $24\lceil\log_2(12/\delta)\rceil$, which is smaller when $\delta<1/16$ and grows only like $\log(1/\delta)$ as $\delta\to0$. The same estimate handles the strong $C$-bond filling of [Appendix O.2.6](ch39-s05-s08-s06-open-chain-spectrum.md), with an explicit constant. For $0<\rho<(\sqrt5-1)/2$, the potential $\mu=-(1+b)/2$ has distance at least $(1-b)/2$ to the single-particle spectrum of every finite chain, with exactly $k$ levels below it. Taking $\mu_F=\mu$ gives $S(I)\le4/\gamma\le8/(1-\rho-\rho^2)$ without the area law. Fillings whose chemical potential lies in the bulk spectrum are outside this argument; the gap labels below show that the Fermi energy of every rational density $0<\nu<1$ lies in the bulk spectrum and is not an endpoint of a gap, so for such a density the bound above gives no constant that is uniform in the chain length.

**Two further bulk gaps between pair blocks (`manual derivation` / `NUM`).** The entropy bound above holds in every bulk gap that is proved open, so each new gap gives one more family of fillings with a uniform entropy bound. Two $B$ dimers joined by one $A$ bond, an occurrence of $BAB$ in the bond word, split off two more gaps near $-\rho$. Write $\#C$ and $\#B$ for the numbers of $C$ and $B$ bonds of a chain and $\#BAB$ for the number of occurrences of $BAB$ in its bond word, so that $k=\#B+\#C$. First eliminate the $C$ dimers by the law of inertia: the number of levels below $E\in(-1,1)$ is $\#C$ plus the negative inertia of the remaining segments after a correction; these segments carry only 19 bond words without $C$, and the correction operator lies between $-\rho^4/(1-E)$ and $\rho^4/(1+E)$. Hence for $0<\rho\le1/4$ no actual finite open chain has an eigenvalue in $[-\rho-\rho^2/2+\rho^4,\,-\rho-8\rho^3/5]$, and exactly $n_1=\#C+\#BAB$ levels lie below it; for $0<\rho\le3/10$ no chain has an eigenvalue in $[-\rho+3\rho^4/2,\,-\rho+\rho^2/2-11\rho^3/10]$, and exactly $n_2=k-\#BAB$ levels lie below it (`manual derivation`; the step that no segment word has either threshold as an eigenvalue anywhere in the range of $\rho$ is checked by an exact real-root count, `NUM`). The two intervals have widths at least $3\rho^2/80$ and $7\rho^2/200$. For larger $\rho$, rational interval certificates with outward rounding along the pivot recursion $d_{j+1}=-E-t_j^2/d_j$ give, for each $\rho$, an eigenvalue-free interval with still exactly $n_1$ or $n_2$ levels below it: for all chains the first gap persists up to $\rho\le403/1000$ and the second up to $\rho\le401/1000$; for chains with at least $10$ bonds the second persists up to $\rho\le1/2$; for chains with at least $40$ bonds the first persists up to $\rho\le\rho_1=6068251/12800000\approx0.47408$ (`NUM`). Every point of the bulk spectrum has a finitely supported approximate eigenvector, which is also an approximate eigenvector of every longer actual finite chain whose ends lie outside its support, so the interior of an eigenvalue-free interval common to the open chains contains no bulk spectrum. The first gap is therefore a bulk gap for $0<\rho\le\rho_1$ and the second for $0<\rho\le1/2$, each with its chiral mirror image, and the IDS in them is $\beta^{-3}+\beta^{-5}\approx0.2082$ and $\beta^{-2}+\beta^{-3}-\beta^{-5}\approx0.4088$, respectively. With the chemical potential at the midpoint of the interval, the commutator estimate above gives $S(I)\le640/(3\rho^2)$ at $n=n_1$ for $0<\rho\le1/4$ and $S(I)\le1600/(7\rho^2)$ at $n=n_2$ for $0<\rho\le3/10$; in general an eigenvalue-free interval of width $w$ with exactly $n_i$ levels below it gives $8/w$ at $n=n_i$, and by chiral symmetry the same bounds hold at $N-n_1$ and $N-n_2$. At particle number $n$ add at most $\log2\,\lvert n-n_i\rvert$. Both bulk gaps are open for every $0<\rho<1$. For $0.47\le\rho<1$ the transfer matrices of the substitution tiles have a common strict cone along explicit energy curves in the gaps, which gives spectrum-free intervals of width at least $(1-\rho)/50$ and $(1-\rho)/25$, respectively, with the same IDS as above; at $\rho=1/2$ the width of the first bulk gap lies between $0.0225115$ and $0.022513$ (`manual derivation` / `NUM`). On the whole range $0<\rho\le1/2$ the first bulk gap is wider than $2\rho^2/25$ (`manual derivation` / `NUM`). This concerns the bulk spectrum only: for $\rho$ close to $1/2$ a finite open chain can have end states in the first gap (`NUM`), and the ranges given above for finite open chains do not change. The derivations, certificates and replay are in the [archived note](https://github.com/the-omega-institute/trureturing-experiments/blob/3aa281deeaa105517b9af0242d3f99e3a6fbef7c/experiments/quantum-geometry/tribonacci-pair-block-gaps.md) and a [second archived note](https://github.com/the-omega-institute/trureturing-experiments/blob/88be62042ec5dfb2e0d94843e349f2d979c04d86/experiments/quantum-geometry/tribonacci-pair-block-bulk-gaps.md).

**Gap labels and rational densities (manual derivation).** The IDS in the two pair-block gaps above lies in $\mathbb Z[\beta]$, and so does the IDS in every bulk gap. Fix $0<\rho<1$, let $\mu$ lie outside the common spectrum and let $g$ be its distance to it. Conjugating by a bounded exponential weight with $2(e^\kappa-1)\le g/2$ gives the decay $\lvert G_x(j,n)\rvert\le(2/g)e^{-\kappa\lvert j-n\rvert}$ of the resolvent $G_x=(H_x-\mu)^{-1}$, uniformly in the phase. Two solutions decaying at $+\infty$ have zero Wronskian, so the decaying solution is unique up to a factor; its initial direction $L(x)$ is given by two columns of the resolvent, depends continuously on the hull phase and is carried along by the transfer matrix of each bond. The hull is totally disconnected, so the angle of $L$ has a continuous lift $\alpha$. The monotone lift of the transfer matrix applied to $\alpha(x)$ differs from the value of $\alpha$ at the shifted phase by an integer multiple $k(x)\pi$; being continuous and integer-valued, $k$ depends only on a finite bond window. By node counting, the number of levels of a finite open chain above $\mu$ equals the number of half-turns made by the angle of the initial vector $(\mu,1)$ under the lifted bond maps, and it differs from the sum of $k$ along the chain by an amount bounded independently of the chain. Window frequencies are uniform, so $n_F(\mu)/N$ converges, uniformly in the start, to $1-\sum_wk(w)\operatorname{freq}(w)$ over the factors $w$ of a fixed length; by the weak convergence above this limit is the IDS.

Every factor frequency lies in $\mathbb Z[\beta]$. Each block $\sigma(a)$ begins with $A$ and contains no other $A$, so cutting the fixed point before each $A$ and desubstituting returns the fixed point. Each occurrence of a factor $w$ of length at least two has a unique, strictly shorter ancestor, the shortest block sequence covering it, from which the last block is dropped when the occurrence ends at that block's first letter $A$, since every block begins with $A$. Since $\lvert\sigma(u)\rvert/\lvert u\rvert\to2f_A+2f_B+f_C=\beta$, the frequency of $w$ is the sum of the frequencies of its ancestors divided by $\beta$. Induction from the letter frequencies $\beta^{-1},\beta^{-2},\beta^{-3}$, with $\beta^{-1}=\beta^2-\beta-1$, completes the argument; for example $AA$ and $BAB$ have frequencies $\beta^{-4}$ and $\beta^{-5}$. Hence the IDS in every bulk gap lies in $\mathbb Z\beta^{-1}+\mathbb Z\beta^{-2}+\mathbb Z\beta^{-3}=\mathbb Z[\beta]$.

The polynomial $x^3-x^2-x-1$ has no rational root, so $1,\beta,\beta^2$ are linearly independent over $\mathbb Q$ and $\mathbb Z[\beta]\cap\mathbb Q=\mathbb Z$. The density-of-states measure has no atoms: if it had mass $c>0$ at $E$, shift invariance would make the hull average of the diagonal entries of the eigenprojection at $E$, summed over $2M+1$ consecutive sites, equal to $(2M+1)c$, while this sum is at most $1$ because the square-summable solutions at $E$ span at most one dimension. Hence the IDS is continuous; since its support is the common spectrum, as shown above, it is constant on each gap and increases strictly across every point of the common spectrum. A rational $0<\nu<1$ is not in $\mathbb Z[\beta]$, so exactly one energy $E_\nu$ has IDS equal to $\nu$; it lies in the common spectrum and is not an endpoint of any gap. Weak convergence and continuity of the IDS make the level counts of finite chains divided by $N$ converge to the IDS uniformly in the energy and the start, so finite-chain Fermi levels with $n/N\to\nu$ converge to $E_\nu$ uniformly in the start. The gap bounds above therefore apply to no rational density; at half filling $\nu=1/2$, $E_\nu=0$ and the logarithmic bound of [@rem-ch39-p2e-tribonacci-log-interval-entropy] applies. For example, at $\rho=1/2$ numerics give $E_{1/3}\approx-0.49941$ (`NUM`).

**Gaps near the uniform chain (`manual derivation` / `NUM`).** As shown above, the IDS in every bulk gap lies in $\mathbb Z[\beta]\cap(0,1)$. Near $\rho=1$ there is a partial converse. Write the fixed word as $W=ABACABA\cdots$ and the hopping on bond $j\ge0$ as $\rho^{\omega_j}$, where $\omega_j$ is the letter weight used above, that is $2,1,0$ for $W_j=A,B,C$ respectively, and let $\hat c(\nu)=\lim_{n\to\infty}\frac1n\sum_{j<n}\omega_je^{2\pi i\nu j}$. For $\nu=\beta^{-1}$ the numbers $D_U$ above tend to the complex conjugate of $\hat c(\nu)$ as the tiles deepen. Fix $\nu\in\mathbb Z[\beta]\cap(0,1)$. If $\hat c(\nu)\ne0$, the bulk gap with IDS $\nu$ is open once $\rho$ is close enough to $1$, with width $(4\lvert\hat c(\nu)\rvert+o(1))(1-\rho)$; both the threshold for $\rho$ and the $o(1)$ depend on $\nu$. Outside the gap the IDS leaves $\nu$ by a square-root law. Let $\theta_\nu=\pi(1-\nu)$ and $p_\nu=-2\cos\theta_\nu\,(2\beta^{-1}+\beta^{-2})$. For every real $\tau$ with $\lvert\tau\rvert\ge2\lvert\hat c(\nu)\rvert$, as $\rho\to1$ the IDS at the energy $2\cos\theta_\nu+(p_\nu+\tau)(1-\rho)$ equals

$$
\nu+\operatorname{sgn}(\tau)\,\frac{\sqrt{\tau^2-4\lvert\hat c(\nu)\rvert^2}}{2\pi\sin\theta_\nu}\,(1-\rho)+o(1-\rho),
$$

and this also holds when $\hat c(\nu)=0$. Write $\nu\equiv a\beta^{-1}+b\beta^{-2}\pmod1$ with $a,b\in\mathbb Z$. It is proved that $\hat c(\nu)\ne0$ for every $\nu$ with $\lvert a\rvert,\lvert b\rvert\le10^4$, and for every $\nu$ with $\lvert\operatorname{N}(2\nu-1)\rvert\le10^6$, of which there are infinitely many; here $\operatorname{N}$ is the field norm of $\mathbb Q(\beta)$. Among the $\nu$ with $\lvert a\rvert,\lvert b\rvert\le R$, the proportion with $\hat c(\nu)=0$ tends to zero as $R\to\infty$; whether there are any at all is open. The derivations, certificates and replay are in the [archived note](https://github.com/the-omega-institute/trureturing-experiments/blob/fbe3b6bb9edde4b40f90001464642b159397b957/experiments/quantum-geometry/tribonacci-periodic-limit-gaps.md).

**A bound on first-order gap widths (manual derivation).** Put $t=\beta^{-1}$ and $s_\nu=4\lvert\hat c(\nu)\rvert$, the limit of the gap width divided by $1-\rho$ for each fixed label (with width zero when the gap is absent). The sum over the distinct nonzero labels satisfies $\sum_\nu s_\nu^2\le B=16(6t+t^2-3)$. For any finite set of labels, the exponentials $e^{-2\pi i\nu j}$ are orthonormal in the limit of the mean over $0\le j<N$. Subtract from the centered letter weight $\omega_j-(2t+t^2)$ the linear combination of those exponentials with coefficients $\hat c(\nu)$; the limiting mean square of the residual is nonnegative. Hence the sum of their squared coefficients is bounded by the letter variance $4t+t^2-(2t+t^2)^2=6t+t^2-3$. Taking the supremum over finite sets gives the bound. Mirror labels $\nu$ and $1-\nu$ have equal slopes, so one representative per pair has half the budget. At most $\lfloor B/\eta^2\rfloor$ labels have $s_\nu\ge\eta>0$. Moreover, for each $\varepsilon>0$, among $\lvert a\rvert,\lvert b\rvert\le R$ only $o(R^2)$ labels have $s_\nu\ge\varepsilon/R$: outside a fixed finite set the sum of squared slopes can be made arbitrarily small. Thus density-one opening near the uniform chain does not imply a uniform positive first-order width coefficient. This does not decide a common threshold for opening or the widths at a fixed $\rho<1$. [Proof](https://github.com/the-omega-institute/trureturing-experiments/blob/8160ef50cc7ebe456c79644f99c06611e09a33f3/experiments/quantum-geometry/tribonacci-gap-slope-budget.md).

**Chemical potentials in the bulk spectrum (manual derivation).** When the chemical potential lies in the bulk spectrum, a bound on the interval entropy reduces to a growth bound for transfer-matrix norms. The dyadic scale iteration of [@rem-ch39-p2e-tribonacci-half-filled-interval] works for every $\lvert\mu\rvert\le2$: if $\gamma>0$ is the larger of the distances from $\mu$ to the spectra of the whole chain and of its restriction to the interval, $b\le2$ is the number of boundary bonds of the interval and $k=\max\{1,\lceil\log_2((2+\lvert\mu\rvert)/\gamma)\rceil\}$, then $S(I)\le12bk$. For an interval $J$ of $\ell\ge2$ sites, let $J^-$ be $J$ without its right end site and let $K\ge1$ bound the norms of the transfer matrices at energy $\mu$ of the bond words inside $J$. Starting from $(\mu,1)$ at the left end, the transfer state after the bonds of $J$ gives the characteristic polynomials of $J$ and $J^-$ at $\mu$, normalized by products of hoppings; transfer matrices have determinant $1$, so the norm of this state is at least that of the initial vector divided by $K$, and one of the two values is at least $\rho^2\lVert(\mu,1)\rVert/(\sqrt2K)$. Expanding the transfer-matrix product for $\lvert E-\mu\rvert\le\rho^2/(\ell K)$ bounds every sub-product by $eK$, so the derivatives of the two normalized characteristic polynomials are at most $18\ell K^2\lVert(\mu,1)\rVert/\rho^2$. Hence the spectrum of $J$ or of $J^-$ has distance at least $\rho^4/(26\ell K^3)$ from $\mu$. Removing one site makes the eigenvalues of the interval correlation matrix interlace, which changes the entropy by at most $\log2$. Let $K_\mu(m)$ be the largest norm at $\mu$ of the transfer matrix of a factor of the fixed point of length at most $m$. For every $\lvert\mu\rvert\le2$, in the bulk spectrum or not, every actual finite open chain and every contiguous interval of $\ell\ge2$ sites,

$$
S(I)\le24\Bigl\lceil\log_2\frac{104\,\ell\,K_\mu(\ell)^3}{\rho^4}\Bigr\rceil+\log2 .
$$

If $K_\mu$ grows at most polynomially, then $S(I)=O(\log\ell)$. With $n$ the least level such that $\lvert\sigma^n(C)\rvert\ge m$, a factor of length at most $m$ is a product of at most $2(n+1)$ supertiles $\sigma^j(a)$ of levels at most $n$; so if the transfer-matrix norms of the three kinds of supertiles at $\mu$ grow at most polynomially in their lengths, then $S(I)=O((\log\ell)^2)$. On the other hand, if the IDS at $\mu$ is not in $\mathbb Z[\beta]$, for instance $\mu=E_\nu$ with rational $\nu$, and no hull operator has $\mu$ as an eigenvalue, then the correlations of the Fermi projection across a cut cannot be local uniformly in the phase; under the same condition on eigenvalues, if their Hilbert–Schmidt weight is unbounded over the phases, the interval entropy of the finite chains filled below $\mu$ is unbounded. The derivations and the replay are in the [archived note](https://github.com/the-omega-institute/trureturing-experiments/blob/03093a8a677972280b2d8a8da06b657ba1edcffa/experiments/quantum-geometry/tribonacci-in-spectrum-entropy.md).

**An energy in the bulk spectrum with bounded supertile norms (`manual derivation` / `NUM`).** Write $x_n$ and $y_n$ for the traces of the transfer matrices of $\sigma^n(A)$ and $\sigma^n(B)$. They satisfy the polynomial recursion $x_{n+1}=x_ny_n-x_{n-3}$, $y_{n+1}=x_nx_{n-1}-y_{n-1}$, and the largest norm of a supertile transfer matrix grows by a factor of at most $1+\lvert x_n\rvert$ from one level to the next; so bounded traces give supertile norms that grow at most polynomially in the length, and absolutely summable traces give bounded supertile norms. Take $\rho=1/2$. Outward-rounded interval arithmetic verifies an isolating block at level $32$ that halves every four levels: at the two ends of an energy interval of half-width $2^{-259}$ the trace orbit leaves the block on opposite sides along the unstable direction, and the other directions contract every four levels. By the intermediate value theorem and nested intervals, this interval contains an energy $\mu^*\approx-0.49941$ whose traces from level $32$ on have absolute values summing to at most $3.21\times10^{-6}$ and whose supertile transfer matrices have Frobenius norm at most $3.303\times10^9$ at every level. At an energy outside the spectrum the supertile norms are unbounded, so $\mu^*$ lies in the common spectrum; and $K_{\mu^*}$ grows at most polynomially. With chemical potential $\mu^*$, the entropy bound above gives $S(I)\le5204\log_2\ell+13942$ for every actual finite open chain and every contiguous interval of $\ell\ge2$ sites. By chiral symmetry the same holds at $-\mu^*$. Floating-point level counts place $\mu^*$ only about $10^{-21}$ above $E_{1/3}$, yet the IDS there is about $1/3+6.8\times10^{-6}$ (`NUM`), so $\mu^*$ is presumably not the Fermi energy of a rational density; this is not proved. At the Fermi energies of rational densities, including $E_{1/3}$, and at the points $\mu\ne0$ of the bulk spectrum other than $\pm\mu^*$, neither growth bound for the transfer matrices nor a logarithmic entropy bound is proved; at no point $\mu\ne0$ of the bulk spectrum is unboundedness of the interval entropy or the absence of eigenvalues of the hull operators proved. [Proof and interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/71d89f9e7be75a59ea2dcb2818f1e769dcbc2412/experiments/quantum-geometry/tribonacci-bounded-supertile-energy.md) · [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/71d89f9e7be75a59ea2dcb2818f1e769dcbc2412/experiments/quantum-geometry/replay/tribonacci-bounded-supertile-energy-certificate.py)

**Arbitrarily long open chains can require different chemical potentials.** Put $\rho=41/50$. The fraction of strong bonds tends to $1-\beta^{-1}<1/2$ uniformly in the start. By chiral symmetry a gapped threshold for $k$ particles on all sufficiently long chains must be negative, and one for $N-k$ positive. Suppose such a common threshold has magnitude $\eta>0$. Every long factor $F$ must then have exactly $k(F)$ energies above $\eta$. Write $n_w(E)$ for the number strictly above $E$ for the bond word $w$. The words $vAA$ and $v'AB$, with $v=AABACAB$ and $v'=BACABABAC$, occur at zero-based positions $43$ and $8$ of $\sigma^7(A)$. Extend each occurrence to an arbitrarily distant right endpoint.

Write either word with its extension as $wxy\cdots$. Cutting the bond $x=A$ separates the block with bond word $w$ from a right tail $T$ starting with the bond $y$. Delete the first site of $T$ to obtain $T'$. Eliminating $T'$ from $\eta-H_T$ gives a scalar pivot $p$. The negative inertias of the two long tails differ by $k(T)-k(T')$, so $p>0$ for $y=A$ and $p<0$ for $y=B$. Eliminating $T$ from the full matrix leaves $\eta-H_w-(\rho^4/p)ee^*$ on the left, where $e$ is its last site. Its negative inertia must be $k(w)$. Thus $n_v(\eta)\le3$ and $n_{v'}(\eta)\ge5$ are necessary.

At $E=363/1000$, multiply the matrix by $5000$. Its leading minors start at $1,1815$ and obey $d_{j+1}=1815d_j-t_j^2d_{j-1}$ with scaled hoppings $3362,4100,5000$ for $A,B,C$. The two sign lists are `++--++--+` and `++--++--+++`, each with four changes. The first constraint therefore requires $\eta>363/1000$, the second $\eta<363/1000$. These two families exclude a common threshold beyond every length cutoff. Filling the lowest $k$ levels of each chain separately still gives the interval entropy bound above.
