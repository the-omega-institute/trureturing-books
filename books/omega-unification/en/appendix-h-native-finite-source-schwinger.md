# Finite native sources and the common-metric free Schwinger limit {#sec-ou-apph-native-finite-source-schwinger}

The question is whether the original finite source law reaches the common-metric free Schwinger functional under simultaneous removal of the lattice spacing and decompactification. This note proves that implication for cubes with every common nontrivial spin character, connecting the [Fourier endpoint theorem](appendix-h-native-free-schwinger.md#sec-ou-apph-native-free-schwinger) to the actual finite sources. The sampling estimate uses the rational locations of the three poles and the half-integer spin shifts. It requires neither divisibility of the side length by five nor an additional rate condition.

## 1. Statement, exact data, and test convention

Put $J=\mathbf1\mathbf1^t$ on $\mathbb R^4$ and

$$
 A=I-\frac{1-1/\sqrt5}{4}J,\qquad B=A^{-1}=A(I+J),\qquad
 d=\det A=1/\sqrt5 .
 \tag{1}
$$

Thus $A^2=g=I-J/5$ and $B^2=g^{-1}=I+J$. With the usual Pauli matrices $X,Y,Z$, use exactly

$$
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 =(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\qquad
 \chi=\gamma_1\gamma_2\gamma_3\gamma_4=\operatorname{diag}(-1,1,1,-1),
 \quad Q=(1+\chi)/2,\quad S=1-Q .
 \tag{2}
$$

Write $\gamma(w)=\sum_i\gamma_iw_i$, $v_i=\gamma(Ae_i)$ for $i\le4$, and $v_5=-\sum_{i\le4}v_i$. Keep

$$
 E=D_5^*\oplus\Lambda^2D_5\oplus\mathbf1,\qquad
 D_5=\mathbb C^3\oplus\mathbb C^2,\qquad \dim E=16.
 \tag{3}
$$

At identity links the symbol acts as the identity on $E$. Exterior coordinates, coefficient extraction, and determinant wedges use the original species order
$(Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c)$, of dimensions
$(6,3,3,2,1,1)$, ordered coordinate and induced wedge bases, and lexicographic sites. The displayed summand presentation in (3) does not replace that order.

For $N\in\mathbb N_{>0}$, take $\Gamma_N=\mathbb Z^4/N\mathbb Z^4$ and a common character

$$
 \eta_N(Nm)=\prod_{i=1}^4\sigma_i^{m_i},\qquad
 \sigma_i\in\{1,-1\},\qquad (\sigma_1,\ldots,\sigma_4)\ne(1,1,1,1).
 \tag{4}
$$

The four coordinate translations contain every character seam, and $T_5=(T_1T_2T_3T_4)^*$. The unchanged ordered five-step data are

$$
 H=\frac{61}{40}\chi+\sum_{j=1}^5
 \left(\frac{\chi(v_j-I)}2T_j+\mathrm{h.c.}\right),\quad
 \varepsilon=\operatorname{sign}H,\quad P=(1+\varepsilon)/2,\quad
 D=1+\chi\varepsilon,\quad D_L=q^*Dp=2q^*p .
 \tag{5}
$$

Here $p,q$ are orthonormal frames of $P,Q$. Actual fields are
$\psi=pc,\ \bar\psi=\bar c q^*$, and the determinant line is
$L_{\Gamma,\eta}=\det Q\otimes(\det P)^*$, with $\det0=\mathbb C$.

Set

$$
 t_0=0,\quad t_\pm=\pm2\pi/5,\quad \theta_r=t_r\mathbf1,\quad
 c_r=\cos t_r,\quad \mu_r=5c_r-61/40,\quad R_r=\mu_r/c_r>0 .
 \tag{6}
$$

In particular $c_0=1,\mu_0=139/40$, while
$c_\pm=(\sqrt5-1)/4,\ \mu_\pm=(50\sqrt5-111)/40>0$.
For every taste use the same position and volume,

$$
 x_a(n)=aAn,\qquad v_a=da^4,\qquad \lambda_r=(dR_r)^{-1/2}.
 \tag{7}
$$


Extend a finite column field to all sites by
$\psi(n+Nm)=\eta_N(Nm)\psi(n)$, and its row by
$\bar\psi(n+Nm)=\eta_N(Nm)^{-1}\bar\psi(n)$.
For Schwartz row and column profiles the insertions are literally the original formula

$$
 \Psi^N_{r,a}(f)=\lambda_ra^{-3/2}v_a
 \sum_{n\in\mathbb Z^4}e^{-i\theta_r\cdot n}f(aAn)\psi(n),\quad
 \overline\Psi^N_{r,a}(h)=\lambda_ra^{-3/2}v_a
 \sum_{n\in\mathbb Z^4}e^{i\theta_r\cdot n}\bar\psi(n)h(aAn).
 \tag{8}
$$

These are convergent linear combinations in a finite exterior algebra. Explicitly, for representatives $n\in\{0,\ldots,N-1\}^4$, their respective coefficients are the carriers $e^{-i\theta_r\cdot n}$ and $e^{i\theta_r\cdot n}$ times the corresponding sums

$$
 \sum_m \eta_N(Nm)e^{-i\theta_r\cdot Nm} f(aA(n+Nm)),\qquad
 \sum_m \eta_N(Nm)^{-1}e^{i\theta_r\cdot Nm} h(aA(n+Nm)).
 \tag{9}
$$

Thus the modulation need not itself be a quotient character. Equation (9), together with the representative carriers, specifies its periodization, with each carrier counted once and no implicit divisibility condition. Below, $({\cal P}^{\,r}f)(n)$ denotes the first sum in (9), and $({\cal P}^{\,r}h)(n)$ the second. Neither notation includes the representative carrier.

A joint degree-$k$ insertion means the following. Fix, in order, $k$ field types (column or row), tastes $r_i$, ambient spin indices, and internal indices. For a scalar joint test
$\Phi\in\mathcal S((\mathbb R^4)^k)$, replace the product of profiles in (8) by
$\Phi(aAn_1,\ldots,aAn_k)$, multiply by the corresponding $k$ carriers and $(\prod_i\lambda_{r_i})a^{-3k/2}v_a^k$, and sum over all $n_i\in\mathbb Z^4$, with the fields in that fixed order. This defines the character-compatible joint periodization even when $\Phi$ is not a product. General spin/internal tensor tests are finite sums of these component insertions.

::: {.theorem #thm-ou-apph-native-finite-source-schwinger title="Finite native sources and the common-metric free Schwinger limit" status="written-proof" proof="pf-ou-apph-native-finite-source-schwinger" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4678"}

For every sequence

$$
 a_j>0,\quad N_j\in\mathbb N_{>0},\qquad
 a_j\longrightarrow0,\qquad a_jN_j\longrightarrow\infty,
 \tag{10}
$$

and every sequence of characters (4), allowed to vary with $j$, the exact finite vacuum is nonzero for every $j$. The normalized functional $I_{N_j,\eta_j}(T)/I_{N_j,\eta_j}(1)$, with the raw law (11) below, converges on every fixed-degree joint insertion just defined to the normalized Gaussian functional with covariance

$$
 \omega_0(\Psi_r(x)\overline\Psi_s(y))
 =\delta_{rs}\left[
 S\int\frac{d^4p}{(2\pi)^4}e^{ip\cdot(x-y)}
 \frac{-i\gamma(p)}{|p|^2}Q\right]\otimes I_E.
 \tag{T}
$$

Same-type contractions are zero; reversed contractions have the fermionic minus sign, and all moments have the original Wick signs. For each degree there is a bound by finitely many joint Schwartz seminorms, uniform along every tail with $a\le1,\ aN\ge2\pi$. Consequently the convergence includes completed Schwartz tensor test spaces, all internal contractions, all three tastes and both field types. Every $Q$-column has vanishing limiting joint moments; rows outside $Q^*$ vanish exactly.

The limit is precisely the credited free endpoint of [F] below, with its one simplex metric and reflection positivity on the full limiting polynomial algebra. This theorem asserts neither finite-spacing reflection positivity nor any Q1--Q4 completion.

:::

::: {.proof #pf-ou-apph-native-finite-source-schwinger}

Sections 2--6 prove convergence of the entire Gaussian functional from the exact finite source law; Section 7 matches every dependency and boundary condition needed for the reflection-positivity theorem of [F].

## 2. The finite law, its orientation, and its singular boundary

The finite source conventions used here are [F, §2, (11)--(18)], which explicitly reproduce the original H.4 law. We give their needed algebra and boundary cases.
The momentum set is

$$
 {\cal K}_{\Gamma,\eta}=\{\theta\bmod2\pi\mathbb Z^4:
 e^{i\theta\cdot\lambda}=\eta(\lambda)\text{ for every }\lambda\in\Lambda\},
 \quad \Gamma=\mathbb Z^4/\Lambda.
$$

Its cardinality is $|\Gamma|$ and the unitary Fourier normalization is $|\Gamma|^{-1/2}$. For cubes (4), write
$\alpha_i=0$ if $\sigma_i=1$ and $\alpha_i=1/2$ if $\sigma_i=-1$. Then
${\cal K}_{N,\eta}=(2\pi/N)(\mathbb Z^4+\alpha)\bmod2\pi$.

At identity links put

$$
 \theta_5=-\sum_{i\le4}\theta_i\bmod2\pi,\quad
 b=61/40-\sum_{j=1}^5\cos\theta_j,\quad
 F=A((\sin\theta_i)_{i\le4}-\sin\theta_5\mathbf1),\quad
 \rho=(b^2+|F|^2)^{1/2}.
$$

Expansion of (5) gives $H(\theta)=\chi(b+i\gamma(F))$,
$H(\theta)^2=\rho^2I$, and $\operatorname{Tr}H(\theta)=0$.
For clarity the complete zero check is short. If $F=0$, all five sines agree. Choose their common sine representative $w\in[-\pi/2,\pi/2]$, with $k$ angles $\pi-w$ and the rest $w$. The angle-product constraint and cosine sum are
$(5-2k)w+k\pi=0\bmod2\pi$ and $(5-2k)\cos w$.
For $k\ge2$ the latter is at most $1$. For $k=1$, $w=\pm\pi/3$ and it is $3/2$. For $k=0$, $w=0,\pm2\pi/5$ are the only choices; their sums are $5$ and $5(\sqrt5-1)/4>61/40$. The endpoints $w=\pm\pi/2$ fail the angle constraint. Hence $b,F$ never vanish together, $\rho$ has a positive torus minimum, and there are two positive and two negative spin eigenvalues at every momentum. Thus $n=\dim P=\dim Q=32|\Gamma|$.

With the prescribed unit $s_{\Gamma,\eta}$ in the actual line and
$e_F=(\bigwedge q)\otimes(\bigwedge p)^\vee$, the law is

$$
 I_{\Gamma,\eta}(T)=\frac{e_F}{s_{\Gamma,\eta}}
 [c_1\cdots c_n\bar c_1\cdots\bar c_n]\,
 e^{-\bar cD_Lc}T(pc,\bar c q^*).
 \tag{11}
$$

It defines every polynomial insertion. If
$\xi=(c_1,\ldots,c_n,\bar c_1,\ldots,\bar c_n)$ and independent odd sources $s_i$ are placed on the left, their coefficient at $s_I^\uparrow$ is

$$
 \frac{e_F}{s_{\Gamma,\eta}}
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\xi_{I^c}^\uparrow]e^{-\bar cD_Lc}.
 \tag{12}
$$

Indeed expand $\prod_i(1+s_i\xi_i)$, move sources left, then concatenate the increasing complement and selected lists. The two operations give exactly the two signs in (12). No independent source is discarded.

When $D_L$ is invertible,

$$
 I_{\Gamma,\eta}(1)=\frac{e_F}{s_{\Gamma,\eta}}
 (-1)^{n(n-1)/2}\det D_L,\qquad
 \frac{I_{\Gamma,\eta}(e^{uc+\bar c v})}{I_{\Gamma,\eta}(1)}
 =e^{uD_L^{-1}v}.
 \tag{13}
$$

The extraction sign is $+1$ for $n=32|\Gamma|$. For one pair the extracted polynomial is $D+uv$; expansion over pairs or the determinant minor expansion proves (13). The ambient substitution is $u\mapsto up,\ v\mapsto q^*v$. Under $p\mapsto pU,\ q\mapsto qV$, coordinates change by
$c_{\rm old}=Uc_{\rm new},\ \bar c_{\rm old}=\bar c_{\rm new}V^*$. Extraction gains $\det U/\det V$; $e_F$ gains its inverse. This proves frame independence with the displayed relative-dual line, and retains any actual species-permutation sign on both sides. No positivity assumption on $e_F/s_{\Gamma,\eta}$ occurs; it cancels only in (13).

The overlap zeros are exactly $F=0,b<0$, namely the three $\theta_r$. Away from them $DP=QD=2QP$, and the inverse on actual projected fields is

$$
 C(\theta)=pD_L^{-1}q^*=D^{-1}Q
 =\left(\frac12-\frac{i\gamma(F)}{2(\rho+b)}\right)Q.
 \tag{14}
$$

The identity follows by multiplying the displayed inverse by $D=1+(b+i\gamma(F))/\rho$. At a heavy zero $F=0,b>0$, one has $\rho+b=2b>0$, so the full denominator in the fraction in (14) is $2(\rho+b)=4b>0$, and $C=Q/2$. Use (14) there. The canceled expression is valid only for $F\ne0$:

$$
 C=\frac12Q-\frac{i\gamma(F)(\rho-b)}{2|F|^2}Q.
 \tag{15}
$$

In particular $QC=Q/2$. Same-type contractions vanish and
$\omega(\bar\psi_\beta(y)\psi_\alpha(x))=-C_{\alpha\beta}(x-y)$.

At a sampled light center $P=S$; there are two null columns and two null rows per internal slot. The vacuum in (11) is then zero. The exact law remains (11)--(12), without normalization or inverse. In singular-value frames its density is
$\prod_{\ell=1}^{\operatorname{rank}D_L}(1-\tau_\ell\bar c_\ell c_\ell)$,
$\tau_\ell>0$. Every null column and null row must be inserted. For a positive pair either both variables are inserted or the displayed density supplies them. Extraction has the original ordering sign; the modulus of the coefficient inserting precisely the null variables is $\prod_\ell\tau_\ell$, with empty product one. The top source always survives. For any finite quotient and arbitrary common complex character the exact singularity criterion remains

$$
 e^{i\theta_r\cdot\lambda}=\eta(\lambda)\quad
 \text{for every }\lambda\in\Lambda
 \tag{16}
$$

for at least one $r$. This is a raw-law statement on the singular boundary, not a prescription for a normalized state there.

## 3. Spin exclusion and uniform sampled-pole estimates

For $r=0,+,-$, put $u_r=0,\frac15\mathbf1,-\frac15\mathbf1$, respectively, so $\theta_r=2\pi u_r$. A lifted displacement of a cube momentum from $\theta_r$ is
$(2\pi/N)(z+\alpha-Nu_r)$. Choose a coordinate with $\alpha_i=1/2$.
For $r=0$ its distance from an integer is $1/2$; for $r=\pm$ the distance of $1/2\mp N/5$ from an integer is one of $1/10,3/10,1/2$. Consequently

$$
 \operatorname{dist}_{\mathbb T^4}(\theta,\theta_r)\ge\frac{\pi}{5N}
 \quad(\theta\in{\cal K}_{N,\eta}).
 \tag{17}
$$

No light zero is sampled, for any positive integer $N$. Equations (13)--(14) prove nonzero vacuum on the full stated nontrivial-spin domain, including small $N$. A periodic cube, by contrast, always samples $\theta_0$, and also samples $\theta_\pm$ if $5\mid N$; its raw law remains as above.

The local calculation from [F, §3, (19)--(21)] can also be checked directly:

$$
 F(\theta_r+k)=c_rBk+O(|k|^2),\quad
 b(\theta_r+k)=-\mu_r+O(|k|^2),\quad
 C(\theta_r+k)=R_r\frac{-i\gamma(Bk)}{|Bk|^2}Q+O(1).
 \tag{18}
$$

Here $dF=c_rA(I+J)=c_rB,\ db=0$, and $\det dF=\sqrt5c_r^4>0$.
Take fixed disjoint small lifted neighborhoods $U_r$ with
$|F(\theta_r+k)|\ge c|k|$. In (15), the numerator error is $O(|k|^2)$, the quadratic denominator error is $O(|k|^3)$, and $\rho-b=2\mu_r+O(|k|^2)$, which proves the bounded remainder. On the compact complement (14) is smooth. Thus

$$
 \|C(\theta)\|\le K\left(1+\sum_r
 \operatorname{dist}(\theta,\theta_r)^{-1}\right).
 \tag{19}
$$


We record the discrete integration facts explicitly. For any fixed invertible real matrix $M$ and shifts satisfying
$\operatorname{dist}(\beta,\mathbb Z^4)\ge\delta>0$, set
$\mathcal G_h=hM(\mathbb Z^4+\beta)$. Uniformly over these shifts, $0<h\le1$, and $0<\epsilon\le1$,

$$
 h^4\sum_{\substack{p\in\mathcal G_h\\ |p|<\epsilon}}|p|^{-1}
 \le C\epsilon^3.
 \tag{20}
$$

Every point has $|p|\ge c_\delta h$, and the number with $|p|\le R$ is at most $C(1+R/h)^4$, by disjoint lattice cells of diameter $O(h)$. Split a ball into dyadic annuli down to $c_\delta h$. An annulus of outer radius $R\ge c_\delta h$ contributes at most $CR^3$ after multiplying its number of points by $h^4/R$. The geometric sum proves (20); if the ball is smaller than the nearest-point distance its sum is empty. The same counting on dyadic annuli outside $R\ge1$ proves, for $b>4$,

$$
 h^4\sum_{\mathcal G_h}|p|^{-1}(1+|p|)^{-b}\le C_b,\qquad
 h^4\sum_{|p|>R}|p|^{-1}(1+|p|)^{-b}\le C_bR^{3-b}.
 \tag{21}
$$

Without the factor $|p|^{-1}$, the full weighted sum is bounded and its tail is at most $C_bR^{4-b}$. All assertions hold for $M=B$; the constants absorb its fixed norm, inverse norm and determinant.

Applying the ball count on the original torus grid to each pole, with (17), gives

$$
 N^{-4}\sum_{\theta\in{\cal K}_{N,\eta}}\|C(\theta)\|\le K_0
 \quad\text{for every }N\ge1\text{ and every character (4)}.
 \tag{22}
$$

For mesh $2\pi/N\le1$ this is (20) on the fixed pole neighborhoods plus the bounded complement. The finitely many smaller positive $N$, with finitely many allowed spins and no zeros, are absorbed into the constant. This argument is an exact estimate, not a finite numerical test.

If $L=aN$, the physical grid near taste $r$ is part of

$$
 \mathcal G_{L,r}=\frac{2\pi}{L}B(\mathbb Z^4+\beta_{N,r}),\qquad
 \beta_{N,r}=\alpha-Nu_r\bmod\mathbb Z^4.
 \tag{23}
$$

Choose bounded representatives for $\beta$. Equation (17) says their distance from $\mathbb Z^4$ is at least $1/10$. The normalized momentum-cell weight is

$$
 w_L=\frac1{dL^4}
 =\frac{\det B}{(2\pi)^4}(2\pi/L)^4.
 \tag{24}
$$

Hence (20)--(21) hold with $w_L$ instead of $h^4$, uniformly once $L\ge2\pi$. In particular small balls have mass $O(\epsilon^3)$, independently of the relative rates of $a$ and $L$.

For later use these estimates also prove the required singular Riemann principle. For continuous compactly supported $f$, shifted cell quadrature with weight (24) tends to $\int f(p)d^4p/(2\pi)^4$, uniformly over bounded shifts: the error is bounded by the modulus of continuity at cell diameter $O(L^{-1})$, times a bounded enlarged support volume. For a continuous integrand off the origin bounded by $K|p|^{-1}(1+|p|)^{-b}$, remove a ball of radius $\epsilon$ and the region $|p|>R$ with smooth cutoffs. The errors in both the sum and integral are bounded by $C\epsilon^3+CR^{3-b}$, by (20)--(21) and their radial integral versions. The remaining compact quadrature converges. First let $L\to\infty$, then $\epsilon\to0$ and $R\to\infty$. The product version follows with the same proof: a union bound on the $m$ small-ball or tail events, and (21) on the other $m-1$ coordinates, bounds the removed mass by $C_m(\epsilon^3+R^{3-b})$. This proves a product singular quadrature theorem, even when every shift varies along the sequence.

## 4. Exact Fourier map for joint tests and its aliases

Use the convention

$$
 \widehat\Phi(q_1,\ldots,q_k)=
 \int e^{-i\sum_iq_i\cdot x_i}\Phi(x_1,\ldots,x_k)\,
 d^4x_1\cdots d^4x_k .
$$

The inverse measure in each variable is $d^4q_i/(2\pi)^4$.
Poisson summation in the original coordinates reads

$$
 v_a^k\sum_{n_1,\ldots,n_k\in\mathbb Z^4}
 \Phi(aAn_1,\ldots,aAn_k)e^{-i\sum_i\kappa_i\cdot n_i}
 =
 \sum_{\ell_1,\ldots,\ell_k\in\mathbb Z^4}
 \widehat\Phi\left(
 \frac{B(\kappa_1+2\pi\ell_1)}a,\ldots,
 \frac{B(\kappa_k+2\pi\ell_k)}a\right).
 \tag{25}
$$

Here $A^t=A,\ B^t=B$; the determinant $d^ka^{4k}$ is exactly $v_a^k$.
One direct proof is to periodize the transform in the $\kappa_i$ with periods $2\pi$. The Fourier coefficient at the tuple of integer sites is $v_a^k\Phi(aAn_1,\ldots,aAn_k)$, by the substitution $\kappa_i=aAq_i$ and Fourier inversion. Both the reciprocal series and its differentiated series converge absolutely by Schwartz decay. This proves (25) for correlated tests, not just products. Absolute convergence of the site sums and finite-field lifts in §1 follows from the same Schwartz decay, with dimension $4k$ and weight exponent greater than $4k$.

For explicit continuity estimates define

$$
 \mathfrak p_{k,H}(\Phi)=
 \max_{|\delta|\le H}\sup_{x\in\mathbb R^{4k}}
 (1+|x|)^H|\partial^\delta\Phi(x)|.
 \tag{26}
$$

For integer $K\ge0$ and $H\ge\max(kK,4k+1)$, integration by parts and integration of $(1+|x|)^{-H}$ give

$$
 |\widehat\Phi(q)|\le
 C_{k,K,H}\mathfrak p_{k,H}(\Phi)
 \prod_{i=1}^k(1+|q_i|)^{-K}.
 \tag{27}
$$

Indeed $\prod_i(1+|q_i|)^K\le C(1+|q|)^{kK}$; the latter weight is bounded by a finite sum of absolute coordinate monomials of degrees at most $kK$. Each $q^\delta\widehat\Phi$ is the transform of a derivative whose $L^1$ norm is bounded by (26). The same proof applied to $x^\delta\Phi$ controls any specified finite number of derivatives of $\widehat\Phi$ by increasing $H$.

Set

$$
 W_{a,K}(k)=\sum_{\ell\in\mathbb Z^4}
 \left(1+\left|\frac{B(k+2\pi\ell)}a\right|\right)^{-K}.
$$

For $0<a\le1$ it is uniformly bounded if $K>4$. If
$\operatorname{dist}_{\mathbb T^4}(k,0)\ge\delta>0$, it is $O(a^T)$ for any fixed $T$ provided $K>T+4$. To verify this, put $k$ in a bounded fundamental cell. All but finitely many lifts have size at least $c(1+|\ell|)$, while the remaining finitely many have size at least $c\delta$. Bound the summands by $C a^T(1+|\ell|)^{-K+T}$ and sum. Without separation the possibly small lift contributes at most $1$, and the other lifts have the same summable bound.

Choose the neighborhoods $U_r$ small enough that for their centered lifts $k$ and $\ell\ne0$,

$$
 |B(k+2\pi\ell)|\ge c(|Bk|+|\ell|).
 \tag{28}
$$

For example take $|k|<\delta_0<\pi/2$; then $|k+2\pi\ell|\ge c'(|k|+|\ell|)$, and apply the fixed upper and lower norm bounds for $B$. With $p=Bk/a$, (28) gives, for $b>4,T\ge0,K\ge b+T+5$,

$$
 \sum_{\ell\ne0}\left(1+\left|p+\frac{2\pi B\ell}a\right|\right)^{-K}
 \le C a^T(1+|p|)^{-b},\qquad
 W_{a,K}(k)\le C(1+|p|)^{-b}.
 \tag{29}
$$

For the first inequality separate the factors
$(1+|p|)^{-b}$ and $(1+|\ell|/a)^{-(K-b)}$; the latter sums to at most $C a^{K-b}\le C a^T$. A sign on $p$ changes the indexing of $\ell$, not the estimate.

These estimates have the following joint meaning. In a center pairing let its two endpoint momenta be $-p_j,p_j$. A joint reciprocal sum in (25) has arguments

$$
 q_i=\pm p_{j(i)}+2\pi B\ell_i/a,
 \tag{30}
$$

where $j(i)$ denotes its pair. Bound its transform by (27) and sum the product of bounds over all $\ell_i$. Equation (29) bounds this sum by

$$
 C\mathfrak p_{k,H}(\Phi)
 \prod_{j=1}^{k/2}(1+|p_j|)^{-b}.
 \tag{31}
$$

The contribution with at least one $\ell_i\ne0$ is bounded by the same expression times $C a^T$. To see this without a factorization assumption on $\Phi$, use (27), then the union bound on the $k$ events $\ell_i\ne0$, (29) for the selected event, and the full bound in (29) for every other endpoint. The factorization is of a numerical majorant, not of the test. Thus aliases tend to zero uniformly on compact sets and in all the weighted sums used below. One may take, at degree $k=2m$, $b=6,\ T=3m+2,\ K=3m+13$, and $H\ge\max(kK,4k+1)$; these are finite choices.

## 5. The finite Wick formula and the continuum limit for joint tests

Let $k=2m$. For an ordered field list, the finite Gaussian identity (13) expands its normalized moment as a sum over pair partitions. A pair with two columns or two rows has zero contraction. For every other pair, label its column endpoint $c_j$ and row endpoint $b_j$, independently of their positions in the ordered word. Its kernel is

$$
 N^{-4}\sum_{\theta_j\in{\cal K}_{N,\eta}}
 e^{i\theta_j\cdot(n_{c_j}-n_{b_j})}
 C_{\mathfrak a_{c_j}\mathfrak a_{b_j}}(\theta_j)
 \delta_{e_{c_j}e_{b_j}},
 \tag{32}
$$

where $\mathfrak a_i$ are spin indices and $e_i$ internal indices. Order the pairs by increasing column endpoint $c_j$, and define
$s_\pi=\operatorname{sgn}(c_1,b_1,\ldots,c_m,b_m)$, the sign of this permutation of the original word positions $1,\ldots,2m$. This includes the reversed-contraction minus whenever a row precedes its column. Swapping two whole pairs has even permutation sign, so the convention does not depend on how whole pairs are listed. Expanding (13), or applying (12) and moving each selected row next to its column, gives precisely this sign multiplying the product (32). No reordering of the species or wedge bases is involved.

Fix one such partition $\pi$. Write $\epsilon_i=+1$ for a column endpoint and $\epsilon_i=-1$ for a row endpoint. Combining (32), the original carriers (8), and (25) gives the exact joint contribution

$$
 \begin{split}
 {\cal M}^{\pi}_{a,N}(\Phi)
 ={}&s_\pi\left(\prod_{i=1}^{2m}\lambda_{r_i}\right)
 a^{-3m}N^{-4m}
 \sum_{\theta_1,\ldots,\theta_m\in{\cal K}_{N,\eta}}
 \left(\prod_{j=1}^m
 C_{\mathfrak a_{c_j}\mathfrak a_{b_j}}(\theta_j)
 \delta_{e_{c_j}e_{b_j}}\right)\\
 &\qquad\qquad\quad\times
 \sum_{\ell_1,\ldots,\ell_{2m}\in\mathbb Z^4}
 \widehat\Phi\left(
 \left(-\epsilon_i B(\theta_{j(i)}-\theta_{r_i})/a
       +2\pi B\ell_i/a\right)_{i=1}^{2m}\right).
 \end{split}
 \tag{33}
$$

Lifts of the $\theta_j$ in this formula do not matter because the reciprocal indices relabel. The normalization follows directly: the $2m$ source factors give $a^{-3m}v_a^{2m}$, the $m$ covariances give $N^{-4m}$, and (25) cancels $v_a^{2m}$. For product tests, (33) reduces to the familiar two-point expression with transforms $\widehat f(-p),\widehat h(p)$. For general tests it retains their full joint transform, with column argument $-p$ and row argument $+p$.

We first discard only contributions proved to vanish. In (33), bound the reciprocal sum using (27) by the product of the $2m$ functions $W_{a,K}(\theta_{j(i)}-\theta_{r_i})$. If any pair has distinct endpoint tastes $r\ne s$, at each $\theta_j$ at least one endpoint is separated by a fixed torus distance from its center. The separated $W$ is $O(a^T)$; all the other $W$'s are bounded. By (22), averaging the product of the $m$ covariance norms yields at most $K_0^m$. Therefore the whole pairing satisfies

$$
 |{\cal M}^{\pi}_{a,N}(\Phi)|
 \le C\mathfrak p_{2m,H}(\Phi)a^{T-3m}
 \longrightarrow0 .
 \tag{34}
$$

This bound is uniform in $N$ and in every allowed spin, and $T=3m+2$ suffices.

If every pair has equal endpoint tastes, denote that taste by $r_j$. Choose fixed smooth cutoffs $0\le\zeta_r\le1$, supported in $U_r$ and equal to one near $\theta_r$. Insert $\prod_j\zeta_{r_j}(\theta_j)$ in (33). Its removal error is again (34): expand $1-\prod_j\zeta_{r_j}$ as a finite telescoping sum; in each term one pair momentum lies a fixed distance from its own center, so its endpoint $W$ supplies the arbitrary power $a^T$. This includes the other poles, all heavy kinetic zeros, the ultraviolet complement, and sources with overlapping spacetime supports. These cutoffs are a proof decomposition of the exact formula, not altered observables.

For this center contribution put

$$
 \theta_j=\theta_{r_j}+aAp_j,\quad
 K_{a,r}(p)=\frac a{R_r}C(\theta_r+aAp),\quad
 K(p)=\frac{-i\gamma(p)}{|p|^2}Q.
 \tag{35}
$$

The grid is (23), restricted to $U_{r_j}$. The exact normalization in each pair is

$$
 \lambda_r^2a^{-3}N^{-4}
 =w_L\,\frac a{R_r}.
 \tag{36}
$$

This accounts for every determinant and measure: in continuum variables
$d^4\theta=da^4d^4p$, and (24) is the corresponding discrete Fourier weight.
By (18), uniformly on the center lift,

$$
 K_{a,r}(p)=K(p)+O(a),\qquad
 \|K_{a,r}(p)\|\le C|p|^{-1}.
 \tag{37}
$$

For the second inequality use $|p|\le C/a$ on the lift to absorb the bounded remainder times $a$. Each grid avoids $p=0$ by (17).

After (35)--(36), the center sum is product quadrature, with weights $\prod_jw_L$, of the joint expression

$$
 G_a(p_1,\ldots,p_m)=
 \left(\prod_j
 \zeta_{r_j}(\theta_{r_j}+aAp_j)
 [K_{a,r_j}(p_j)]_{\mathfrak a_{c_j}\mathfrak a_{b_j}}
 \delta_{e_{c_j}e_{b_j}}\right)
 \sum_{\ell_1,\ldots,\ell_{2m}}\widehat\Phi((q_i)_i),
 \tag{38}
$$

with $q_i$ as in (30), the column argument $-p_j$ and row argument $+p_j$. Extend $G_a$ by zero outside the lifted supports. Equations (31) and (37) give the bound

$$
 |G_a(p)|\le
 C\mathfrak p_{2m,H}(\Phi)
 \prod_{j=1}^m |p_j|^{-1}(1+|p_j|)^{-6}.
 \tag{39}
$$

On every compact set where $\epsilon\le|p_j|\le R$, (29), (37), and eventual equality $\zeta_r=1$ imply uniform convergence to

$$
 G_0(p)=
 \left(\prod_j
 [K(p_j)]_{\mathfrak a_{c_j}\mathfrak a_{b_j}}
 \delta_{e_{c_j}e_{b_j}}\right)
 \widehat\Phi((-\epsilon_ip_{j(i)})_i).
 \tag{40}
$$

The compact-set uniform convergence permits replacing $G_a$ by the fixed continuous $G_0$ in quadrature there: the total compact quadrature mass is bounded. Smooth cutoff quadrature of $G_0$ converges by §3. The removed union of small balls and tails is uniformly bounded by
$C\mathfrak p_{2m,H}(\Phi)(\epsilon^3+R^{-3})$, by the product version of (20)--(21); the same bound holds for the limiting integral. Thus

$$
 {\cal M}^{\pi}_{a,N}(\Phi)\longrightarrow
 s_\pi\int\prod_{j=1}^m\frac{d^4p_j}{(2\pi)^4}\,G_0(p).
 \tag{41}
$$

This is a varying-grid, varying-integrand argument, rather than an invocation of continuous dominated convergence on a fixed measure. It works with arbitrary simultaneous rates in (10): the compact error tends to zero with $a$, the grid error with $L=aN$, and the displayed tails are independent of both.

The formula on the right of (41) is precisely the pairing distribution from (T): inverse Fourier transformation puts $e^{ip_j(x_{c_j}-x_{b_j})}$ at each pair, which evaluates the joint transform at the arguments in (40). The projector $S$ in (T) is implicit in $K(p)$, since $\gamma(p)Q=S\gamma(p)Q$. The different-taste pairings vanish by (34). Summing the finitely many partitions proves all even moments, with their exact finite signs; all odd moments vanish already in (13). Degree zero is $1$ exactly. This proves identification with the entire normalized Gaussian functional, not just its covariance.

Equations (34), (39), and (21) also give explicitly

$$
 |{\cal M}_{a,N}^{(2m)}(\Phi)|
 +|{\cal M}_{0}^{(2m)}(\Phi)|
 \le C_m\mathfrak p_{2m,H}(\Phi),\qquad
 0<a\le1,\quad aN\ge2\pi,
 \tag{42}
$$

for the finite $H$ specified after (31), uniformly in all allowed spins. Summing spin, taste and internal components only multiplies the finite-degree constant. A contraction of internal indices is a finite linear map on these finite component spaces, so (41)--(42) pass through every such contraction, including ones within a polynomial. At identity links the Kronecker symbols in (32)--(40) retain every slot in $E$; cross-slot contractions vanish, and the sterile slot has the same nonzero continuum covariance as the others.

## 6. Contact terms, null fields, and completed tests

For any pair whose column is projected to $Q$, the exact center identity is

$$
 QK_{a,r}(p)=\frac a{2R_r}Q .
 \tag{43}
$$

Use (31) in that pair without its factor $|p_j|^{-1}$, and use (39) in the remaining pairs. The regular version of (21) bounds the selected pair's weighted sum, and the singular version bounds every other pair. Therefore the whole center contribution is bounded by
$C_m a\mathfrak p_{2m,H}(\Phi)$. Its complement is bounded by (34). This proves null convergence for every joint tensor containing a $Q$-column, including coincidence-sensitive smooth tests. Rows outside $Q^*$ vanish exactly because $\bar\psi=\bar c q^*$.

For a two-point test the same contact is visible before any limit: the finite kernel of $QC$ is the character delta $Q\delta_{\Gamma,\eta}/2$. Periodizing the original sources as (9) gives

$$
 \frac{\lambda_r\lambda_s a^{-3}v_a^2}{2}
 \sum_{n\in\Gamma_N}
 e^{-i(\theta_r-\theta_s)\cdot n}
 ({\cal P}^{\,r}f)(n)\,Q\,({\cal P}^{\,s}h)(n),
 \tag{44}
$$

Here the two $\mathcal P$'s are the respective sums in (9), without carriers; the product of representative carriers is displayed exactly once in (44). Equation (43) and the regular quadrature estimate prove its $O(a)$ bound on equal-taste center pieces; mixed or complementary pieces have (34). In particular, no finite contact was dropped in deriving the theorem. The full joint argument preceding (44), rather than a factorized position-space estimate, establishes all contact/null claims.

The theorem was proved directly for every $\Phi\in\mathcal S(\mathbb R^{4k})$, so it does not depend on extending a calculation made only for product profiles. To specify completions as well, finite sums of separated Schwartz tensors are dense in this topology. One elementary verification is to cut off a joint Schwartz function in all variables by product compact cutoffs and then approximate the resulting smooth compactly supported function by its multiple Fourier series on a product box whose interior contains its support. In each factor choose an additional smooth cutoff supported strictly inside that box and equal to one on the projection of the compact support. Multiply the corresponding separated Fourier exponentials by those cutoffs. The periodic function equals the original compact function on the box, and multiplication by the additional cutoffs leaves the latter unchanged. Integration by parts of arbitrarily high order makes the Fourier partial sums converge with every prescribed derivative; on the fixed compact support these control all weighted seminorms. The original cutoff approximations converge in every Schwartz seminorm by Schwartz decay. A diagonal choice proves density.

For clarity this also identifies the usual completed projective Schwartz tensor space with the joint Schwartz space used here. A projective seminorm is the infimum of sums of products of specified factor seminorms over representations by separated tensors. In the preceding Fourier construction the separated terms have projective seminorm bounded by a fixed polynomial in their Fourier indices, while their coefficients decay faster than every polynomial by integration by parts. Thus the Fourier series is absolutely summable in every prescribed projective seminorm.

Here is the control at infinity for that assertion. Choose a one-variable smooth dyadic partition $1=\sum_{j\ge0}\rho_j$, with $\rho_0$ supported in a fixed ball and, for $j\ge1$, $\rho_j$ supported where $c2^j\le |x|\le C2^j$ and $|\partial^\delta\rho_j|\le C_\delta2^{-j|\delta|}$. Use its product in the $k$ four-dimensional variables, and set $\Phi_{\mathbf j}=\Phi\prod_i\rho_{j_i}$. Rescale $x_i=2^{j_i}y_i$ and apply the fixed-box Fourier construction to the resulting compact function. Fix a factor seminorm in each variable, and choose an integration-by-parts order $q$ larger than the sum of their derivative orders plus $4k+1$. A Fourier coefficient indexed by $\mathbf n\in\mathbb Z^{4k}$ is then bounded by a constant times $(1+|\mathbf n|)^{-q}$ times the supremum of derivatives through order $q$ of the rescaled compact function. Derivatives of this function cost at most $2^{q\sum_i j_i}$. The separated cutoff exponentials after scaling back have the prescribed product seminorm bounded by
$C2^{D_0\sum_i j_i}(1+|\mathbf n|)^{D_1}$, for finite $D_0,D_1$ determined by those factor seminorms. Increase $q$ if necessary so that $q>D_1+4k$. Since at least one annular variable has size at least $c2^{\max_i j_i}$, Schwartz decay of order $s$, and the product rule for the cutoffs, bound the full coefficient-times-seminorm sum by

$$
 C\,\mathfrak p_{k,H'}(\Phi)\,
 2^{D\sum_i j_i-s\max_i j_i}
 \sum_{\mathbf n\in\mathbb Z^{4k}}(1+|\mathbf n|)^{-q+D_1},
 \tag{44a}
$$

where $D=q+D_0$, $H'\ge\max(q,s)$, and the all-zero $\mathbf j$ is covered by increasing $C$. Choose $s>Dk+2$. Because $\sum_i j_i\le k\max_i j_i$ and the number of tuples with maximum $J$ is at most $(J+1)^k$, the sum of (44a) over all $\mathbf j$ is finite and bounded by a finite joint Schwartz seminorm. This proves absolute convergence in the specified projective seminorm and continuity of the map from joint tests to the completion. For a separated test the product partition and Fourier construction converge to the original tensor in the factor seminorms, so this map sends it to its original tensor element. Conversely each joint seminorm of a product is bounded by a finite product of factor seminorms, giving a continuous map from the projective completion to joint tests. Their two compositions are the identity on algebraic tensors and then, by the proved density and continuity, on both spaces.

For either presentation of the completed space, (42) ensures the same finite and limiting moment functionals. More explicitly, if $\Phi_\ell$ are separated approximants, then the difference between the moments on $\Phi$ and $\Phi_\ell$ is at most $C_m\mathfrak p_{2m,H}(\Phi-\Phi_\ell)$, simultaneously for every $a,N$ in the tail and for the limit. Take the limit (10) first at fixed $\ell$, then let $\ell\to\infty$. This proves the completion assertion without interchanging an uncontrolled infinite tensor expansion with a lattice limit.

## 7. One geometry, endpoint positivity, and boundary support

The five vectors $Ae_j$ for $j\le4$ and $-A\mathbf1$ have Gram matrix $\delta_{ij}-1/5$, including the fifth vector. Thus the native metric is $g=A^2$, and $x=aAn$ is the same physical coordinate for every taste. The common reflection is

$$
 \nu=(e_1-e_2)/\sqrt2,\qquad t=\nu\cdot x,\qquad
 \vartheta x=x-2\nu(\nu\cdot x),\qquad \gamma_\nu=\gamma(\nu).
 \tag{45}
$$

It exchanges coordinates $1,2$, commutes with $A$, is an isometry of $g$, and fixes all $\theta_r$. Also $t(aAn)=a(n_1-n_2)/\sqrt2$. There is no taste-dependent time or metric. The two elementary reflections, with conjugation of scalar coefficients and reversal of products, are

$$
 \Theta\Psi_r(x)=-[\overline\Psi_r(\vartheta x)\gamma_\nu]^t,\qquad
 \Theta\overline\Psi_r(x)=-[\gamma_\nu\Psi_r(\vartheta x)]^t.
 \tag{46}
$$


The precise previously proved statement used here is [F, §1, theorem, (8)--(10), with proof in §§5--6]: the Gaussian functional with covariance (T), both field types, the fixed spin matrices (2), full $E$, all three independent tastes and the reflection (45)--(46) satisfies

$$
 \omega_0((\Theta F)F)\ge0
 \tag{47}
$$

for every positive-time Schwartz polynomial, including mixed types, arbitrary internal contractions, odd sectors and completed finite-degree joint test spaces. The field-normalization and measure hypotheses of that theorem match (1), (6)--(8), (24), (35)--(36) exactly. Equations (33)--(41) identify its entire Gaussian functional, including signs, rather than just an unordered two-point function. This is the point at which its positivity is used. The theorem in [F] is an infinite-volume Fourier-endpoint theorem, and supplies no sampled-source limit; the latter is the result of §§3--6 here.

To make the boundary and sign content of this reuse explicit, [F, (31)--(33)] derives the one-generator forms from

$$
 \int\frac{dp_t}{2\pi}e^{ip_tT}
 \frac{-i(\gamma_\nu p_t+\gamma(k))}{p_t^2+|k|^2}
 =
 \frac{e^{-|k||T|}}2
 \left(\operatorname{sgn}(T)\gamma_\nu-i\gamma(k)/|k|\right).
 \tag{48}
$$

Here $T\ne0$ and $k\in\nu^\perp$ with $|k|>0$. The set $k=0$ has measure zero and the original four-dimensional multiplier is locally integrable; the identity is used under the stated Schwartz smearings and introduces no singular time-plane tests. The matrices
$U(k)=i\gamma_\nu\gamma(k)/|k|$ satisfy $U^*=U,U^2=1,[U,\chi]=0$, and $M=(1+U)/2$ is positive. In the real-diagonal chiral bases (2) the column and row forms respectively have the positive matrix factors $[SMS]^t$ and $QMQ$. Their cross form is zero because reflection changes type and same-type contractions vanish. The two minus signs in (46) match the density $e^{-\bar cD_Lc}$ and the reversed contraction in (32). The reflection preserves the covariance and squares to one.

As verified in [F, (34)--(36)], finite Wick ordering makes the positive one-generator form sufficient also when there are internal contractions in either polynomial factor. In detail, for $b(u,v)=\omega_0(uv)$ let

$$
 {\cal D}(u_1\cdots u_n)=
 \sum_{i<j}(-1)^{j-i-1}b(u_i,u_j)
 u_1\cdots\widehat u_i\cdots\widehat u_j\cdots u_n,\qquad
 W=e^{-{\cal D}} .
 \tag{49}
$$

The exponent terminates at fixed degree, $W^{-1}=e^{\cal D}$, and both preserve positive-time support. The Gaussian functional is degree-zero extraction after $e^{\cal D}$. Reflection conjugates the contraction and reverses the word, so $W\Theta=\Theta W$. In the product of Wick-ordered factors, a specified nonempty set of within-factor pairs contributes a coefficient $(1-1)^q=0$. The remaining all-cross terms are

$$
 \omega_0\!\left(\Theta W(u_1\cdots u_n)\,
 W(v_1\cdots v_m)\right)
 =\begin{cases}
 \det[K(u_i,v_j)]_{i,j=1}^n,&n=m,\\
 0,&n\ne m ,
 \end{cases}
 \quad K(u,v)=\omega_0((\Theta u)v).
 \tag{50}
$$

The sign is positive because the reflected word is reversed: its reversal sign $(-1)^{n(n-1)/2}$ cancels the same all-cross Wick sign. Gram determinants are inner products of exterior powers of the positive one-generator space. Expand $W^{-1}F$ by degree in (50); its reflection norm is a sum of these nonnegative exterior-power norms, including degree zero. This is the credited full polynomial argument, with no restriction to a single field type or even particle number.

For closed-half support $t\ge0$, the result includes the boundary without adding time-plane distributions. A Schwartz profile supported in $t\ge0$ is flat on $t=0$. Multiply it by a smooth cutoff zero for $t\le\epsilon$ and one for $t\ge2\epsilon$. Every Schwartz seminorm of the difference tends to zero: each cutoff derivative has a factor $\epsilon^{-q}$, and Taylor's formula at the flat boundary bounds the corresponding profile derivatives by $C_Mt^M$ with arbitrarily large $M$. The constants can be chosen with arbitrary polynomial weights in the transverse variables, by the Schwartz bounds. Choosing $M>q$ proves the assertion.

For a joint degree-$k$ test supported in $t_i\ge0$ for every variable, use the product of these $k$ cutoffs. Expand its difference by a finite telescoping sum; each term is supported in $0\le t_i\le2\epsilon$ for at least one coordinate and has the preceding Taylor bound there. Bounds with derivatives in the other $k-1$ variables follow from the same joint Schwartz seminorms. Thus the convergence occurs in the full joint Schwartz topology. After this cutoff, multiply by large product compact cutoffs in all four physical coordinates of every variable to obtain a compact test supported strictly inside the product positive half-spaces. For its Fourier approximation, use a product box containing the compact support, and choose the extra factor cutoffs to equal one on its coordinate projections, with support inside the positive half-spaces and inside that box. The periodic Fourier series converges to the original compact function on the box, and multiplication by those cutoffs leaves that function unchanged. Thus it gives separated positive-time approximants, so (50) applies to each approximating polynomial. Reflection and multiplication of test tensors are continuous in their fixed degrees: conjugation and reflection preserve a finite set of Schwartz seminorms, and the seminorm of a tensor product is bounded by a product of factor seminorms. Thus approximating $F$ also approximates the degree-by-degree joint tests of $(\Theta F)F$; (42) passes (47) to every joint positive-time test, the closed boundary, and the completion.

Finally the moment-null ideal is respected. A $Q$-column is null by (43), and a row outside $Q^*$ is zero already at finite spacing. Since $\gamma_\nu Q=S\gamma_\nu$ and $\gamma_\nu S=Q\gamma_\nu$, (46) takes the former into a zero row component and the latter into a moment-null column. Therefore $\Theta$ descends through exactly those null fields, as in [F, §6]. Positivity applies to the actual limiting projected algebra. Finite characters need not be invariant under interchange of coordinates $1,2$; neither a finite reflection symmetry nor finite-spacing positivity was used to obtain this limit.

This completes the proof of the theorem.

:::

## 8. Sources, exact reuse, and scope

[F] Auric and Lexa, *A common-metric Schwinger limit of the original free projected native field*, in *Omega Unification*, source
[books/omega-unification/en/appendix-h-native-free-schwinger.md at revision d46839db665ce6107abb21c28fe8a287950fe3c1](https://github.com/the-omega-institute/trureturing-books/blob/d46839db665ce6107abb21c28fe8a287950fe3c1/books/omega-unification/en/appendix-h-native-free-schwinger.md).
The [complete endpoint proof in this edition](appendix-h-native-free-schwinger.md#sec-ou-apph-native-free-schwinger) is retained as well. Its §2 supplies the original finite raw source law, signs, orientation, inverse and singular saturation convention; §3 supplies the native centers, derivative and residues; §§5--6 supply the full limiting reflection-positivity theorem. Their needed statements and calculations are displayed above. Its §4 proves continuum convergence at the infinite-volume Fourier endpoint. That endpoint convergence is credited, and is not offered as proof of the new sampled-grid step. The proof of that step here is (17)--(44).

The underlying sources credited by [F] are retained: original H.4.1--2 and H.4.5 for all independent sources, the sixteen-slot order and the relative-dual determinant line; Chapter 7.2 and the integral native-family-index calculation for the existing three centers and their derivatives. No smooth-family index theorem, determinant-section theorem, current-locality theorem, integrated-vacuum result, or fixed-torus vacuum Hessian is being enlarged into a thermodynamic Schwinger theorem; those other results are not premises of this proof.

The result is a written free identity-link theorem. No Lean verification, numerical-search evidence, external novelty assertion, or interacting continuum result is claimed. At a singular sampled zero the normalized functional is undefined and the raw law (11)--(12), (16) is retained. On the stated nontrivial-spin domain, all finite vacua are nonzero, but their determinant phases are not asserted positive. No spin averaging occurs before or after normalization.

RH is unused. Q1 still requires a common action, gauge/heavy thresholds, absolute units and Higgs hierarchy. Q2 still requires the interacting positive local gauge-invariant chiral continuum measure, mirror decoupling, and physical generation selection. Q3 still requires the same-vacuum flavor, neutrino, proton and dimension-six conclusions. Q4 still requires Lorentzian helicity-two propagation, Newton normalization and dark energy. The full project's accounting is unchanged: 4/4 MODEL and 0/4 first principles.
