# Chapter 11 Pi-Free Factorial Haar Integration and Character Orthonormality

> *"On the real unit quaternion group, the surface area and the four half-integer Gamma factors contribute matching powers of $\pi$. Each even monomial has a normalized Haar moment given by a finite factorial ratio."*

On the signed real unit quaternion group $\mathrm{SU}(2)\cong S^3(\mathbb R)$, [Chapter 10](ch10-peter-weyl-rational-spin-shells.md) takes Fourier coefficients against the matrix entries of $D^j(q)$. The traces $\chi_j(q)=U_{2j}(c)$, with $c=\operatorname{Re}(q)$, form an orthonormal basis for square-integrable class functions under normalized Haar measure. At integer spin $j=n$ the character equals $E_n(\kappa)$ with $\kappa=c^2$. At $j=n+\tfrac12$ the character changes sign under $q\mapsto-q$, while its square is polynomial in $\kappa$. This chapter computes normalized Haar averages of polynomial signals, including the inner products of the integer-spin characters, by finite factorial formulas.

The Gaussian argument in §11.1 identifies normalized Haar moments on the real unit three-sphere with factorial ratios. In particular, $\mathbb E_{\mathrm{SU}(2)}[\kappa^k]=C_k/4^k$ for the $k$-th Catalan number $C_k$. The four Lean declarations below prove the rational moment recurrence, the first three characters’ Gram matrix, and the all-degree mean and inner-product identities using `Omega.IntRatio.Equivalent`. Their recorded axiom lists are `[]` on the strict backend and `[propext]` on the official backend.

---

## 11.1 The $\pi$-Free Three-Sphere Miracle: Why $\pi^2$ Cancels Identically in Dimension $3$ {#sec-ch11-pi-cancellation-miracle}

Let us first uncover the mechanism through the classical shadow of $\mathbb{R}^4$, and then rebuild the entire integration functional internally with zero axioms.

Consider the four-dimensional Gaussian moment integral on $\mathbb{R}^4$ (whose unit sphere is the three-sphere $S^3 = \{q = (w, x, y, z) \in \mathbb{R}^4 \mid w^2 + x^2 + y^2 + z^2 = 1\}$), for any natural numbers $a, b, c, d \in \mathbb{N}$ with $m := a + b + c + d$:

$$
I(a, b, c, d) \;:=\; \int_{\mathbb{R}^4} w^{2a} x^{2b} y^{2c} z^{2d}\,e^{-(w^2 + x^2 + y^2 + z^2)}\,dw\,dx\,dy\,dz.
$$

Evaluate this same integral in two coordinate systems, and the cancellation strikes before our eyes.

**Route 1: Cartesian separation of variables.** The integral factors into four independent one-dimensional even Gaussian integrals. For any $k \in \mathbb{N}$, substituting $u = t^2$ produces a half-integer Gamma value:

$$
\int_{-\infty}^{+\infty} t^{2k}\,e^{-t^2}\,dt \;=\; \Gamma\!\left(k + \frac{1}{2}\right) \;=\; \frac{(2k - 1)!!}{2^k}\,\Gamma\!\left(\frac{1}{2}\right) \;=\; \frac{(2k)!}{4^k\,k!}\,\sqrt{\pi}.
$$

Multiplying all four coordinate factors pairs the four copies of $\Gamma(\frac{1}{2}) = \sqrt{\pi}$ cleanly into an exact **square $\pi^2$**, leaving no square root behind:

$$
I(a, b, c, d) \;=\; \Gamma\!\left(\frac{1}{2}\right)^4 \cdot \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^{a+b+c+d}\,a!\,b!\,c!\,d!} \;=\; \pi^2 \cdot \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^m\,a!\,b!\,c!\,d!}.
$$

**Route 2: Four-dimensional spherical polar factorization.** Write $q = r\,\omega$ ($r > 0$, $\omega \in S^3$), so the volume element becomes $r^3\,dr\,d\sigma(\omega)$. Denote the surface area of $S^3$ by $\sigma(S^3) = \frac{2\pi^2}{\Gamma(2)} = 2\pi^2$ and the normalized Haar probability measure by $d\mu(\omega) = \frac{d\sigma(\omega)}{2\pi^2}$. Then

$$
I(a, b, c, d) \;=\; \left(\int_0^{\infty} r^{2m + 3}\,e^{-r^2}\,dr\right) \cdot \sigma(S^3) \cdot \mathbb{E}_{\mathrm{SU}(2)}\!\left[\frac{w^{2a} x^{2b} y^{2c} z^{2d}}{\lVert q\rVert^{2m}}\right].
$$

Setting $u = r^2$ ($r\,dr = \frac{1}{2}\,du$) turns the radial integral into a **pure integer factorial**:

$$
\int_0^{\infty} r^{2m + 3}\,e^{-r^2}\,dr \;=\; \frac{1}{2}\int_0^{\infty} u^{m + 1}\,e^{-u}\,du \;=\; \frac{1}{2}\,\Gamma(m + 2) \;=\; \frac{(m + 1)!}{2}.
$$

Multiplying by the surface area $\sigma(S^3) = 2\pi^2$ cancels the factors $2$ and $\frac{1}{2}$, leaving exactly $\pi^2\,(m + 1)!$. Equating the two evaluations gives

$$
\pi^2 \cdot \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^m\,a!\,b!\,c!\,d!} \;=\; \pi^2\,(m + 1)! \cdot \mathbb{E}_{\mathrm{SU}(2)}\!\left[\frac{w^{2a} x^{2b} y^{2c} z^{2d}}{\lVert q\rVert^{2m}}\right].
$$

Strike $\pi^2$ from both sides—and the single most liberating formula of rational harmonic analysis stands bare:

$$
\mathbb{E}_{\mathrm{SU}(2)}\!\left[\frac{w^{2a} x^{2b} y^{2c} z^{2d}}{\lVert q\rVert^{2m}}\right] \;\equiv\; \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^m\,a!\,b!\,c!\,d!\,(m + 1)!} \;\in\; \mathbb{Q}_+, \qquad m \;=\; a + b + c + d.
$$

For the classical real unit sphere $S^3\subset\mathbb R^4$ used here, two cancellations simplify the moment formula:

- **Compared with the circle $S^1$ ($n = 2$)**: While $\sigma(S^1) = 2\pi$ cancels $\Gamma(\frac{1}{2})^2 = \pi$ and leaves $m!$, $S^1$ is abelian—every irreducible representation is one-dimensional, incapable of carrying non-commutative three-dimensional curvature or spinor double covers.
- **Compared with the two-sphere $S^2$ ($n = 3$)**: Here $\Gamma(\frac{1}{2})^3 = \pi\sqrt{\pi}$ leaves an awkward half-integer radial denominator $\Gamma(m + \frac{3}{2})$; even more fundamentally, $\chi(S^2) = 2 \neq 0$ prevents $S^2$ from being a group at all, so neither a group-invariant Haar measure nor a Peter–Weyl character algebra exists on $S^2$.
- **Uniquely on the three-sphere $S^3 \cong \mathrm{Sp}(1)$ ($n = 4$)**: It is the **only non-abelian compact Lie-group sphere**, and its four coordinates match $\Gamma(\frac{1}{2})^4 = \pi^2$ squarely against $\sigma(S^3) = 2\pi^2$ while turning $\Gamma(m + 2)/\Gamma(2)$ directly into the pure integer factorial $(m + 1)!$.

