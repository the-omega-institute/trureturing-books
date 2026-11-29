# Hecke Special Values, Norm Descent, and the GRH Frontier

This section expands the Hecke special values used by [the theta lifts in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge), separating finite-order characters that descend through the norm to Dirichlet GRH from characters requiring new zero control.

**The boundary between Hecke special values and Hecke GRH.** [@thm-ou-ch03-rallis-bridge] supplies the lift inner-product mechanism; [`LValueData.inner_trivialLift_self_eq_L`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/CharacterLiftNorm.lean#L191) in the same compact-edition module applies it to a lift from $U(1)$. The following is the concrete interface in that external source (`EXT-LEAN`), without an additional theorem-box badge. The target has rank $2k$, with $k>1$; the [data definition](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/AlgebraicPartDefs.lean#L91) requires $\mu$ to have weight $-(a_\tau+k)$ at each infinite place $\tau$, where $a_\tau=\operatorname{jetDeg}(\tau)\ge0$, with finite ramification confined to the specified places. Let $\Xi$ be the library's lift normalized by the level index, $h_X$ the hook factor, $d_X$ the weight representation's dimension, and $M_X,Q_X$ the index sets of chosen and twist places. Then

$$
\begin{aligned}
\langle\Xi,\Xi\rangle&=C_X A_Xh_Xd_X L^S(k,\mu^{-1})B_X^{2k-1},\\
A_X&=\prod_{i\in M_X}(Nw_i-1),\\
B_X&=\prod_{i\in Q_X}Nw_i,\qquad C_X\ne0.
\end{aligned}
$$

$C_X$ retains the source's quotient volumes and Euler-product normalization; $L^S$ omits the Euler factors at the specified places and their conjugates, and its underlying Hecke character is $x\mapsto\mu(x/\bar x)^{-1}$. The integer $k$ uses the library's unitary normalization. In particular, a constant source form $1$ does not make the kernel character $\mu$ trivial; a finite-order auxiliary twist also leaves its nonzero archimedean weights intact.

Finite-order characters themselves expose a different boundary. The following is a manual derivation (`ARGUED`). Let $E$ be a CM field of degree $2g$ and $\psi$ any finite-order Hecke character. At each complex infinite place, $\mathbb C^\times$ is connected, so its continuous finite image is trivial. Thus

$$
L_\infty(s,\psi)=\Gamma_{\mathbb C}(s)^g,\qquad
\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s).
$$

An integer $j$ is critical in Deligne's sense only when both $L_\infty(s,\psi)$ and the dual factor $L_\infty(1-s,\psi^{-1})$ have no pole at $s=j$. Since $\Gamma$ has poles precisely at the nonpositive integers, these conditions require $j\ge1$ and $j\le0$, respectively. No integer satisfies both. Finite-order CM Hecke characters have no critical integers; increasing the finite conductor, multiplying by a finite-order character, or removing finitely many Euler factors leaves this archimedean obstruction intact. This allows $L(j,\psi)$ to be nonzero by an absolutely convergent Euler product for integers $j>1$, and does not refute its GRH.

**Imaginary-quadratic cases already covered by Dirichlet GRH.** Norm pullback gives a class of Hecke $L$-functions that factor into two Dirichlet factors. [`QuadField.eulerProd_one_eq_zeta_mul`](lean:D5/S3/Zeros/GRH/Lib/CM/Genus/QuadraticZeta.QuadField.eulerProd_one_eq_zeta_mul) already supplies the untwisted step: for a prime $d\equiv7\pmod8$, $K=\mathbb Q(\sqrt{-d})$, and real $\sigma>1$, the library's $\operatorname{eulerProd}(1,\sigma)=\zeta(\sigma)L(\sigma,\chi_d)$, where $\chi_d(n)=(n/d)$. The general formula below is a manual derivation (`ARGUED`). Let $K$ be any imaginary-quadratic field with discriminant $D_K$ and primitive quadratic character $\eta=\chi_K$. Regard a primitive Dirichlet character $\chi$ as a finite-order idele class character and put $\theta=\chi\circ N_{K/\mathbb Q}$. Then

$$
L_K(s,\theta)=L(s,\chi)L\bigl(s,(\chi\eta)^{\rm prim}\bigr).
$$

