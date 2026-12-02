# I.1 Local Coefficient Bounds at Inert Primes

The [small-prime splitting criterion in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-small-prime-splitting) explains how 11 can remain inert at auxiliary modulus 1680. The local coefficient step in the compact formal-parameter construction isolates the role of the prime in the weaker power-series assumptions.

::: {.theorem #thm-ou-ch03-inert-theta-coefficients title="Coefficient bounds for the inert exponent" lean="D5/S3/Zeros/GRH/New/Curve/FormalParameterInertCoefficient.norm_coeff_le_of_deriv_inert_coefficient"}
Let $p\ge5$ be prime, $Q=p^2-1$ and $P=\varpi^Q$ for $\varpi\in\mathbb C_p$ with $\|P\|^2=p^{-2}$. Let $m,n,Z,\mu$ be formal power series over $\mathbb C_p$. Suppose all coefficients of $n'$ and $Z'$ have norm at most $1$, $m'=nZ'$, and the coefficient of $Z$ in degree $j+1$ vanishes for each $j\in\mathbb N$ with $Q\nmid j$. Write $\widetilde m$ for the part of $m$ in degrees congruent to $p+1$ modulo $Q$ and set $\mu(X)=(\varpi^{p+1}/p)^{-1}\widetilde m(\varpi X)$. With $\mu_k=[X^k]\mu$, the coefficients $\mu_{p+1}$ and $\mu_{p+p^2}$ have norm at most $1$. Every coefficient of the following series also has norm at most $1$.

$$
P^{-1}\bigl(\mu-\mu_{p+1}X^{p+1}-\mu_{p+p^2}X^{p+p^2}\bigr)
$$
:::

::: proof
In degree $k=p+1+QI$, the rescaling contributes $pP^I$. The surviving convolution terms use degree $QJ$ from $Z'$ and degree $i=p+Q(I-J)$ from $n$, where $0\le J\le I$. The two derivative denominators are $k$ and $i$. Their valuations sum to at most $I+1$ for $I=0,1$ and at most $I$ for $I\ge2$. For $I\ge6$ both indices are below $p^{\lfloor I/2\rfloor+1}$. The bound follows by induction in steps of two and by divisibility checks at the smaller indices. The ultrametric inequality transfers the termwise bound to the coefficient and leaves one factor of $P$ in the terms with $I\ge2$. The full proof is checked by the Lean kernel.
:::

At $p=3$, the same hypotheses yield a counterexample (hand derivation). Choose $\varpi^8=3$ and set $Z=X^9/9$, $n=X^{27}/27$ and $m=X^{36}/(27\cdot36)$. Then $Z'=X^8$, $n'=X^{26}$ and $m'=nZ'$. The residue test retains degree $36$ and rescaling gives $\mu=X^{36}/4$. The two leading terms vanish, and the divided remainder has degree-$36$ coefficient $1/12$ of norm $3$. Its input coefficient $[X^9]Z=1/9$ is outside the compact theorem's stronger normalization $[X^9]Z=-1/3$.

## The compact formal parameter and the common translate factorization {#sec-ou-appb-inert-normal-form}

The upper coefficient estimates leave one factor of the scale in the remainder. Constructing the exponential normal form also requires a lower bound for the same leading term and a factorization for all the translates.

::: {.theorem #thm-ou-appb-inert-normal-form title="The compact theta normal form at inert primes" lean="D5/S3/Zeros/GRH/New/Curve/FormalParameterInertNormalForm.exists_formal_parameter_inert"}
Let $d\equiv7\pmod8$ be prime, $K=\mathbb Q(\sqrt{-d})$, and $\omega=(1+\sqrt{-d})/2$. Let $C$ be compact CM data with a period lattice $\Lambda$ stable under the ring of integers of $K$ and a marked point $t$ of order $2$ in $\mathbb C/\Lambda$. Assume $\omega t,\overline\omega t\notin\Lambda$ and the normalizations $g_2=12\wp(t)^2-4$ and $a_1^2=12\wp(t)$. Fix an embedding $\iota_p:\mathbb C\to\mathbb C_p$ at a prime $p\ge5$, assume $\chi_K(d,p)=-1$, and put $q=p^2$. Write $\mathcal O$ for the valuation ring of $\mathbb C_p$. There are $\varpi\in\mathbb C_p$, $\pi\in\mathcal O$ and $S,E\in\mathcal O[[X]]$ with $\|\varpi\|=p^{-1/(q-1)}$, $\|\pi\|=p^{-1}$, $S(0)=0$ and $S-S^q=X+\pi E$. The same $S$ is realized by a series $T$ in the $\phi$-series ring of $C$, with $T(\varpi X)=\varpi S(X)$.

There are $u_0,u_1,u_2\in\mathcal O$ and $R\in\mathcal O[[X]]$ with $u_0=0$ and $\|u_1\|=1$. Put $\psi=u_0X^2+u_1S^{p+1}+u_2S^{p+q}+\pi R$. Then $\psi(0)=0$. For every natural $n$ coprime to $p$, there are $N,\kappa\in\mathbb C_p$ with $\|N\|=1$ and $\|\kappa\|=p^{1-1/(p-1)}$. For every complex $y$ with $ny\in C.\Lambda$, there is $V\in\mathcal O[[X]]$ such that the formal Taylor series of the degree-one twisted translate of the normalized theta function attached to $C$, with coefficients mapped through $\iota_p$, evaluated at $\varpi X$ equals the formal series $\exp(\kappa\psi)V$ evaluated at $NX$.
:::

::: proof
Take the part $T$ of the $p$-adic Taylor series of $\phi(X)=(\wp'(X+t)-a_1(\wp(X+t)-\wp(t)))/2$ in degrees congruent to $1$ modulo $q-1$. Let $Z$ be the substitution inverse of $T$. Choose a root $\varpi$ of $\varpi^{q-1}=-1/[X^q]Z$ and set $S(X)=T(\varpi X)/\varpi$. The local estimates control the two retained coefficients and the divided remainder. The second derivative of the logarithmic series identifies the leading normalized exponent coefficient with the degree $p-1$ coefficient of the translated Weierstrass function divided by the unit $p+1$. The lower bound for that norm and the local upper bound give $\|u_1\|=1$. The product identity for the translates then gives a factorization with the same $\psi$ for each admissible $y$. The full proof is checked by the Lean kernel.
:::

For $d=839$ with CM data satisfying the stated normalizations, the two theorems give the coefficient bounds and the compact normal form at the inert prime $11$, including the unit first coefficient.

## Frobenius on the whole ring at an inert prime

::: {.theorem #thm-ou-appb-inert-frobenius title="Frobenius congruence on the integers of a cyclotomic compositum" lean="D5/S3/Zeros/GRH/New/Data/InertCyclotomicFrobenius.exists_partner_frobenius"}
Let $d\equiv7\pmod8$ be prime, $K=\mathbb Q(\sqrt{-d})$, $N>0$ with $\gcd(N,d)=1$, and $E=K(\zeta_N)$ for a primitive $N$th root of unity $\zeta_N$. Let $p$ be an odd prime inert in $K$ and coprime to $N$. For every odd natural number $e$ there is a $K$-automorphism $\sigma$ with $\sigma(\zeta_N)=\zeta_N^{-p^e}$. The same $\sigma$ satisfies

$$
f(\sigma(\overline a))=f(a)^{p^e}
$$

for every commutative ring $R$ of characteristic $p$, every unital ring map $f:\mathcal O_E\to R$, and every $a\in\mathcal O_E$.
:::

::: proof
The derivative of the cyclotomic polynomial at $\zeta_N$ divides $N$. The quadratic different is generated by $\sqrt{-d}$, which divides $d$ in the integers of the compositum. The mapped differents are coprime, giving $\zeta_N$ and $(1+\sqrt{-d})/2$ as generators of $\mathcal O_E$. Conjugation inverts $\zeta_N$. The inertia condition makes odd iterates of Frobenius act by conjugation on the quadratic generator. The two ring maps agree on both generators, hence on the whole ring of integers. The full proof is checked by the Lean kernel.
:::

### From one integral element to the tight-frame pairing

The whole-ring congruence can be applied entry by entry to a tight frame. Clearing the denominators with the cyclotomic derivative lets us reduce the Hermitian Gram identity and determine which rows pair under Frobenius.

::: {.theorem #thm-ou-appb-inert-tight-frame title="Integral tight-frame rows and their Frobenius pairing" lean="D5/S3/Zeros/GRH/New/Curve/InertTightFrame.exists_rows_frobenius"}
Keep $K,E,N,p$ as above and fix a $p$-adic embedding $\iota_p$. Let $w_i\in E$ be a finite family such that $\alpha^{-1}w_i$ is an integral finite adele. The component of $\alpha^{-1}$ is the cyclotomic derivative $\Phi_N'(\zeta_N)$ at each finite place containing $(1+\sqrt{-d})/2$ and $1$ elsewhere. Suppose the weighted Gram sum $\sum_i m_i u(w_i)\overline{v(w_i)}$ is $M$ when $u=v$ and zero otherwise, for complex embeddings $u,v$ extending the fixed embedding of $K$. The weights $m_i$ and the frame constant $M$ are natural numbers.

For every element $\beta$ of the $p$-adic valuation ring, all entries $z_{v,i}=\beta\iota_p(\overline{v(w_i)})$ lie in that ring. For every odd natural $e$, there is a $K$-automorphism $\sigma$ sending $\zeta_N$ to $\zeta_N^{-p^e}$ such that every unital homomorphism $g$ from the valuation ring to a commutative ring of characteristic $p$ satisfies

$$
\sum_i m_i g(z_{u,i})^{p^e}g(z_{v,i})=
\begin{cases}
g(\beta)^{p^e+1} M, & v=u\circ\sigma,\\
0, & v\ne u\circ\sigma .
\end{cases}
$$

:::

::: proof
The components of $N\alpha$ are $N/\Phi_N'(\zeta_N)$ at the selected places and $N$ elsewhere. The derivative divides $N$, so both $N\alpha$ and $\alpha^{-1}w_i$ are integral, as is their product $Nw_i$. Since $N$ is prime to $p$ it is a unit in the valuation ring, giving the integrality of the rows. Apply the whole-ring congruence to $\overline{Nw_i}$. The Frobenius iterate gives the value at the partner embedding, and $g(N)^{p^e}=g(N)$ permits cancellation of the factors introduced in clearing denominators. The remaining weighted sum is the Gram sum at $u\circ\sigma,v$.
:::

For $d=839$, $p=11$ and $N=1680\,3^{\lfloor\log_3 s\rfloor+5}2^s$, all prime factors of $N$ lie in $\{2,3,5,7\}$, so $N$ is coprime to both $839$ and $11$. Here $s$ is a natural number and the logarithm term is taken as $0$ at $s=0$. The pairing applies at every layer.

**PROVED / CERT.** Normalize the valuation by $v_p(p)=1$ so $v_p(\kappa)=-1+1/(p-1)$. For every integer $k\ge1$, if integral zero-constant exponents $\Psi$ and $P_k$ agree modulo $p^k$, the ratio of their exponentials after scaling by $\kappa$ has nonconstant coefficients of valuation at least $k-1+1/(p-1)$. A unit coefficient in the lowest nonzero homogeneous degree of $(\Psi-P_k)/p^k$ attains the bound. This higher-depth comparison uses the input congruence and applies on any coefficient ring carrying the indicated valuation. [#3828](https://github.com/the-omega-institute/trureturing-books/issues/3828#issuecomment-7259925684)

**PROVED / CERT.** In the higher-depth comparison, the prefactor of $\Delta^j$, with $\Delta=(\Psi-P_k)/p^k$, has valuation $j(k-1)+s_p(j)/(p-1)$, where $s_p(j)$ is the base-$p$ digit sum. In a given degree, take the least value over powers supported in that degree. For $k=1$ the universal minimizing powers are exactly $j=p^a$, and for $k\ge2$ only $j=1$ minimizes. A unit contribution at a unique minimizing power attains the bound. With tied powers, equality is determined by the sum of their leading residues. [#5737](https://github.com/the-omega-institute/trureturing-books/issues/5737#issuecomment-7341885348)

The local weighted product of translates has the form $\exp(\kappa\Psi_0)\mathcal V$ with $\mathcal V$ integral. The two first paired degrees are $p+1$ and $p+p^2$, with coefficients proportional to $u_1$ and $u_1+u_2$, respectively. The first $\sigma_3$ partner occurs in degree $p^3+1$. More generally the partner at a pair of depths with Frobenius exponents $A=2a+1$ and $B=2b$ is $\sigma_1^{|A-B|}$, applied from the larger power to the smaller one. The $\pi$-divisible exponent remainder is absorbed in the integral factor by the factorial valuation. On the local integer algebra Frobenius is a lattice automorphism, and multiplication by $p$ on degree-$D$ jets in $r$ variables has $p$-adic lattice index exponent $2\varphi(N)\binom{D+r}{r}$ (where $[E:\mathbb Q]=2\varphi(N)$). Identifying a global marked-prime operator requires further input. [#3721](https://github.com/the-omega-institute/trureturing-books/issues/3721#issuecomment-7258278118)

**PROVED / CERT.** On this tower the global automorphism $\tau_{\mathrm{glob}}$ given by $\sqrt{-839}\mapsto-\sqrt{-839}$ and $\zeta_{N_s}\mapsto\zeta_{N_s}^{11}$ uniquely lifts residue Frobenius on all $192$ factors (of common residue degree $f_s$) and permutes the canonical cyclotomic frame generators. For an integer $a\ge0$, a coefficientwise scalar or semilinear operator has exact global image ideal $\mathfrak P^a$ (with zero valuations at every other finite prime) precisely when $[\mathfrak P]^a=1$. Its jet index exponent at that prime is $af_s\binom{D+r}{r}$, whereas multiplication by $11^a$ on all factors gives $192af_s\binom{D+r}{r}$. These image conditions specify local valuations. [#3828](https://github.com/the-omega-institute/trureturing-books/issues/3828#issuecomment-7259925684)

**PROVED / CERT.** For $d=839$, the ideal class group of the imaginary quadratic base field is cyclic of order $33$, generated by either prime above $2$. In every cyclotomic layer the residue degree at $11$ is $f_s=2^{s+2}3^{\lfloor\log_3 s\rfloor+5}$, with the established convention at $s=0$. Norms to the split imaginary quadratic subfields force $32760/\gcd(32760,f_s)$ to divide the marked-prime class order. The resulting divisor is $910$ at $s=0$ and $455$ for $s\ge1$. Consequently the marked ideal is nonprincipal at every layer. [#5737](https://github.com/the-omega-institute/trureturing-books/issues/5737#issuecomment-7341885348)