::: {.remark #rem-ch11-shadow-vs-intrinsic title="The Classical Gaussian Derivation and the Intrinsic Factorial Definition (Literature Result and Algebraic Reconstruction)"}
Evaluating polynomial integrals over spheres by equating Cartesian and polar Gaussian integrals is a classic analytic trick (see G. B. Folland, *Amer. Math. Monthly* **108**(5), 446–448, 2001; literature result). Within zero-axiom `OmegaMath`, that derivation serves solely as a **shadow alignment check**: it explains to readers trained in real analysis why $\pi$ had to vanish. Inside the zero-axiom core itself, we never construct $\mathbb{R}$, $\pi$, or Lebesgue measure; instead, we adopt the factorial ratio directly as our intrinsic rational linear functional and verify its projective homogeneity invariance, normalization, symmetry, and orthonormality by pure finite arithmetic.
:::

---

## 11.2 Intrinsic Factorial Functional, Homogeneity Invariance, and Exact Moment Recurrence {#sec-ch11-intrinsic-functional-and-recurrence}

Apply this polynomial moment formula to the projective reading $P(q)/\lVert q\rVert^{2m}$, with $P$ homogeneous of degree $2m$ and rational coefficients. On the real unit sphere the denominator is one, so linearity reduces the Haar expectation to the moments of the monomials of $P$. The reading is independent of the nonzero homogeneous representative.

::: {.definition #def-ch11-pi-free-haar title="Pi-Free Factorial Haar Expectation Functional on the Three-Sphere"}
For any tuple of natural numbers $(p, q, r, s) \in \mathbb{N}^4$ with total degree $p + q + r + s = 2m$, define the rational linear functional $\mathbb{E}_{\mathrm{SU}(2)}$ on degree-zero homogeneous monomials $w^p x^q y^r z^s / \lVert q\rVert^{p+q+r+s}$ as follows:

1. If at least one exponent among $p, q, r, s$ is odd, define the expectation to be $0$ (reflecting independent sign-flip symmetry across all four coordinates);
2. If all exponents are even, $(p, q, r, s) = (2a, 2b, 2c, 2d)$ with $m = a + b + c + d$, define

   $$
   H(a, b, c, d) \;:=\; \mathbb{E}_{\mathrm{SU}(2)}\!\left[\frac{w^{2a} x^{2b} y^{2c} z^{2d}}{\lVert q\rVert^{2m}}\right] \;:=\; \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^m\,a!\,b!\,c!\,d!\,(m + 1)!} \;\in\; \mathbb{Q}_+,
   $$

   and extend by $\mathbb{Q}$-linearity to all homogeneous ratios with denominator $\lVert q\rVert^{2m}$.
:::

For this purely rational definition to be well-defined on projective rays, it must pass one sharp internal consistency test: rewriting a homogeneous ratio $P(q) / \lVert q\rVert^{2m}$ as $(w^2 + x^2 + y^2 + z^2)P(q) / \lVert q\rVert^{2m + 2}$ must leave the expectation strictly invariant.

Three lines of integer-factorial cancellation settle this without a single integral or limit. For any $(a, b, c, d) \in \mathbb{N}^4$ with $m = a + b + c + d$, incrementing $a$ by $1$ yields the exact ratio

$$
\frac{H(a + 1, b, c, d)}{H(a, b, c, d)} \;=\; \frac{(2a + 2)(2a + 1)}{4\,(a + 1)\,(m + 2)} \;=\; \frac{2a + 1}{2\,(m + 2)}.
$$

By symmetry across all four coordinates, summing the four incremented numerators gives

$$
\frac{H(a + 1, b, c, d) + H(a, b + 1, c, d) + H(a, b, c + 1, d) + H(a, b, c, d + 1)}{H(a, b, c, d)} \;=\; \frac{(2a + 1) + (2b + 1) + (2c + 1) + (2d + 1)}{2\,(m + 2)} \;=\; \frac{2m + 4}{2\,(m + 2)} \;\equiv\; 1.
$$

That single line is a gem of zero-axiom algebra: **without surface elements or polar Jacobians, the elementary sum $(2a + 1) + (2b + 1) + (2c + 1) + (2d + 1) = 2(m + 2)$ proves that $H(a, b, c, d)$ respects the sphere relation $w^2 + x^2 + y^2 + z^2 = \lVert q\rVert^2$ identically and is normalized by $H(0, 0, 0, 0) = 1$**. As an immediate sanity check on $(w^2 + x^2 + y^2 + z^2)^2$: since $H(2, 0, 0, 0) = \frac{4!}{4^2 \cdot 2! \cdot 3!} = \frac{1}{8}$ and $H(1, 1, 0, 0) = \frac{2! \cdot 2!}{4^2 \cdot 1! \cdot 1! \cdot 3!} = \frac{1}{24}$, the four quartic terms and twelve cross terms sum cleanly to $4 \times \frac{1}{8} + 12 \times \frac{1}{24} = \frac{1}{2} + \frac{1}{2} = 1$.

Specializing this step ratio to powers of the projective fidelity $\kappa = w^2 / \lVert q\rVert^2$ by setting $a = k$ and $b = c = d = 0$ ($m = k$), write $\mathbb{E}_{\mathrm{SU}(2)}[\kappa^k] = H(k, 0, 0, 0) = \frac{(2k)!}{4^k\,k!\,(k + 1)!}$ for the $k$-th $\pi$-free scalar moment (with base value $\mathbb{E}_{\mathrm{SU}(2)}[\kappa^0] = 1$ directly from the definition). The exact factorial ratio recurrence linking consecutive moments is proved for every $k \in \mathbb{N}$ on the strict backend of `OmegaInit` and `OmegaMath`:

::: {.theorem #thm-ch11-haar-kappa-moment-succ title="Factorial Recurrence for Pi-Free Three-Sphere Fidelity Moments" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.haarKappaMoment_succ"}
For $k\in\mathbb N$, `haarKappaMoment k` represents $(2k)!/(4^k k!(k+1)!)$ and `haarKappaStep k` represents $(2k+1)/(2(k+2))$. In `Omega.IntRatio.Equivalent` the recurrence is

$$
\operatorname{haarKappaMoment}(k+1)\;\equiv\;\operatorname{haarKappaMoment}(k)\cdot\operatorname{haarKappaStep}(k).
$$
:::

::: {.proof}
Expanding the left-hand side by factorial recursion gives numerator $(2k + 2)! = 2(k + 1)(2k + 1)(2k)!$ over the strictly positive denominator $4^{k + 1}(k + 1)!(k + 2)! = 4(k + 1)(k + 2)\cdot 4^k\,k!\,(k + 1)!$. Multiplying the two fractions on the right-hand side yields numerator $(2k)!(2k + 1)$ over the strictly positive denominator $2(k + 2)\cdot 4^k\,k!\,(k + 1)!$. Since $4(k + 1)(k + 2) = 2(k + 1)\cdot 2(k + 2)$, cross-multiplication in `Omega.IntRatio.Equivalent` produces identical natural-number products on both sides with zero real numbers and zero axioms. The full proof is checked by the Lean kernel.
:::

Moreover, the closed form unveils an unexpected combinatorial jewel:

$$
\mathbb{E}_{\mathrm{SU}(2)}\!\left[\kappa^k\right] \;=\; H(k, 0, 0, 0) \;=\; \frac{(2k)!}{4^k\,k!\,(k + 1)!} \;=\; \frac{1}{4^k}\,\frac{1}{k + 1}\binom{2k}{k} \;=\; \frac{C_k}{4^k},
$$

where $C_k = 1, 1, 2, 5, 14, 42, \dots$ is the **$k$-th Catalan number**. Viewed from the classical shadow, this is no coincidence: the Weyl conjugacy-class weight on $\mathrm{SU}(2)$ is $\frac{2}{\pi}\sin^2\phi\,d\phi$, which pushes forward to $c = \cos\phi \in [-1, 1]$ as the Wigner semicircle law $\frac{2}{\pi}\sqrt{1 - c^2}\,dc$, whose even moments are famously $C_k / 4^k$. Inside `OmegaMath`, however, neither semicircles nor $\pi$ ever enter; multiplying repeatedly by $\frac{2k + 1}{2(k + 2)}$ generates the entire rational moment table:

| Order $k$ | Catalan Number $C_k$ | Step Multiplier $\frac{2k - 1}{2(k + 1)}$ | Exact Rational Moment $\mathbb{E}_{\mathrm{SU}(2)}[\kappa^k] = C_k / 4^k$ |
| ---: | ---: | ---: | ---: |
| $0$ | $1$ | — | $1$ |
| $1$ | $1$ | $1/4$ | $1/4$ |
| $2$ | $2$ | $1/2$ | $1/8$ |
| $3$ | $5$ | $5/8$ | $5/64$ |
| $4$ | $14$ | $7/10$ | $7/128$ |
| $5$ | $42$ | $3/4$ | $21/512$ |

::: {.figure src="ch11-haar-shells"}
**The π-free moments give Haar orthonormality.** The cyan markers on the left give the five exact fractions. The right panel plots the three characters and shows their Haar inner products.
:::

---

## 11.3 Rational Orthonormality of Peter–Weyl Character Kernels {#sec-ch11-peter-weyl-orthonormality}

With the five exact rational moments $\mathbb{E}[\kappa^0] = 1$ through $\mathbb{E}[\kappa^4] = \frac{7}{128}$ generated from $\mathbb{E}[\kappa^0] = 1$ and [@thm-ch11-haar-kappa-moment-succ], the payoff is immediate. Without trigonometric product-to-sum identities, integration by parts, or any approximation to $\pi$, define the $\pi$-free rational spherical inner product on polynomials in $\kappa$ by

$$
\langle f, g\rangle_{\mathrm{SU}(2)} \;:=\; \operatorname{haarInner}(f, g) \;:=\; \mathbb{E}_{\mathrm{SU}(2)}\!\bigl[f(\kappa)\,g(\kappa)\bigr].
$$

Before ascending to the orthonormality theorem for even characters at all integer spins, begin with the most transparent low-degree anchor: on the strict backend of `OmegaInit` and `OmegaMath`, the first three even (integer-spin) Peter–Weyl character polynomials from [Chapter 10](ch10-peter-weyl-rational-spin-shells.md)—$\chi_0(\kappa) = 1$, $\chi_1(\kappa) = 4\kappa - 1$, and $\chi_2(\kappa) = 16\kappa^2 - 12\kappa + 1$—are certified to form an exact orthonormal system:

::: {.theorem #thm-ch11-peter-weyl-chi012-orthonormal title="Haar Orthonormality of the First Three Even Peter–Weyl Characters" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.peter_weyl_chi012_orthonormal"}
Write $H_{ij}=\operatorname{haarInner}(\chi_i,\chi_j)$ for the rational pairing of the coefficient lists $\chi_0,\chi_1,\chi_2$. Under `Omega.IntRatio.Equivalent` the six entries satisfy

$$
\begin{aligned}
H_{00} &\equiv 1, & H_{01} &\equiv 0, & H_{02} &\equiv 0, \\
H_{11} &\equiv 1, & H_{12} &\equiv 0, & H_{22} &\equiv 1.
\end{aligned}
$$
:::

::: {.proof}
Expand each of the six polynomial products $\chi_i(\kappa)\chi_j(\kappa)$ ($0 \le i \le j \le 2$) into integer-coefficient monomials of degree at most $4$, and contract linearly via `haarInner` against the five exact moments $1, \frac{1}{4}, \frac{1}{8}, \frac{5}{64}, \frac{7}{128}$ generated from $\mathbb{E}[\kappa^0] = 1$ and [@thm-ch11-haar-kappa-moment-succ] (displayed line by line in [@ex-ch11-orthonormality-hand-ledger]). Direct integer cross-multiplication in `Omega.IntRatio.Equivalent` reduces all three diagonal entries to $1$ and all three off-diagonal entries to $0$, with zero $\pi$, zero real numbers, and zero axioms. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-ch11-rational-five-node-completion title="Exact five-node rational quadrature on the squared-norm-seven sphere"}
**Written derivation (ARGUED).** Can a finite set of rational quaternions reproduce the Gram matrix for the first three integer-spin characters while retaining a prescribed point? On the sphere of squared norm $7$, write $w$ for the scalar coordinate and set $x=4w^2=28\kappa$. Write $v_7$ for the exponent of $7$ in a nonzero rational number. For a prescribed rational point with $v_7(w)\le0$, a rule allowing signed rational weights needs at least five nodes. The following four quaternions complete every such prescription, with the scalar coordinate listed first.

$$
\begin{gathered}
\frac{(70,23,17,13)}{29},\quad \frac{(77,43,37,31)}{38},\\
\frac{(14,25,23,15)}{15},\quad \frac{(35,31,29,19)}{22}.
\end{gathered}
$$

The five products $\chi_0^2,\chi_0\chi_1,\chi_0\chi_2,\chi_1\chi_2,\chi_2^2$ have degrees $0,1,2,3,4$, so matching the Gram matrix amounts to matching the five moments $L(X^k)=7^k C_k$, where $C_0,\ldots,C_4=1,1,2,5,14$. A rule with at most four nodes vanishes on the monic quartic whose roots are its node values of $x$, padded with zeros if needed. In the quartic’s Haar average, the term selecting no roots has valuation $5$. A term selecting a nonempty set $J$ of nonzero roots has valuation $4+\sum_{j\in J}(v_7(x_j)-1)$. The nonzero $x_j$ are squares and thus have even valuation, with at least one nonpositive valuation from the prescription. Selecting exactly the nonpositive-valuation roots gives the unique lowest valuation, at most $3$. The Haar average is therefore nonzero.

The four supplemental points have squared norm $7$, and their coordinates $x_i=49y_i$ satisfy $y_i\equiv1,4,9,16\pmod{49}$. The five node values are distinct. Integrating the Lagrange basis gives the rational weights $\lambda_i=L(\prod_{j\ne i}(X-x_j))/\prod_{j\ne i}(x_i-x_j)$. If the prescribed node has valuation $s=v_7(x)$, its weight numerator has valuation $5$ because dividing by $7^5$ leaves $2-5(1+4+9+16)\equiv6\pmod7$. Each supplemental numerator has valuation $s+3$ because its quartic has exactly one root of nonpositive valuation. The denominators have valuations $4s,s+6,s+6,s+7,s+7$, with the extra factor of $7$ from the difference of the final two $y_i$. The five nonzero weights have valuations $(5-4s,-3,-3,-4,-4)$. [Proof of the five-node construction and rational moment replay](https://github.com/the-omega-institute/trureturing-books/pull/3607#issuecomment-7254774548)
:::

The ledger below lays out all six polynomial contractions of [@thm-ch11-peter-weyl-chi012-orthonormal] term by term, together with the half-integer shell norms:

::: {.example #ex-ch11-orthonormality-hand-ledger title="Hand-Verified Rational Orthonormality Ledger for $\chi_0, \chi_1, \chi_2$ and Half-Integer Norms"}
Substituting $\mathbb{E}[\kappa^0] = 1,\; \mathbb{E}[\kappa^1] = \frac{1}{4},\; \mathbb{E}[\kappa^2] = \frac{1}{8},\; \mathbb{E}[\kappa^3] = \frac{5}{64},\; \mathbb{E}[\kappa^4] = \frac{7}{128}$ term by term:

1. **Monopole shell norm $\langle \chi_0, \chi_0\rangle$**:

   $$
   \langle \chi_0, \chi_0\rangle \;=\; \mathbb{E}[1] \;=\; 1.
   $$

2. **Orthogonality of $j = 0$ and $j = 1$ ($\langle \chi_0, \chi_1\rangle$)**:

   $$
   \langle \chi_0, \chi_1\rangle \;=\; \mathbb{E}[4\kappa - 1] \;=\; 4 \cdot \frac{1}{4} - 1 \;=\; 1 - 1 \;=\; 0.
   $$

3. **Orthogonality of $j = 0$ and $j = 2$ ($\langle \chi_0, \chi_2\rangle$)**:

   $$
   \langle \chi_0, \chi_2\rangle \;=\; \mathbb{E}[16\kappa^2 - 12\kappa + 1] \;=\; 16 \cdot \frac{1}{8} - 12 \cdot \frac{1}{4} + 1 \;=\; 2 - 3 + 1 \;=\; 0.
   $$

4. **Adjoint shell norm $\langle \chi_1, \chi_1\rangle$**: expanding $(4\kappa - 1)^2 = 16\kappa^2 - 8\kappa + 1$ gives

   $$
   \langle \chi_1, \chi_1\rangle \;=\; 16 \cdot \frac{1}{8} - 8 \cdot \frac{1}{4} + 1 \;=\; 2 - 2 + 1 \;=\; 1.
   $$

5. **Orthogonality of $j = 1$ and $j = 2$ ($\langle \chi_1, \chi_2\rangle$)**: expanding $(4\kappa - 1)(16\kappa^2 - 12\kappa + 1) = 64\kappa^3 - 64\kappa^2 + 16\kappa - 1$ gives

   $$
   \langle \chi_1, \chi_2\rangle \;=\; 64 \cdot \frac{5}{64} - 64 \cdot \frac{1}{8} + 16 \cdot \frac{1}{4} - 1 \;=\; 5 - 8 + 4 - 1 \;=\; 0.
   $$

6. **Quadrupole shell norm $\langle \chi_2, \chi_2\rangle$**: expanding $(16\kappa^2 - 12\kappa + 1)^2 = 256\kappa^4 - 384\kappa^3 + 176\kappa^2 - 24\kappa + 1$ gives

   $$
   \langle \chi_2, \chi_2\rangle \;=\; 256 \cdot \frac{7}{128} - 384 \cdot \frac{5}{64} + 176 \cdot \frac{1}{8} - 24 \cdot \frac{1}{4} + 1 \;=\; 14 - 30 + 22 - 6 + 1 \;=\; 1.
   $$

Every denominator cancels cleanly into integers! The Gram matrix of the first three integer-spin characters is identically the $3 \times 3$ identity matrix:

$$
\bigl(\langle \chi_i, \chi_j\rangle_{\mathrm{SU}(2)}\bigr)_{i, j \in \{0, 1, 2\}} \;=\; \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} \;=\; I_3.
$$

Half-integer shell norms check out just as effortlessly: $\mathbb{E}[\chi_{1/2}^2] = \mathbb{E}[4\kappa] = 4 \cdot \frac{1}{4} = 1$, and $\mathbb{E}[\chi_{3/2}^2] = \mathbb{E}[64\kappa^3 - 64\kappa^2 + 16\kappa] = 5 - 8 + 4 = 1$. Because every odd-degree monomial has zero expectation, every integer-spin character is automatically orthogonal to every half-integer character as well.
:::

::: {.example #ex-ch11-seven-adic-four-node-cutoff title="The four-node criterion for a prescribed quaternion"}
On the quaternion sphere of squared norm $7$, let $w$ be the scalar coordinate and put $x=4w^2=28\kappa$. To reproduce the first three integer-spin characters' Gram matrix with at most four nodes of nonzero weight, we can first test existence over the seven-adic field $\mathbb Q_7$. Extend the rational moment functional to $\mathbb Q_7$ and take the weights in that field. A prescribed quaternion belongs to such a rule exactly when $w\in7\mathbb Z_7$. In that case four nodes are necessary and sufficient.

Five character products of distinct degrees span the polynomials through degree four, so the node polynomial must have Haar mean zero. Write $L(x^k)=7^k C_k$ and pad the node polynomial to degree four with roots at zero if needed. In the expansion of $L(\prod_i(X-x_i))$, the empty subset contributes a term of valuation $5$. A nonempty subset $J$ contributes a term of valuation $4+\sum_{i\in J}(v_7(x_i)-1)$ whenever that term is nonzero. The nonzero $x_i$ are squares, so their valuations are even integers. If any $v_7(x_i)\le0$, selecting exactly those indices gives the unique term of lowest valuation, at most $3$. It survives the sum. Every node therefore satisfies $x_i\in49\mathbb Z_7$.

Conversely, put $y_i=x_i/49=(2w_i/7)^2$. The quartic's Haar mean multiplied by $7^3$ is
$$
F=2-5e_1+14e_2-49e_3+343e_4,
$$
where $e_j$ is elementary symmetric in the four $y_i$. Given $y_0$, take $y_1\equiv1\pmod7$ distinct from $y_0$ modulo $49$. For $y_0\bmod7$ equal to $0,1,2,4$, respectively, choose residues $(1,4),(2,2),(1,2),(4,4)$ for $(y_2,y_3)$. All four rows give $e_1\equiv6\pmod7$. The coefficient of $y_3$ in $F$ is a unit, so $F=0$ determines $y_3$ uniquely. Adding $7h$ to $y_2$ subtracts $7h$ from the forced $y_3$ modulo $49$. Each of the five possible pairwise collisions involving $y_2$ or $y_3$ excludes at most one digit $h\bmod7$. Thus we can make all four $y_i$ distinct modulo $49$.

The three supplemental $y_i$ have nonzero square residues modulo $7$, so they have square roots in $\mathbb Z_7$. The quaternion $(7\sqrt{y_i},6,4,\sqrt{-24-49y_i})/2$ realizes each supplemental node, with the last radicand congruent to $4$ modulo $7$. Taking Haar means of the four Lagrange basis polynomials makes the rule exact through degree three. Division by the support quartic extends this to degree four since $F=0$. As $L(y^k)=C_k/7^k$, the leading term of any monic cubic with roots in $\mathbb Z_7$ contributes $5/7^3$ to its Haar mean at the unique lowest valuation. Consequently all four weights are nonzero, and three nodes cannot suffice. For rational quaternions this gives a necessary condition for four-node exactness.
:::

::: {.example #ex-ch11-two-adic-five-node-completion title="Five rational nodes forced by a modulo-eight obstruction"}
Fix a rational quaternion of squared norm $7$ whose scalar coordinate $w$ is twice a fraction with odd numerator and odd denominator. Put $x=4w^2=28\kappa$. Any signed rational rule containing that quaternion needs at least five nodes to reproduce the Gram matrix of $\chi_0,\chi_1,\chi_2$. The same four supplemental quaternions work for every such prescription.

The five character products $\chi_0^2,\chi_0\chi_1,\chi_0\chi_2,\chi_1\chi_2,\chi_2^2$ have successive degrees zero through four. Their exactness is equivalent to matching the Haar moments $L(X^j)=7^j C_j$ in $X=28\kappa$, where $C_0,\ldots,C_4=1,1,2,5,14$. For any rational quaternion on this sphere, clear denominators in lowest terms. With an odd common denominator its $x$ is $0$ or $4$ modulo $8$. With an even common denominator, reduction of the norm equation modulo $4$ forces all four numerators odd by primitivity. Modulo $8$ the denominator is then twice an odd number, so $x$ is $1$ modulo $8$.

A rule on at most four distinct values must give Haar mean zero to the monic quartic vanishing at those values, with extra factors $X$ if needed. Its Haar mean is $33614-1715e_1+98e_2-7e_3+e_4$, with $e_j$ the elementary symmetric sums of its roots. Modulo $8$, let $k$ count the roots congruent to $1$ and let $u$ be the sum of the other root residues. Since the product of two residues from $\{0,4\}$ vanishes, the five expressions for $k=0,1,2,3,4$ are $6+5u,\ 3+7u,\ 2+2u,\ 4+7u,\ 3$. Only $k=3$ and $u=4$ gives zero. The prescribed $x$ has residue $0$, so four nodes are impossible.

Use the four supplemental quaternions

$$
(1,5,1,1)/2,\quad (1,2,1,1),\quad (3,3,3,1)/2,\quad (5,1,1,1)/2
$$

at $x=1,4,9,25$. For each node $x_i$ the weight is $L\bigl(\prod_{j\ne i}(X-x_j)\bigr)/\prod_{j\ne i}(x_i-x_j)$. Integrating the degree-four cardinal polynomials gives exactness. At the prescribed node the numerator is $-2096=-16\cdot131$ and the denominator has $2$-adic valuation $2$. At the node $4$ the numerator is $4$ modulo $8$ and the denominator has valuation $2$. At the odd nodes the numerators are $2$ modulo $8$ and the denominator valuations are $6,7,7$ in order $1,9,25$. Thus all weights are nonzero. In the order $x,1,4,9,25$ their valuations are $(2,-5,0,-6,-6)$.

For the prescription $(14,25,23,15)/15$, four nodes do suffice over $\mathbb Q_7$ for the same algebraic moment functional. In the variable $y=x/49$, use $16/225,1,15,5361/11525$. These are distinct modulo $49$, each has nonzero square residue modulo $7$, and their elementary symmetric sums satisfy $2-5e_1+14e_2-49e_3+343e_4=0$. For each supplemental $y$, the point $(7\sqrt y,6,4,\sqrt{-24-49y})/2$ exists over $\mathbb Q_7$ and has squared norm $7$. Integrate the cardinal cubics. The quartic identity extends exactness to degree four, and each weight numerator is nonzero because its leading moment $5/7^3$ has strictly lower $7$-adic valuation than its other terms.
:::

With the norm fixed, we can prescribe two nodes at once and ask when a four-node rule exists.

::: {.example #ex-ch11-two-adic-two-prescriptions title="Two prescribed nodes on the squared-norm-seven sphere"}
**Hand derivation.** Over $\mathbb Q_2$, take $w^2+a^2+b^2+c^2=7$ and put $x=4w^2=28\kappa$. Given two quaternions with distinct scalar squares, four distinct $x$ values containing both prescriptions reproduce the spin-$0,1,2$ Gram matrix with nonzero weights exactly when both scalar valuations belong to $\{-1,0\}$ and at least one is $-1$. We extend the rational polynomial functional linearly to $\mathbb Q_2$. The character products give a basis in degrees zero through four, so Gram exactness is equivalent to matching the moments $(1,7,98,1715,33614)$.

If a coordinate is nonintegral, scale all four coordinates by $2^m$, where $-m<0$ is the least valuation. The sum of their squares modulo four forces four units, and the sum is four modulo eight, so $m=1$ and $x\equiv1\pmod8$. For integral coordinates, an odd scalar gives $x\equiv4\pmod{32}$ and an even scalar gives $x\equiv0\pmod8$. Let $e_j$ be the elementary symmetric sums of the four support values. The moment functional $L$ must send their support polynomial to $33614-1715e_1+98e_2-7e_3+e_4=0$. If $k$ roots are one modulo eight and the others have residue sum $s$, the expression reduces for $k=0,1,2,3,4$ to $6+5s,3+7s,2+2s,4+7s,3$, respectively. The only admissible multiset is $\{1,1,1,4\}$. Fewer nodes are excluded as well, since padding the support polynomial to degree four with factors of $X$ introduces a zero residue.

For two allowed prescriptions $p,q$, set $R=(X-p)(X-q)$ and $(E,D,H)=(L(R),L(XR),L(X^2R))$. Fix a third node $t$. The equation $L(R(X-t)(X-u))=0$ gives $u=(H-Dt)/(D-Et)$. Choose $t$ so the first three values include one that is four modulo $32$ and two that are one modulo eight. The denominator is then two modulo four. The numerator minus the denominator is $L(R(X-t)(X-1))$. Replacing the even value by four and each odd value by one preserves the contraction modulo sixteen, since each change to an odd value is multiplied by an even cubic contraction. The resulting value $L((X-4)(X-1)^3)=22992$ is zero modulo sixteen, so $u\equiv1\pmod8$.

For two odd prescriptions, try $t=4,36,100$. The determinant $D^2-EH$ is two modulo eight, making the fractional-linear map injective. At most two trials send $u$ to a prescribed value. For one even prescription, try $t=1,9,17,25,33$. The determinant is four modulo eight. Each equation equating $t$ or $u$ with the odd prescription excludes at most one choice. The fixed-point equation $u=t$ excludes at most two more because $E$ is odd.

Every odd supplement $r$ lifts to $(\sqrt r,1,1,\sqrt{26-r})/2$. The even trials lift to $(w,2,1,\sqrt{2-w^2})$ for $w=1,3,5$, respectively. All required square roots exist because their radicands are one modulo eight. Apply $L$ to each cubic Lagrange basis polynomial to obtain its weight. The unnormalized numerators are one modulo four at the even node and two modulo four at the odd nodes, so all weights are nonzero. The vanishing support contraction extends cubic interpolation to quartic exactness. For example, prescriptions $1,9$ are completed by $4,7077/325$, while the pair $4,36$ precludes a four-node rule.
:::

The factorial moment functional sends the constant character to one and each positive-degree even character to zero. Section 11.1 identifies this rational evaluation with the normalized real Haar mean.

::: {.theorem #thm-ch11-haar-even-char-expectation title="All-Degree Pi-Free Haar Expectation of Even Characters" lean="D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation"}
For each $r\in\mathbb N$, `evenCharPoly r` is the coefficient list for $E_r$ from [@thm-ch10-even-char-product-sum]. The functional `haarKappaPoly` weights the coefficient of degree $k$ by `haarKappaMoment k`. With `zeroDelta r` equal to one at $r=0$ and zero otherwise, the declaration gives the following `Omega.IntRatio.Equivalent` identity.

$$
\operatorname{haarKappaPoly}(\operatorname{evenCharPoly}\;r)\;\equiv\;\operatorname{zeroDelta}(r).
$$
:::

::: {.proof}
Rather than stopping on the unshifted axis $j = 0$, the proof establishes simultaneously for every shift exponent $j \in \mathbb{N}$ and character degree $r \in \mathbb{N}$ the closed-form shifted mixed-moment table (`MomentTable.expected j r`):

$$
\operatorname{haarKappaPoly}\!\left(\kappa^j E_r\right) \;\equiv\; \operatorname{haarKappaMoment}(j) \cdot \frac{(2r + 1)\,\prod_{k = 0}^{r - 1}(j - k)}{\prod_{k = 0}^{r - 1}(j + k + 2)},
$$

where both empty products equal $1$ when $r = 0$. Two-step induction on $r$ (quantified over all $j$ simultaneously) closes directly: the base $r = 0$ is immediate, and $r = 1$ combines linearity of `haarKappaPoly` with the scalar moment recurrence [@thm-ch11-haar-kappa-moment-succ] to reduce $4\,\mathbb{E}[\kappa^{j+1}] - \mathbb{E}[\kappa^j]$ to $\mathbb{E}[\kappa^j]\cdot\frac{3j}{j+2}$; the inductive step inserts $E_{r+2}(\kappa) = (4\kappa - 2)E_{r+1}(\kappa) - E_r(\kappa)$ into the shifted integral, absorbs $4\,\mathbb{E}[\kappa^{j+1}]$ back into $\mathbb{E}[\kappa^j]$ via [@thm-ch11-haar-kappa-moment-succ], brings all terms over the common rising product $\prod_{k = 0}^{r + 1}(j + k + 2)$, and verifies an exact integer polynomial identity in $(j, r, \prod_{k = 0}^{r - 1}(j - k))$. Specializing to $j = 0$ yields $\mathbb{E}[\kappa^0] \equiv 1$ at $r = 0$, whereas for every $r \ge 1$ the falling product $\prod_{k = 0}^{r - 1}(0 - k)$ begins with the factor $0$, annihilating the numerator identically. The full proof is checked by the Lean kernel.
:::

Combining the [Chapter 10](ch10-peter-weyl-rational-spin-shells.md) fusion identity [@thm-ch10-even-char-product-sum] with [@thm-ch11-haar-even-char-expectation] gives the rational inner-product formula. By §11.1, its real Haar interpretation is $\langle E_m,E_n\rangle_{\mathrm{SU}(2)}=\delta_{mn}$.

::: {.theorem #thm-ch11-all-degree-peter-weyl-orthonormal title="All-Degree Peter–Weyl Even-Character Orthonormality" lean="D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.all_degree_peter_weyl_orthonormal"}
The rational pairing `haarInner` applies `haarKappaPoly` to the product of two coefficient lists. For $m,n\in\mathbb N$, `degreeDelta m n` is one when $m=n$ and zero otherwise. The declaration gives the following `Omega.IntRatio.Equivalent` identity.

$$
\operatorname{haarInner}(\operatorname{evenCharPoly}\;m,\operatorname{evenCharPoly}\;n)\;\equiv\;\operatorname{degreeDelta}(m,n).
$$
:::

::: {.proof}
By [@thm-ch10-even-char-product-sum] (`Characters.product m n` and `Poly.ratios_mul`) together with invariance of `haarKappaPoly` under coefficientwise equality including trailing zeros (`Integration.integral_congr`), the inner product $\operatorname{haarInner}(E_m,E_n)$ reduces to the $\pi$-free Haar expectation of the finite inclusive sum $\sum_{r = \lvert m - n\rvert}^{m + n} E_r(\kappa)$. Induction on the summation span using additivity of `haarKappaPoly` and [@thm-ch11-haar-even-char-expectation] sends every summand with $r \ge 1$ to $0$, leaving only the lower-endpoint indicator $\delta_{\lvert m - n\rvert, 0} = \delta_{m, n}$ (since $r = 0$ lies in $[\lvert m - n\rvert, m + n]$ if and only if $\lvert m - n\rvert = 0$, i.e., $m = n$). The full proof is checked by the Lean kernel.
:::

::: {.example #ex-ch11-norm-seven-local-quadrature title="Four nodes over the 2-adics, five over the rationals"}
Prescribe $(1,2,1,1)$ on the squared-norm-seven quaternion sphere. In the variable $x=28\kappa=4w^2$ the prescribed value is $4$. Among the products of the first three integer-spin characters there is a polynomial of each degree from zero through four, so exactness of the Gram matrix amounts to matching the moments $1,7,98,1715,33614$.

Let $A,B,C$ be the three supplemental nodes, padding with zero if there are fewer. The polynomial $(x-4)(x-A)(x-B)(x-C)$ vanishes at all quadrature nodes, so its Haar mean must vanish. Substituting the five moments gives

$$
F(A,B,C)=26754-1323(A+B+C)+70(AB+AC+BC)-3ABC.
$$

The four coefficients have 7-adic valuations $3,2,1,0$. Each nonzero node value is a square, so its valuation is even. Including a factor $x_i$ in a monomial changes its valuation by $v_7(x_i)-1$. The unique monomial of lowest valuation uses exactly the nonzero nodes with nonpositive valuation. Its contribution survives the sum, so even signed weights on rational nodes require at least five nodes. The quaternions $(1,5,1,1)/2$, $(1,2,1,1)$, $(3,3,3,1)/2$, $(2,1,1,1)$, and $(5,1,1,1)/2$ give $x=1,4,9,16,25$. Integrating their degree-four Lagrange basis gives positive weights $1817/4320,143/945,429/2240,524/2835,1877/36288$ in that order.

Over $\mathbb Q_2$, take $A=1$ and $B=25$, using the first and last quaternions above. Then $F=-5894+422C$, so take $C=2947/211$. Both $C$ and $26-C=2539/211$ are $1$ modulo $8$. Such 2-adic units are squares. Given an odd root $r$ modulo $2^m$ for $m\ge3$, one of $r$ and $r+2^{m-1}$ gives the required square modulo $2^{m+1}$. The resulting sequence converges to a square root in $\mathbb Q_2$. Thus $(\sqrt C,1,1,\sqrt{26-C})/2$ has squared norm $7$ and supplies the fourth node. Taking the Haar means of the four cubic Lagrange basis polynomials gives the weights. The vanishing Haar mean of the support quartic extends exactness to degree four.
:::

The concrete $3 \times 3$ identity Gram matrix of [@thm-ch11-peter-weyl-chi012-orthonormal] is thus unified inside the orthonormality theorem for even characters at all integer spins [@thm-ch11-all-degree-peter-weyl-orthonormal] across every $m, n \in \mathbb{N}$, without ever invoking real numbers, limits, or $\pi$. (The constant $E_0=1$ has expectation $1$. For $r>0$, substituting $\mathbb{E}[\kappa^k] = \frac{1}{4^k(k + 1)}\binom{2k}{k}$ into $E_r(\kappa) = \sum_{k = 0}^{r} (-1)^{r - k}\binom{r + k}{2k} 4^k \kappa^k$ cancels $4^k$ against $4^{-k}$ and yields the vanishing $(r + 1)$-st forward difference of the degree-$r$ polynomial $\binom{r + x}{r}$, mirroring the kernel-verified shifted-moment table above.) Returning to the $5d^8$ quadrupole tensor $\mathbf{Q}_{\mathrm{phys}}(5d^8) = \diag(-\frac{4}{7}, -\frac{4}{7}, +\frac{8}{7})$ of [Chapter 10](ch10-peter-weyl-rational-spin-shells.md), rotating by $\operatorname{Ad}(q)\,\mathbf{Q}\,\operatorname{Ad}(q)^\top$ produces degree-four homogeneous polynomials divided by $\lVert q\rVert^4$; plugging in $H(2, 0, 0, 0) = \frac{1}{8}$, $H(1, 1, 0, 0) = \frac{1}{24}$, and vanishing odd monomials collapses the rotational average straight to $\frac{1}{3}(\Tr \mathbf{Q})\,I_3 = \mathbf{0}_{3\times 3}$, without ever touching $\pi$.

::: {.film src="averages-without-pi"}
**One four-dimensional Gaussian integral, computed two ways, carries exactly $\pi^2$ on both sides; strike it and a factorial ratio remains, which makes the integer-spin characters of every degree exactly orthonormal (2 min 51 s).** Under the violet ARGUED badge, the Cartesian route brings four factors $\sqrt{\pi}$ and the polar route gives $\frac{(m+1)!}{2}$ times the area $2\pi^2$; an amber stroke strikes $\pi^2$ from both sides. This is the classical derivation of §11.1 (a literature result), and the three-column comparison with the circle and the two-sphere is argued as well; the sphere pictures are schematic. Under the cyan computed badge, the ratio $H(a,b,c,d)$ becomes the definition: at $(1,0,0,0)$ the four step ratios give $\frac12+\frac16+\frac16+\frac16=1$, sixteen tiles give $4\times\frac18+12\times\frac1{24}=1$, and the moment ladder $1,\frac14,\frac18,\frac5{64},\frac7{128},\frac{21}{512}$ times $4^k$ gives the Catalan numbers $1,1,2,5,14,42$. The green LEAN ✓ badges rest on the step recurrence [@thm-ch11-haar-kappa-moment-succ], the $3\times 3$ identity Gram table [@thm-ch11-peter-weyl-chi012-orthonormal] (the ledger lines $5-8+4-1=0$ and $14-30+22-6+1=1$ are computed on screen), the vanishing averages of positive-degree even characters [@thm-ch11-haar-even-char-expectation], the product rule of Chapter 10, and [@thm-ch11-all-degree-peter-weyl-orthonormal]; the averaged runs for $(m,n)=(2,3)$ and $(3,3)$ are computed. The roots $\sqrt2$, $2\sqrt2$ and $\sqrt5$ that still force their way in at the end, and the pairs of fractions of Chapter 12, are argued.
:::

::: {.example #ex-ch11-two-adic-cutoff title="Sharp two-adic quadrature with one prescribed node on the squared-norm-seven sphere"}
Extend the coefficients of the rational Haar moment functional to $\mathbb Q_2$ and prescribe a quaternion on the sphere of squared norm $7$. Write $w$ for its scalar coordinate and set $x=4w^2=28\kappa$. Exactly four nodes are needed to reproduce the Gram matrix of [@thm-ch11-peter-weyl-chi012-orthonormal] when $v_2(w)=-1$ or $0$. When $v_2(w)=1$, exactly five are needed. The weights are nonzero elements of $\mathbb Q_2$ and nodes are counted by distinct $x$ values.

Let $L$ be the moment functional in $x$. The factorial formula gives $L(1),\ldots,L(X^4)=1,7,98,1715,33614$. The five products $\chi_0^2,\chi_0\chi_1,\chi_0\chi_2,\chi_1\chi_2,\chi_2^2$ have consecutive degrees zero through four, so moment exactness is equivalent to Gram exactness.

If some coordinate has negative valuation, multiply all coordinates by $2^m$ to make them integral with at least one odd coordinate. The new sum of squares is $7\cdot4^m$. Reduction modulo four forces all four coordinates to be odd, and reduction modulo eight forces $m=1$. Thus $x\equiv1\pmod8$. For integral coordinates, odd $w$ gives $x\equiv4\pmod{32}$. If $w\in4\mathbb Z_2$, the other three squares would sum to seven modulo eight, which is impossible. The remaining case $v_2(w)=1$ gives $x\equiv0\pmod{16}$.

For a rule with at most four nodes, pad the list with zeros and form the monic quartic $P$ with these roots. Exactness requires $L(P)=0$. If $k$ roots are congruent to one modulo eight and the other residues sum to $u$, expansion gives $L(P)$ modulo eight as $6+5u$, $3+7u$, $2+2u$, $4+7u$, or $3$ for $k=0,1,2,3,4$, respectively. The only vanishing profile is $(1,1,1,4)$. This excludes three-node rules and four-node rules containing a node congruent to zero modulo eight.

For a four-node completion write $d\equiv4\pmod{32}$ and $A,B,C\equiv1\pmod8$. If the prescription gives $d$, set $A=1$. If it gives $A$, set $d=4$. With $R=(X-d)(X-A)$ put $E=L(R)$, $D=L(XR)$, and $H=L(X^2R)$. The equation $L(P)=0$ gives $C=(H-DB)/(D-EB)$. The denominator is two modulo four. The numerator minus the denominator equals $L(R(X-B)(X-1))$. Replacing $d$ by $4$ and then $A,B$ by $1$ changes this value by a multiple of $16$ at each step. For $A$ and $B$, the change is a multiple of eight times an even cubic contraction. The resulting value $L((X-4)(X-1)^3)=22992$ is divisible by $16$, so $C\equiv1\pmod8$.

Since $(E,D,H)\equiv(3,5,7)\pmod8$, we have $D^2-EH\equiv4\pmod8$. Thus $C$ is an injective fractional-linear function of $B$. The equations $B=A$ and $C=A$ each exclude at most one choice, and $C=B$ excludes at most two. At least one of $1,9,17,25,33$ works for $B$. Each odd supplemental node $r$ has a quaternion $(\sqrt r,1,1,\sqrt{26-r})/2$ because both radicands are two-adic units congruent to one modulo eight. The quaternion $(1,2,1,1)$ realizes the supplemental node $d=4$ when it is needed.

Use the $L$ values of the four cubic Lagrange basis polynomials as weights. Omitting the even node leaves a monic cubic whose $L$ value is one modulo four. Omitting any odd node gives an $L$ value of two modulo four. All four weights are therefore nonzero. Polynomial division by $P$ extends exactness from cubics through quartics because $L(P)=0$.

When $v_2(w)=1$, take the five nodes $x,1,4,9,25$. The last four come from $(1,5,1,1)/2$, $(1,2,1,1)$, $(3,3,3,1)/2$, and $(5,1,1,1)/2$, respectively. The quartic Lagrange basis polynomials give exact weights. Their numerators in node order are $-2096$ followed by values with residues $2,4,2,2$ modulo eight, so every weight is nonzero.
:::

---

::: {.example #ex-ch11-two-adic-five-node-pairs title="When two prescriptions require exactly five two-adic nodes"}
**Hand derivation.** Take the squared-norm-seven quaternion sphere over $\mathbb Q_2$ and prescribe two actual quaternions with distinct scaled scalar squares $a,b$, where $x=4w^2=28\kappa$. If either value is zero modulo eight, or both are four modulo eight, reproducing the spin-$0,1,2$ Haar Gram matrix requires exactly five distinct $x$ values. Any three values from the fixed set $\{1,17,33,49\}$ that avoid the prescriptions complete the rule with five nonzero weights.

Extend the rational moment functional of this chapter to a $\mathbb Q_2$-linear functional $L$. In the variable $x$, the moments of degrees zero through four are $(1,7,98,1715,33614)$. The character products span the polynomials of degree at most four, so matching these five moments is equivalent to reproducing the Gram matrix of [@thm-ch11-peter-weyl-chi012-orthonormal].

If any quaternion coordinate has negative valuation, multiply all four coordinates by $2^m$, where $-m$ is the least valuation. Their squared sum is $7\cdot2^{2m}$. Reduction modulo four forces all four scaled coordinates to be odd, and reduction modulo eight then gives $m=1$. Hence $x\equiv1\pmod8$. For integral coordinates, an even scalar gives $x\equiv0\pmod8$ and an odd scalar gives $x\equiv4\pmod{32}$.

For four roots with elementary symmetric sums $e_j$, apply $L$ to their monic polynomial. The result is $33614-1715e_1+98e_2-7e_3+e_4$. If $k$ roots are one modulo eight and the other roots have sum $s$, the result reduces to $6+5s,3+7s,2+2s,4+7s,3$ for $k=0,1,2,3,4$, respectively. Since $s$ is zero or four modulo eight, only the root residues $(1,1,1,4)$ give zero modulo eight. A rule on at most four nodes requires zero because the support polynomial vanishes at each node. For fewer than four nodes, multiply that polynomial by enough factors of $X$ to reach degree four. The prescribed residues are incompatible with the sole allowed pattern, so at least five nodes are necessary.

Every pool value $t$ is one modulo sixteen, so both $\sqrt t$ and $\sqrt{26-t}$ exist in $\mathbb Q_2$ and $(\sqrt t,1,1,\sqrt{26-t})/2$ gives a supplemental quaternion. At least three pool values avoid the prescriptions. Keep the prescribed quaternions and assign the Lagrange weights to the five distinct values $x_i$.

$$
\lambda_i=\frac{L\bigl(\prod_{j\ne i}(X-x_j)\bigr)}{\prod_{j\ne i}(x_i-x_j)}.
$$

Interpolation gives the five exact moments. After deleting a supplemental node, the numerator still contains both prescribed roots and is nonzero modulo eight. After deleting a prescribed node, a remaining prescribed value of four modulo eight calls for two more binary digits. The three supplemental roots are all one modulo sixteen. Replacing them by one in succession changes the contraction by a multiple of sixteen times an even number, since each remaining cubic is $X(X-1)^2$ modulo two and $L(X^3+X)=1722$ is even. The remaining prescribed value is four modulo thirty-two, so the numerator is congruent to $L((X-4)(X-1)^3)=22992\equiv16\pmod{32}$. In every other case the numerator is already nonzero modulo eight.

For example, the prescribed quaternions $(1,1,1,5)/2$ and $(2,1,1,1)$ give $a=1,b=16$. Appending $17,33,49$ gives the weights $49217/92160,\ 19117/8415,\ -3815/2048,\ 2191/34816,\ -1207/202752$ in that order.
:::


## 11.4 Interactive Laboratory and the Threshold of Algebraic Extensions {#sec-ch11-interactive-haar-lab}

In the interactive workbench card below, slide the amber fidelity level $\kappa$ on the purple three-sphere, and open the drawer controls to vary monomial exponents $(a, b, c, d)$ and character pairs $(\chi_i, \chi_j)$, checking the $\pi$-free factorial ratio $H(a, b, c, d)$, the Catalan recurrence $\mathbb{E}[\kappa^{k + 1}] = \frac{2k + 1}{2(k + 2)}\mathbb{E}[\kappa^k]$ of [@thm-ch11-haar-kappa-moment-succ], and the $3 \times 3$ identity Gram slice of [@thm-ch11-peter-weyl-chi012-orthonormal] and [@thm-ch11-all-degree-peter-weyl-orthonormal].

::: {.viz src="omega-math-workbench" preset="pi-free-haar-peter-weyl" height="520"}
**Pi-free factorial Haar integration and Peter–Weyl character orthonormality workbench card (`pi-free-haar-peter-weyl`).** Slide the amber $\kappa$-level ring across the purple three-sphere $\mathrm{SU}(2)$ to inspect the zonal nodal bands of the even Chebyshev characters $\chi_0 = 1,\;\chi_1 = 4\kappa - 1,\;\chi_2 = 16\kappa^2 - 12\kappa + 1$; open the drawer or full workbench to choose monomial powers $(a, b, c, d)$ and character pairs $(\chi_i, \chi_j)$, inspecting the cyan exact rational moments $\mathbb{E}[\kappa^k]$ ($1, \frac{1}{4}, \frac{1}{8}, \frac{5}{64}, \frac{7}{128}$) and the $3 \times 3$ identity Gram matrix $I_3$ produced with zero factors of $\pi$.
:::

::: {.example #ex-ch11-seven-adic-five-node-completion title="Four fixed supplements for a seven-adic quadrature rule"}
On the quaternion sphere of squared norm $7$, write $w$ for the scalar coordinate and set $x=4w^2=28\kappa$. Extend the rational Haar moment functional $L$ to $\mathbb Q_7$. The five character products $\chi_0^2,\chi_0\chi_1,\chi_0\chi_2,\chi_1\chi_2,\chi_2^2$ have degrees $0,1,2,3,4$, so matching the Gram matrix is equivalent to exactness through degree four. The moments are $L(x^k)=7^k C_k$ with first five Catalan numbers $1,1,2,5,14$. If the prescribed quaternion has $w\notin7\mathbb Z_7$, the minimum is five nodes.

A rule on at most four nodes would give Haar mean zero for the monic quartic with those roots, padded with zero roots if needed. In the expansion, the term with no selected roots has valuation $5$. A nonzero term indexed by a nonempty set $J$ has valuation $4+\sum_{j\in J}(v_7(x_j)-1)$. Each nonzero $x_j$ is a square and has even valuation. Choosing exactly the roots with nonpositive valuation gives the unique term of lowest valuation, at most $3$. The quartic's Haar mean is therefore nonzero.

Add the four fixed quaternions $(r,6,4,\sqrt{-24-r^2})/2$ for $r=7,14,21,28$. The radicand is $4$ modulo $7$, so Hensel's lemma supplies a square root. The squared norms are $7$ and the corresponding $x$ values are $49$ times $1,4,9,16$. The prescribed node $x_0$ has valuation $s=v_7(x_0)\le0$, so all five values are distinct. The Haar means of the five cardinal Lagrange polynomials of degree four give an exact rule.

For the prescribed node, the weight's numerator is the Haar mean of the monic quartic on the four supplemental nodes. After division by $7^5$ its residue is $2-5(1+4+9+16)\equiv6$ modulo $7$, so the numerator has valuation $5$. Its denominator is the product of four differences of valuation $s$. At each supplemental node, the deleted quartic has only one root of nonpositive valuation, giving a numerator of valuation $s+3$. The denominator includes one difference with $x_0$ and three supplemental differences. Among the supplemental differences only the pair $9,16$ contributes another factor of $7$ after removing $49$. Thus the weight valuations, in order, are $(5-4s,-3,-3,-4,-4)$, and every weight is nonzero. The four-node obstruction also applies to rational rules on this sphere.
:::

::: {.example #ex-ch11-three-adic-fixed-pool title="Four fixed three-adic squares for prescriptions that need five nodes"}
**Hand derivation.** On the squared-norm-seven quaternion sphere over $\mathbb Q_3$, set $x=4w^2=28\kappa$, where $w$ is the scalar coordinate. Prescribe three quaternions with distinct $x$ values and suppose no four-node rule for the spin-$0,1,2$ Haar Gram matrix retains them with nonzero weights. The fixed pool $P=\{4,13,22,31\}$ always supplies two unused supplemental values. Four is the smallest size of such a pool of three-adic unit squares. For each $t\in P$, fix the quaternion $(\sqrt t/2,1,1,\sqrt{5-t/4})$. Both radicands are units congruent to one modulo three, so the roots exist in $\mathbb Q_3$.

Extend the rational moment functional $L$ linearly to $\mathbb Q_3$. In $x$ its first five moments are $(1,7,98,1715,33614)$. The character products include polynomials of degrees zero through four, so these five moments determine the Gram matrix. For every cubic support polynomial $S$ whose nodes are three-adic squares, allowing repetition, $(L(S),L(XS))\ne(0,0)$. To check this modulo nine, divide each factor $X-a$ for a nonintegral square $a$ by $a$, giving the residue $-1$. The remaining factors reduce to $X-r$ for $r\in\{0,1,4,7\}$. Apply the moments to every multiset of three factors from these five classes. Each of the $35$ pairs has at least one nonzero entry modulo nine. This also excludes rules on at most three nodes, since one can pad their support polynomial with zero roots.

For the cubic $S$ of the three prescriptions, a fourth node must satisfy $L(XS)-dL(S)=0$. When $L(S)\ne0$ and the quotient $d=L(XS)/L(S)$ is a square distinct from the prescriptions, the cubic Lagrange weights give a four-node rule. Its support quartic has $L$ value zero, which extends exactness through degree four. A zero weight would give an impossible three-node rule.

On five distinct values use the $L$ values of the quartic Lagrange polynomials as weights. A weight vanishes exactly when the quartic omitting that node has $L$ value zero. Omitting a supplement cannot give zero, since the surviving four nodes would already give an exact rule. When omitting a prescription, let $R$ be the support quadratic of the two retained prescriptions. The condition on the supplements $s,t$ is $L(R(X-s)(X-t))=0$. For fixed $s$ this is affine in $t$. Its coefficients cannot both vanish because they are the two contractions of the cubic $R(X-s)$. For each pair of retained prescriptions the pairs that cause zero weights therefore form a matching, with each supplement belonging to at most one such pair.

Since $s,t\equiv4\pmod9$, the condition can hold only when the retained pair has classes $(1,4)$ or $(7,7)$. To check the list, multiply $(X-4)^2$ by each unordered pair of the five normalized factors and apply the moments modulo nine. If all three prescriptions belong to class $7$, the forced fourth value is one modulo nine and gives a distinct fourth node. The same holds when all three belong to class $4$. In every case that needs five nodes, at most two pairs of prescriptions can therefore give a matching. When at least three pool values are unused, two matchings cannot cover all pairs of unused values. On three vertices they cover at most two of the three edges. On four vertices they cover at most four of the six.

If only $s,t$ remain unused, write $p,q$ for the prescribed pool values and $u$ for the prescription outside the pool. The weight of $u$ is nonzero since the retained pair has classes $(4,4)$. If the weight of $q$ vanishes, then $u=\Phi(p,s,t)$, where
$$
\Phi(i,j,k)=\frac{L\bigl(X(X-i)(X-j)(X-k)\bigr)}
{L\bigl((X-i)(X-j)(X-k)\bigr)}.
$$
This forces $u\equiv1\pmod9$ and the fourth value $\Phi(p,q,u)\equiv4\pmod9$. A collision can only be with $p$ or $q$, which would require $u=\Phi(p,p,q)$ or $u=\Phi(p,q,q)$, respectively. Modulo $243$, the values of $\Phi$ on the four three-element subsets of $P$ lie in $\{10,145,181,217\}$. The residues of $\Phi(p,p,q)$ over ordered distinct pool values are $\{19,46,55,73,82,91,100,109,127,136,190,226\}$. The sets are disjoint. To compute them, use the elementary symmetric sums $e_1,e_2,e_3$ of the three roots. The numerator is $33614-1715e_1+98e_2-7e_3$ and the denominator is $1715-98e_1+7e_2-e_3$. Exchanging $p$ and $q$ rules out a zero weight for $p$ as well. Thus the sole available supplement pair works in this case.

For the lower bound, prescribe two values $a,b$ from any three-element unit-square pool and also prescribe zero, realized by $(0,\sqrt7,0,0)$. For $S=X(X-a)(X-b)$ one has $L(S)\equiv2\pmod3$ and $L(XS)\equiv6\pmod9$. The latter follows by substituting $a,b\equiv1\pmod3$ into $33614-1715(a+b)+98ab$. The forced fourth value has valuation one, so the triple has no four-node completion and the construction above gives five. Only one pool value is unused. Any smaller pool extends to a three-element pool, proving the same obstruction.
:::

Taking stock of the last two chapters, it may seem as if every irrational and transcendental has already been banished: $E_n(\kappa)$ eliminated $\sqrt{\kappa}$ from every integer spin shell and closed all-degree character fusion with zero axioms ([@thm-ch10-even-char-product-sum]), $H(a, b, c, d)$ eliminated $\pi$ and Riemann limits from spherical integration and verifies orthonormality of the integer-spin characters at every degree on the strict backend with zero axioms ([@thm-ch11-all-degree-peter-weyl-orthonormal]), and even the condensed-matter $5d^8$ quadrupole tensor turned out to be fractions over $7$. Yet an honest mathematician must confront one sharper boundary: **when a physical observable genuinely encounters a quadratic irrational—unit-normalizing the equatorial state `pHalf = (1, 1, 0, 0)` along its ray (requiring $\sqrt{2}$), saturating the CHSH Tsirelson ceiling $2\sqrt{2}$, or closing pentagonal golden Chebyshev cycles (requiring $\varphi = \frac{1 + \sqrt{5}}{2}$)—must we surrender and retreat to the classical continuum $\mathbb{R}$ and the axiom of choice?**

[Chapter 12](ch12-algebraic-extensions-and-schur-positivity.md) delivers an emphatic no: building zero-axiom quadratic extensions directly as ordered pairs over `QRat`, and combining them with exact rational Lagrange–Gram and Schur complement positivity, lets us capture every such algebraic extremum and positivity certificate without importing a single continuum axiom.