Here $(\chi\eta)^{\rm prim}$ is the primitive character inducing the product, and each function retains its primitive Euler factors. Class field theory identifies norm pullback with restriction of Galois characters. The index-two permutation representation splits into symmetric and antisymmetric lines $1\oplus\eta$, giving $\operatorname{Ind}_{G_K}^{G_{\mathbb Q}}\theta\simeq\chi\oplus\chi\eta$, where $G_F=\operatorname{Gal}(\overline{\mathbb Q}/F)$ and the same notation denotes a character and its Galois counterpart. Artin $L$-functions are invariant under induction (Milne, [Class Field Theory](https://www.jmilne.org/math/CourseNotes/CFT.pdf), VIII §10). At each prime, the Frobenius determinant on inertia invariants multiplies under direct sums, retaining ramified factors. Euler products give the identity for $\operatorname{Re}s>1$; meromorphic continuation extends it throughout the plane.

Primitive reduction is essential. If $\chi=\eta$, then $\theta=1$ and $(\chi\eta)^{\rm prim}=1$, yielding $\zeta_K(s)=\zeta(s)L(s,\eta)$. Using the principal character modulo $|D_K|$ instead would introduce the spurious factor $\prod_{p\mid D_K}(1-p^{-s})$. In $0<\operatorname{Re}s<1$, both factors are holomorphic and zero multiplicities add. Thus the Dirichlet GRH cited in this chapter covers these norm-pullback $L$-functions, including $\zeta_K$ for every imaginary-quadratic field; this critical-strip consequence remains a manual deduction.

For a finite-order Hecke character $\psi$ of $K$, the norm-pullback condition is exactly $\psi^\tau=\psi$, where $\tau$ is the nontrivial automorphism of $K/\mathbb Q$. One direction follows from $N(\tau x)=N(x)$. Conversely, in Galois notation complex conjugation $c$ has order $2$ and lies outside $G_K$, so $G_{\mathbb Q}=G_K\rtimes\langle c\rangle$. Invariance lets $\psi$ extend to a continuous finite-order $G_{\mathbb Q}$-character by setting $\chi(c)=1$. Kronecker–Weber identifies it with a primitive Dirichlet character; class field theory then identifies restriction with norm pullback. The two extensions differ by $\eta$.

Characters failing conjugation invariance give the new boundary. If $\psi^\tau\ne\psi$, the induced representation restricts to two distinct $G_K$-character lines exchanged by $\tau$. It therefore has no $G_{\mathbb Q}$-invariant one-dimensional subspace and is an irreducible representation of dihedral type, so the displayed decomposition into two Dirichlet-character lines does not apply. These Hecke/Artin cases still need critical-strip zero control; neither special-value nonvanishing nor the quadratic $\zeta_K$ case supplies it, and neither implies simplicity of zeros.

Consequently, replacing the character of nonzero weight in the lift formula directly by finite-order $\psi$ does not preserve its hypotheses. Approaching a finite-order character through special values of varying-weight characters would additionally require proofs controlling limits, periods, and denominators. The existing special-value and volume mechanism serves the Dirichlet-GRH endgame of the roughly $76\,000$-line compact proof; it supplies no general Hecke critical-strip zero control, no self-adjoint operator with the Riemann zeros as its spectrum, and no independent human-readable RH proof on its own. General Dedekind, Hecke, and Artin GRH and simplicity of zeros each require further arguments.

## A Dihedral Cubic-Field Example {#sec-ou-appb-cubic-hecke}

A concrete number field tests this boundary. The following is a manual derivation (`ARGUED`), using Artin induction for $L$ functions from Milne's [Class Field Theory, VIII §10](https://www.jmilne.org/math/CourseNotes/CFT.pdf). Take $f(x)=x^3-x-1$, let $\alpha$ be its real root, and put $F=\mathbb Q(\alpha)$. The only possible rational roots are $\pm1$, neither of which is a root; hence $f$ is irreducible. Its discriminant is

$$
\operatorname{disc}(f)=-4(-1)^3-27(-1)^2=-23.
$$

Square-freeness forces the integer-ring index to be $1$, so $\mathcal O_F=\mathbb Z[\alpha]$. The splitting field $H$ has group $S_3$: irreducibility gives transitivity, and the nonsquare discriminant excludes $A_3$. Its quadratic subfield is $K=\mathbb Q(\sqrt{-23})$; $H/K$ is cyclic of degree $3$.

The only possible ramified finite prime is $23$. Modulo $23$, $f=(x-3)(x-10)^2$, and $23\nmid6$, so inertia in the splitting field is generated by a transposition. Its intersection with $A_3=\operatorname{Gal}(H/K)$ is trivial, making $H/K$ unramified at finite places; $K$ has only complex infinite places. A reduced positive definite primitive binary quadratic form has $a\le\sqrt{23/3}<3$. Enumeration gives exactly $(1,1,6),(2,1,3),(2,-1,3)$, so $h_K=3$. Class field theory therefore identifies $H$ as the Hilbert class field of $K$. Choose any nontrivial class character $\psi$, of order three. Conjugation inverts ideal classes, hence $\psi^c=\psi^{-1}\ne\psi$. By the descent criterion above, it is not a norm pullback of a Dirichlet character.

**Cubic-field, Hecke, and Artin descriptions.** The permutation representation of $S_3$ on the three roots splits into the trivial line and the two-dimensional standard representation $\rho$, with $\rho=\operatorname{Ind}_{G_K}^{G_{\mathbb Q}}\psi$. Both two-dimensional representations have traces $2,0,-1$ on the identity, transpositions, and three-cycles, proving this identification. Artin factorization and induction invariance give

$$
\zeta_F(s)=\zeta(s)L(s,\rho)
          =\zeta(s)L_K(s,\psi).
$$

Compare Euler products first for $\operatorname{Re}s>1$, then extend by meromorphic continuation; Hecke theory makes $L_K(s,\psi)$ entire because $\psi$ is nontrivial. For the unramified local factors, put $t=p^{-s}$:

| Irreducible factor degrees of $f$ modulo $p\ne23$ | Frobenius type | $L_p(s,\rho)=\zeta_{F,p}/\zeta_p$ |
| --- | --- | --- |
| $1+1+1$ | Identity | $(1-t)^{-2}$ |
| $1+2$ | Transposition | $(1-t^2)^{-1}$ |
| $3$ | Three-cycle | $(1+t+t^2)^{-1}$ |

A prime inert in $K$ corresponds to a transposition. Its unique prime ideal has norm $p^2$, and the squared Frobenius is $1$, giving the middle row. Split primes correspond to the identity or a three-cycle; the values of $\psi$ on the two prime ideals are inverse, giving the other rows.

**The ramified factor must remain.** At $23$, the equality $\mathcal O_F=\mathbb Z[\alpha]$ makes the displayed modular factorization give two primes of residue degree $1$, one ramified, so $\zeta_{F,23}=(1-23^{-s})^{-2}$. The unique prime $\mathfrak p=(\sqrt{-23})$ of $K$ is principal, so $\psi(\mathfrak p)=1$ and

$$
\frac{\zeta_{F,23}(s)}{\zeta_{23}(s)}
=L_{K,23}(s,\psi)=(1-23^{-s})^{-1}.
$$

The Artin representation gives a direct check. Put $V=\{(z_1,z_2,z_3)\in\mathbb C^3:z_1+z_2+z_3=0\}$ and label the inertia generator $(12)$. Then $V^{I_{23}}=\mathbb C(1,1,-2)$. Inertia is normal in the decomposition group $D_{23}$, while the normalizer of a transposition subgroup in $S_3$ is that subgroup itself. Hence $D_{23}=I_{23}$. Frobenius acts as $1$ on the invariant line, so the local definition gives

$$
L_{23}(s,\rho)
=\det\bigl(1-23^{-s}\rho(\operatorname{Frob}_{23})\mid V^{I_{23}}\bigr)^{-1}
=(1-23^{-s})^{-1}.
$$

Here $\operatorname{Frob}_{23}$ denotes any lift from $D_{23}/I_{23}$; its action is independent of the lift only on inertia invariants. The transposition determinant on the full two-dimensional space would give the wrong ramified factor.

Here $F$ is the non-normal cubic field; the degree-six splitting field instead satisfies $\zeta_H=\zeta_K L_K(s,\psi)L_K(s,\bar\psi)$. Conjugate ideals have the same norm, making the two Hecke series equal even though their characters differ. The [LMFDB number-field entry](https://www.lmfdb.org/NumberField/3.1.23.1) lists the discriminant and Galois group of the same cubic field; its normalized polynomial $y^3-y^2+1$ follows by setting $y=-1/\alpha$.

**A weight-one modular form for the same factor.** This nonabelian example also has a concrete $q$-series description. The following is a manual derivation (`ARGUED`) using classical Hecke theta-series theory, not formalized in this book. Let $\operatorname{Im}z>0$, put $q=e^{2\pi iz}$, and write

$$
\begin{aligned}
Q_0(x,y)&=x^2+xy+6y^2,\\
Q_1(x,y)&=2x^2+xy+3y^2,\\
Q_{-1}(x,y)&=2x^2-xy+3y^2,\\
\Theta_Q(z)&=\sum_{(x,y)\in\mathbb Z^2}q^{Q(x,y)}.
\end{aligned}
$$

These forms represent the three ideal classes listed above. The generating series counting nonzero integral ideals in each class by norm is the corresponding $(\Theta_Q-1)/2$; the denominator $2$ comes from the unit group $\{\pm1\}$. Order the classes so that $\psi$ takes the values $1,\omega,\omega^2$, where $\omega=e^{2\pi i/3}$. Substitution $y\mapsto-y$ gives $\Theta_{Q_1}=\Theta_{Q_{-1}}$, and $1+\omega+\omega^2=0$ cancels the constant term. Hence

$$
\begin{aligned}
g(z)&=\sum_{0\ne\mathfrak a\subseteq\mathcal O_K}
       \psi(\mathfrak a)q^{N\mathfrak a}\\
&=\tfrac12\bigl(\Theta_{Q_0}+\omega\Theta_{Q_1}
                    +\omega^2\Theta_{Q_{-1}}\bigr)\\
&=\tfrac12\bigl(\Theta_{Q_0}-\Theta_{Q_1}\bigr)
 =\sum_{n\ge1}a_nq^n.
\end{aligned}
$$

Hecke's theta-series theorem turns a nontrivial unramified class character with $\psi^c\ne\psi$ into a normalized cuspidal newform: here its weight is $1$, level $23$, and character $\chi_K=(\frac{-23}{\cdot})$. It is [LMFDB's $23.1.b.a$](https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/23/1/b/a/), with the concise product expression

$$
\begin{aligned}
g(z)&=\eta(z)\eta(23z)
 =q\prod_{n\ge1}(1-q^n)(1-q^{23n}),\\
g(z)&=q-q^2-q^3+q^6+q^8-q^{13}-q^{16}+q^{23}+O(q^{24}).
\end{aligned}
$$

Here $\eta(z)=q^{1/24}\prod_{n\ge1}(1-q^n)$. The product identity follows from more than a finite coefficient match: both eta-product congruence conditions modulo $24$ are $1+23=24$, giving the same weight, level, and character, and its orders at the two cusps of $\Gamma_0(23)$ are both $1$. This group has index $24$, so the weight-one Sturm bound is $\lfloor24/12\rfloor=2$; the two forms have the same $q$ and $q^2$ coefficients $1,-1$, proving equality. LMFDB records both this eta product and the CM discriminant $-23$.

The ideal coefficients above give $L(s,g)=\sum_{n\ge1}a_nn^{-s}=L_K(s,\psi)=L(s,\rho)$ for $\operatorname{Re}s>1$, and then by analytic continuation. The arithmetic normalization in weight one already has center $s=1/2$, requiring no shift. For every $p\ne23$, the local factor is $(1-a_pp^{-s}+\chi_K(p)p^{-2s})^{-1}$; the three factorization types of $f$ give $a_p=2,0,-1$, respectively, matching the earlier table. At $23$, the unique prime ideal is principal, so $a_{23^r}=1$ for every $r\ge0$, retaining the local factor $(1-23^{-s})^{-1}$. In particular, $a_{23}=1$ in the expansion retains the ramified contribution.

**Fricke symmetry and a positive Mellin kernel.** The product gives an unconditional nonvanishing result for this example. The following remains a manual derivation (`ARGUED`). The eta transformation in [NIST DLMF §23.18(i)](https://dlmf.nist.gov/23.18#i), with the principal square root, is $\eta(-1/z)=\sqrt{-iz}\,\eta(z)$. Applying it to both factors of $g$ and setting $h(t)=g(it/\sqrt{23})$ for $t>0$ gives

$$
\begin{aligned}
g\left(-\frac1{23z}\right)&=-i\sqrt{23}\,z\,g(z),\\
h(1/t)&=t\,h(t).
\end{aligned}
$$

On the positive imaginary axis every eta-product factor is positive; convergence of the corresponding geometric series makes the infinite product strictly positive. Thus $0<h(t)\le e^{-2\pi t/\sqrt{23}}$. Inversion also gives $h(t)\le t^{-1}e^{-2\pi/(\sqrt{23}t)}$, controlling the endpoint $t\downarrow0$. Termwise Mellin integration for $\operatorname{Re}s>1$, followed by continuation using these two endpoint bounds, gives the completed function

$$
\begin{aligned}
\Lambda_g(s)&=\left(\frac{\sqrt{23}}{2\pi}\right)^s
                 \Gamma(s)L(s,g)\\
&=\int_0^\infty h(t)t^{s-1}\,dt\\
&=\int_1^\infty h(t)\bigl(t^{s-1}+t^{-s}\bigr)\,dt.
\end{aligned}
$$

The integrals converge uniformly on every complex compact set and define an entire function; at poles of $\Gamma$, the first line is interpreted by continuation. The last line is invariant under $s\leftrightarrow1-s$, so $\Lambda_g(s)=\Lambda_g(1-s)$ with root number $+1$. The integrand is strictly positive for real $s=\sigma$, giving $\Lambda_g(\sigma)>0$ for every real $\sigma$; $\Gamma(\sigma)>0$ further gives $L(\sigma,g)>0$ for every $\sigma>0$. In particular, this example has no real critical-strip zero and its central value is nonzero; nonreal zeros still require control.

Moving the center to a Fourier variable shows exactly where positivity stops. For real $u$ and complex $w$, put

$$
\begin{aligned}
K_g(u)&=e^{u/2}h(e^u)>0,\qquad K_g(-u)=K_g(u),\\
\Xi_g(w)&=\Lambda_g(1/2+iw)
 =\int_{\mathbb R}K_g(u)e^{iwu}\,du\\
&=2\int_0^\infty K_g(u)\cos(wu)\,du.
\end{aligned}
$$

Evenness follows from inversion for $h$; the bound $K_g(u)\le\exp(|u|/2-2\pi e^{|u|}/\sqrt{23})$ makes all exponential moments integrable. The product also controls the kernel's shape. The following is a manual derivation (`ARGUED`). Put $c=2\pi/\sqrt{23}$, $x_n=cn e^u$, and $\ell(u)=\log K_g(u)$. Then

$$
\begin{aligned}
\ell(u)&=\frac u2-ce^u
 +\sum_{n\ge1}\bigl[\log(1-e^{-x_n})+\log(1-e^{-23x_n})\bigr],\\
\ell''(u)&=-ce^u-\sum_{n\ge1}\bigl[\mathcal C(x_n)+\mathcal C(23x_n)\bigr],\\
\mathcal C(x)&=\frac{x\bigl((x-1)e^x+1\bigr)}{(e^x-1)^2}>0\qquad(x>0).
\end{aligned}
$$

On each compact $u$ interval, the series and its first two derivatives are bounded by series with polynomial factors and geometric decay, permitting termwise differentiation. The identity $\frac{d}{du}\log(1-e^{-x_n})=x_n/(e^{x_n}-1)$ gives the curvature formula. The function $x-1+e^{-x}$ vanishes at $0$ and has positive derivative for $x>0$, giving $\mathcal C(x)>0$. Evenness then yields the global bound

$$
\ell''(u)<-ce^{|u|}<0\qquad(u\in\mathbb R).
$$

Thus $K_g$ is strictly log-concave, has its unique maximum at $u=0$, and is strictly decreasing for $u>0$. This is stronger than positivity, but still does not determine Fourier zero locations. A comparison family preserving strict log-concavity demonstrates the gap. For $\varepsilon\ge0$, put

$$
\begin{aligned}
G_\varepsilon(u)&=e^{-(u/8)^2-\varepsilon\cosh u}
                    \bigl(2+\cosh(u/8)\bigr),\\
(\log G_\varepsilon)''(u)
&=\frac1{64}\left[-2+\frac{1+2\cosh(u/8)}{(2+\cosh(u/8))^2}\right]
   -\varepsilon\cosh u\\
&\le-\frac5{192}-\varepsilon\cosh u<0.
\end{aligned}
$$

Here $3(1+2v)\le(2+v)^2$ for $v\ge1$, since the difference is $(v-1)^2$. Each $G_\varepsilon$ is strictly positive and even; for $\varepsilon>0$ it also decays doubly exponentially. With the convention $\widehat G(w)=\int_{\mathbb R}G(u)e^{iwu}\,du$, Gaussian integration at $\varepsilon=0$ gives

$$
\begin{aligned}
\widehat G_0(w)&=8\sqrt\pi\,e^{-16w^2}
                  \bigl(2+e^{1/4}\cos(4w)\bigr),\\
w_*&=\frac{\pi+i\operatorname{arcosh}(2e^{-1/4})}{4},\qquad
\widehat G_0(w_*)=0.
\end{aligned}
$$

Since $1<2e^{-1/4}<2$, $w_*$ is a simple zero with $0<\operatorname{Im}w_*<1/2$. For every fixed $M>0$, $G_0(u)e^{M|u|}$ is integrable; $0<G_\varepsilon\le G_0$ therefore gives $\widehat G_\varepsilon\to\widehat G_0$ uniformly on complex compact sets. Isolate $w_*$ in a sufficiently small disk contained in $0<\operatorname{Im}w<1/2$. Rouché's theorem then retains one zero in that disk for all sufficiently small $\varepsilon>0$. This is an existence argument and specifies no numerical $\varepsilon$.

The completed function $\Lambda_\varepsilon(s)=\widehat G_\varepsilon(-i(s-1/2))$ remains entire, satisfies the reflection functional equation, and is strictly positive on the real axis. This family shows that adding strict log-concavity and double exponential decay still does not exclude nonreal strip zeros from these kernel properties alone. The comparison family does not retain the original Hecke Euler product; GRH for the original factor still requires excluding nonreal zeros of $\Xi_g$ in $|\operatorname{Im}w|<1/2$. The next calculation expresses the same gap as a concrete prime-sum estimate.

**What analytic input is actually missing?** Continue with a manual derivation (`ARGUED`). For $m\ge1$ and $p\ne23$, put $b_\rho(p,m)=\operatorname{Tr}(\rho(\operatorname{Frob}_p)^m)$; at $p=23$, use the invariant line above and put $b_\rho(23,m)=1$. The unramified coefficients are

| Frobenius type | $b_\rho(p,m)$ |
| --- | --- |
| Identity | $2$ |
| Transposition | $1+(-1)^m$ |
| Three-cycle | $2$ if $3\mid m$; otherwise $-1$ |

The modular form's Fourier coefficients differ from these power traces. For $p\ne23$, expanding the Euler factor gives $a_{p^2}=a_p^2-\chi_K(p)$, whereas the matrix square has trace $b_\rho(p,2)=a_p^2-2\chi_K(p)$. For example, $p=5$ is inert in $K$: $a_5=0$ and $a_{25}=1$, but $b_\rho(5,2)=2$. Thus $a_{p^m}$ cannot directly replace $b_\rho(p,m)$ in the identity below.

For $\operatorname{Re}s>1$, the Euler product converges absolutely and permits termwise logarithmic differentiation:

$$
\begin{aligned}
-\frac{L'(s,\rho)}{L(s,\rho)}
&=\sum_p\sum_{m\ge1}\frac{b_\rho(p,m)\log p}{p^{ms}},\\
\Psi_\rho(x)&=\sum_{p^m\le x}b_\rho(p,m)\log p.
\end{aligned}
$$

Thus the exact contribution of $23$ is $\lfloor\log x/\log23\rfloor\log23$; higher powers of other primes must also remain in the identity. This identifies a concrete target: an independent proof, valid for every $x\ge2$, of $|\Psi_\rho(x)|\le C\sqrt{x}\log^2(23x)$, with $C$ independent of $x$, would give, by partial summation,

$$
-\frac{L'(s,\rho)}{L(s,\rho)}
=s\int_1^\infty\Psi_\rho(x)x^{-s-1}\,dx
$$

The right side converges absolutely, locally uniformly in $\operatorname{Re}s>1/2$, defining a holomorphic function. It agrees with the left side for $\operatorname{Re}s>1$, so meromorphic continuation excludes zeros throughout the right half of the critical strip. The Hecke functional equation reflects left-half-strip zeros into the right half. Here $L_K(s,\bar\psi)=L_K(s,\psi)$, yielding GRH for this factor. This establishes what a proof of the estimate would accomplish; it does not establish the estimate.

**Why can these weights not be rewritten using residue classes alone?** The first-power trace on the identity, transpositions, and three-cycles is $2,0,-1$; the quadratic character $\chi_K$ instead gives $1,-1,1$, failing to distinguish the two even types. For example, $47\equiv599\equiv1\pmod{23}$, but $f$ has no root modulo $47$ and modulo $599$ has the three roots $323,348,527$, giving traces $-1,2$, respectively. In fact, fix any modulus $q\ge1$ and put $A=\mathbb Q(\zeta_q)$. The intersection $H\cap A$ is an abelian subextension of $H/\mathbb Q$, hence lies in $K$. The identity and a three-cycle both act trivially on this intersection, so each lifts together with the identity of $\operatorname{Gal}(A/\mathbb Q)$ to $HA$. Applying the [Chebotarev density theorem, Milne, Algebraic Number Theory, Theorem 8.31, p. 147](https://www.jmilne.org/math/CourseNotes/ANT.pdf) to the two conjugacy classes gives, within the same class $p\equiv1\pmod q$, infinitely many unramified primes of each trace $2$ and $-1$. Thus no fixed modulus determines the trace from a residue class; no linear combination of finitely many fixed Dirichlet characters can reproduce it exactly either. This obstructs regrouping the coefficients by congruence classes; the new dihedral prime-sum estimate still requires a separate argument.

**An auxiliary twist can erase the target factor.** The quadratic mask in [@thm-ou-ch03-quadratic-prime-error] suggests another attempt: compare a representation with its quadratic twist and observe only terms with $p^m\equiv1\pmod q$. Everything below is a manual derivation (`ARGUED`); the group criterion, field interpretation, and local calculations do not inherit that Dirichlet theorem's badge.

Let $C=\mathbb Q(\zeta_q)$, let $M/\mathbb Q$ be quadratic, and put $G=\operatorname{Gal}(HCM/\mathbb Q)$. Let $\pi:G\to S_3$ and $u:G\to\operatorname{Gal}(C/\mathbb Q)$ be restriction maps, put $\epsilon=\operatorname{sgn}\circ\pi$, and let $\eta:G\to\{\pm1\}$ have fixed field $M$. Write $\chi$ for the standard character and $b=1+\chi$ for the permutation character. Then

$$
\begin{aligned}
&\bigl[\forall g\in G,\ m\in\mathbb N,\quad u(g)^m=1\ \Longrightarrow
 (1-\eta(g)^m)\chi(\pi(g)^m)=0\bigr]\\
&\hspace{2em}\Longleftrightarrow\quad
 \ker u\cap\ker\epsilon\subseteq\ker\eta
 \quad\Longleftrightarrow\quad M\subseteq KC,\\
&\bigl[\forall g\in G,\ m\in\mathbb N,\quad u(g)^m=1\ \Longrightarrow
 (1-\eta(g)^m)b(\pi(g)^m)=0\bigr]\\
&\hspace{2em}\Longleftrightarrow\quad
 \ker u\subseteq\ker\eta
 \quad\Longleftrightarrow\quad M\subseteq C.
\end{aligned}
$$

Necessity in the first criterion uses only $m=1$ on the intersection of the two kernels: an even permutation has standard trace $2$ or $-1$, both nonzero. For sufficiency, apply the inclusion to $g^m$; an odd $\pi(g)^m$ already has standard trace zero. For the permutation character, if $u(g)=1$ and $\pi(g)$ fixes a letter, exponent $m=1$ forces $\eta(g)=1$. Otherwise it is a three-cycle; at $m=3$ its permutation trace is $3$, while $\eta(g)^3=\eta(g)$, again giving the same conclusion. The reverse implication applies the kernel inclusion to $g^m$. Galois correspondence reverses inclusions, and the fixed field of $\ker u\cap\ker\epsilon$ is $KC$, giving the two field conditions. Exponent $m=0$ is included; its mask is always zero.

Now take $q=5$, put $\chi_5=(\frac5{\cdot})$, and choose $M=\mathbb Q(\sqrt{-115})$. The unique quadratic subfield of $C$ is $\mathbb Q(\sqrt5)$, so $M\not\subseteq C$, whereas $\sqrt{-115}=\sqrt{-23}\sqrt5$ gives $M\subseteq KC$. Its primitive character is $\eta=\chi_K\chi_5$, of conductor $115$. For $p\nmid115$, the condition $p^m\equiv1\pmod5$ implies $\chi_5(p)^m=1$, hence

$$
\begin{aligned}
\eta(p)^m&=\chi_K(p)^m
 =\operatorname{sgn}(\operatorname{Frob}_p^m),\\
(1-\eta(p)^m)b_\rho(p,m)&=0.
\end{aligned}
$$

All prime powers remain: an even power of a transposition has standard trace $2$, but its mask is zero; an odd power has trace zero itself. The full permutation representation can still leave a signal. For example, $11\equiv1\pmod5$, and $f$ modulo $11$ has only the root $6$, so Frobenius is a transposition and $\eta(11)=-1$. The standard mask is $0$, but the permutation mask is $2$, entirely from the trivial line.

**Ramified terms determine the correct comparison.** For any finite-dimensional complex representation $\sigma$ with finite image, use the uniform definition $b_\sigma(p,m)=\operatorname{Tr}(\sigma(\operatorname{Frob}_p)^m\mid V_\sigma^{I_p})$. At ramified primes the twist difference must use each representation's own inertia invariants; it cannot be replaced by $(1-\eta(p)^m)b_\rho(p,m)$. The standard representation satisfies $\rho\otimes\chi_K\simeq\rho$: multiplying its character by the sign leaves it unchanged, since odd permutations have standard trace zero. Thus $\rho\otimes\eta\simeq\rho\otimes\chi_5$, including at ramified primes. The character $\chi_5$ is unramified at $23$, with $\chi_5(23)=-1$, giving

$$
\begin{aligned}
L_{23}(s,\rho\otimes\eta)&=(1+23^{-s})^{-1},\\
b_\rho(23,m)-b_{\rho\otimes\eta}(23,m)&=1-(-1)^m.
\end{aligned}
$$

The order of $23$ modulo $5$ is $4$, so every selected exponent has $4\mid m$ and the difference is again zero. All powers of $5$ are excluded by the progression condition; its original local factor is $(1-5^{-2s})^{-1}$, whereas the twist has no inertia invariants and local factor $1$. Both primes have been accounted for individually, without discarding ramified contributions.

Consequently, for every real $x\ge1$, the exact comparison over all prime powers is

$$
\begin{aligned}
\Delta_{\sigma,5}^{\eta}(x)
&=\sum_{\substack{p^m\le x,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 \bigl(b_\sigma(p,m)-b_{\sigma\otimes\eta}(p,m)\bigr)\log p,\\
\Delta_{\rho,5}^{\eta}(x)&=0,\qquad
\Delta_{1\oplus\rho,5}^{\eta}(x)=\Delta_{1,5}^{\eta}(x).
\end{aligned}
$$

At $23$, incorrectly using the scalar formula with $\eta(23)=0$ would leave the spurious standard contribution $\lfloor\log x/(4\log23)\rfloor\log23$. The actual standard twist difference is zero; that contribution does occur in the trivial summand. Termwise cancellation also means that applying common finite-sum weights, such as $p^{-m}-x^{-1}$, still cannot reveal the standard summand. This does not assert that the original Dirichlet remainder's main term and normalization constants automatically agree. For this observation to detect the dihedral factor, one must at least exclude $M\subseteq K\mathbb Q(\zeta_q)$, then supply noncancellation, prime-error bounds, and geometric estimates. A nonzero full permutation mask alone is insufficient.

This example identifies the same factor requiring new zero control in four languages: cubic Dedekind, imaginary-quadratic Hecke, two-dimensional dihedral Artin, and weight-one modular forms. Both factors are holomorphic in the open critical strip, so zero multiplicities of $\zeta_F$ are the sum of those of $\zeta$ and $L_K(s,\psi)$; the established Dirichlet GRH controls the former. Constructing the modular form and proving these identities do not resolve GRH for the new factor, general Hecke/Dedekind/Artin GRH, simplicity of zeros, or the independent human-proof problem.
