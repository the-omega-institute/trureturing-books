# Precision and observed cost for equal-clock Clairaut transport

Equal slot histories leave a target-dependent transport cost. The same meridional vector measurement still separates two physical menus with matched histories and the same centered inradius. On the full registered Spin group the comparison cost converges at endpoint error $\exp(-b h^{-1/6})$ for every fixed $b>0$, where $h$ is one comparison's angle. A local volume bound supplies a necessary accuracy condition. With the prescribed frozen zero-phase selector, the first-order inversion factor of the meridional readout has a reciprocal tail on the strict phase bands.

The [reflected-route geometry](appendix-g-reflected-route-transport.md) fixes the departure frame. The [full control-distance construction](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md) specifies the shrinking alphabet, the two menus and the inherited phase bands. The arguments below use that geometry throughout.

## Actual comparisons and physical cost

Fix the strictly admissible reflected geometry of [C, §1]. Its profile $f$, waist radius $r$, and endpoint level $u_0$ are given in [C, (11)]. Take $m\geq2$, $n=m+1$, $G=\operatorname{Spin}(n)$, the covering $\pi:G\to\operatorname{SO}(n)$, strict momentum and split
$0<p<r$, $0<u_1<u_0$, $p<f(u_1)<\sqrt2p$, a fixed admissible **positive** prefix angular length $L$, and a fixed finite transverse menu
$\mathcal Y=\{Y_1,\ldots,Y_k\}\subset S(X^\perp\cap T_qS^m)$ whose affine span is that transverse space. These data precede $D$, the target, and the accuracy. Set

$$
 c=\frac{\log5}{\log(3/2)},\qquad
 \beta=\frac1{4c}=\frac{\log(3/2)}{4\log5}.
$$

Retain the common departure registration and continuous identity-sheet lifts of the actual comparisons. The bi-invariant Riemannian metric is induced by

$$
 |Z|^2=-\tfrac12\operatorname{tr}((d\pi Z)^2).
 \tag{1}
$$

A rotation angle denotes the orthogonal plane angle. Its Spin lift uses the trigonometric half-angle. For $D>0$ small, the actual letters, hull, and control distances are

$$
 s_j(D)=\exp(hB_j(D)),\quad h=\theta(D)>0,\quad |B_j(D)|=1,
 \qquad \mathcal C_D=\operatorname{conv}\{\pm B_j(D)\},
 \tag{2}
$$

with $d_D$ defined by $\dot g=B(t)g$, $B(t)\in\mathcal C_D$, and $d_0$ by the limiting hull. The minimum whole-slot count $\ell_\epsilon(D,g)$ uses exactly
$\{1,s_1(D)^{\pm1},\ldots,s_k(D)^{\pm1}\}$, chronological products $a_N\cdots a_1$, and endpoint error $d_G(a_N\cdots a_1,g)\leq\epsilon$. Neutral slots contribute to the word length. The empty word has length zero. Write

$$
 H_\epsilon(D,g)=h\ell_\epsilon(D,g)
   =\frac{h}{2S(D,L;p,u_1)}\mathsf T_\epsilon(D,g).
 \tag{3}
$$

In [C, (1)–(6)], every comparison slot has physical duration $2S$. Equation (3) rescales the total duration exactly.

::: {.theorem #thm-ou-clairaut-fine-tolerance title="Fine tolerances for the actual comparison alphabet" status="written-proof" proof="pf-ou-clairaut-fine-tolerance" source="Theorem 1" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4743"}
For these data there are constants $D_*,\epsilon_*,C>0$, with $h<1$ for $D<D_*$, such that for every
$0<D<D_*$, every $0<\epsilon\leq\epsilon_*$, and **every** $g\in G$, the whole-slot count is finite and

$$
\begin{split}
 d_D(1,g)-C\sqrt\epsilon
 &\leq H_\epsilon(D,g)\\
 &\leq d_D(1,g)+2h+
 C h^{1/4}\left(1+\frac{\log(1/\epsilon)}{\log(1/h)}\right)^c.
\end{split}
\tag{4}
$$

Consequently the separate lower and upper errors relative to the limiting distance are

$$
\begin{split}
 d_0(1,g)-C(\sqrt D+\sqrt\epsilon)
 &\leq H_\epsilon(D,g)\\
 &\leq d_0(1,g)+C\sqrt D+2h+
 C h^{1/4}\left(1+\frac{\log(1/\epsilon)}{\log(1/h)}\right)^c.
\end{split}
\tag{5}
$$

The constants are independent of $g,D,\epsilon$. They can be chosen uniformly on each one fixed strict compact family covered by [C], with one fixed spanning menu in fixed transverse coordinates and a fixed positive admissible prefix.

For a single fixed geometry, a sufficient joint regime is

$$
 D\downarrow0,\qquad \epsilon(D)\downarrow0,\qquad
 h^{1/4}\left(1+\frac{\log(1/\epsilon(D))}{\log(1/h)}\right)^c\longrightarrow0.
 \tag{6}
$$

The last condition is equivalent to

$$
 \log(1/\epsilon(D))=o\!\left(h^{-\beta}\log(1/h)\right).
 \tag{7}
$$

Under these conditions, $\sup_{g\in G}|H_{\epsilon(D)}(D,g)-d_0(1,g)|\to0$.
More explicitly, fix $b>0$ and $0<\alpha\leq\beta$. Every tolerance tending to zero with
$\epsilon(D)\geq\exp(-b h^{-\alpha})$ satisfies (6). For $\alpha<\beta$, the additional upper error in (5) is

$$
 O\!\left(h^{1/4}+
      h^{1/4-\alpha c}(\log(1/h))^{-c}\right);
 \tag{8}
$$

at $\alpha=\beta$ it is
$O(h^{1/4}+(\log(1/h))^{-c})=o(1)$.
The constants in these consequences may depend on the fixed $b,\alpha$.

For a covered compact family indexed by $\lambda$, allow an accuracy $\epsilon(D,\lambda)$ independent of the target. The uniform joint hypotheses are

$$
 \sup_\lambda\epsilon(D,\lambda)\to0,\qquad
 \sup_\lambda h_{D,\lambda}^{1/4}
 \left(1+\frac{\log(1/\epsilon(D,\lambda))}
                 {\log(1/h_{D,\lambda})}\right)^c\to0.
 \tag{9}
$$

Then the supremum of the absolute error in (5) over both $\lambda$ and $g$ tends to zero, with each parameter's own $d_0,h,S$. Uniform $h_{D,\lambda}\asymp D^2$ makes the stretched-exponential choices above uniform when expressed using each parameter's $h$.
:::

::: {.proof #pf-ou-clairaut-fine-tolerance}

### The frozen inputs and their exact use

We use the following proved estimates from [C]. There are uniform constants $a\geq1$, $C_0,T_*,r_0>0$, after decreasing the small-scale cutoff, such that

$$
\begin{gathered}
 h=\kappa D^2+O(D^3),\quad \kappa>0,\qquad
 \max_j|B_j(D)-B_j(0)|\leq C_0D,\\
 \rho_*B_{\mathfrak h_D}\subset\mathcal C_D\subset B_{\mathfrak h_D},
 \quad \rho_*>0,\qquad
 \sup_{x,y}d_D(x,y)\leq T_*,\\
 d_D(x,y)\leq C_0\sqrt{d_G(x,y)}
       \quad(d_G(x,y)<r_0),\qquad
 \sup_g|d_D(1,g)-d_0(1,g)|\leq C_0\sqrt D.
\end{gathered}
\tag{13}
$$

Here $\mathfrak h_D$ is the actual registered star subspace, and all these assertions also apply at zero where appropriate. Their source locations are respectively [C, (14)–(20)], the full-Spin diameter [C, (25)–(26)], the local correction [C, (21)–(24)], and the paired-control transport [C, (37)].

Most importantly, for every $u\in G$ there is an actual whole-slot word $P_D(u)$ such that

$$
 d_G(P_D(u),u)\leq ah,\qquad
 h\,\operatorname{len}P_D(u)\leq d_D(1,u)+2h.
 \tag{14}
$$

This is [C, (28)–(35)] at tolerance $C_{\rm round}h$, taking $a\geq C_{\rm round}$. It follows from bounded cumulative rounding of the current vertices $B_j(D)$. The estimate holds for all targets, including targets depending on $D$. The full source proves it by integrating cumulative coefficient errors in the faithful orthogonal representation given by left multiplication on the Clifford algebra [C, (27)–(34)]. That representation distinguishes both Spin sheets.

For any whole-slot word $W$ ending within $\epsilon<r_0$ of $g$, its exact continuous control duration is $h\operatorname{len}W$. Appending the local control correction in (13) gives

$$
 d_D(1,g)\leq h\operatorname{len}W+C_0\sqrt\epsilon.
 \tag{15}
$$

The argument of [C, (36)] applies to every $0<\epsilon<r_0$. We use (14) for construction and (15) for the lower bound. There is no need for the generator variation $O(D)$ to be below $\epsilon$: approximation takes place in the current system first, and comparison with $d_0$ takes place afterwards.

### A bounded balanced commutator on the full Lie algebra

**Lemma 3.** For $n\geq3$, every $Z\in\mathfrak{spin}(n)$ can be written

$$
 [X,Y]=Z,\qquad |X|,|Y|\leq C_n\sqrt{|Z|}.
 \tag{16}
$$

The zero case uses $X=Y=0$. No continuous choice of $X,Y$ is required.

*Proof.* Identify the Lie algebra isometrically with real skew matrices by $d\pi$. Write $E_{ij}=e_i\wedge e_j$ with the convention of [C, (14)]. The real skew normal form supplies $Q\in\operatorname{SO}(n)$ such that

$$
 Z'=Q^{-1}ZQ\in\operatorname{span}
       \{E_{12},E_{34},\ldots,E_{2r-1,2r}\},\qquad r=\lfloor n/2\rfloor.
$$

One can require determinant one by changing the sign of a normal-form basis vector and the corresponding coefficient if necessary. Choose a second matching of coordinate pairs. For $n=2r\geq4$, take
$(2,3),(4,5),\ldots,(2r-2,2r-1),(2r,1)$.
For $n=2r+1$, take
$(2,3),(4,5),\ldots,(2r,2r+1)$, leaving coordinate 1 unused. This includes $n=3$. None of these pairs is an original pair.

Let $A$ be the sum of the second-matching rotations with distinct positive coefficients $1,\ldots,r$. Its complex eigenvalues are the distinct numbers $\pm i,\ldots,\pm ri$, and, in odd dimension, one zero. A commuting real skew matrix preserves these real two-planes, acts on each as a scalar rotation, and vanishes on the possible remaining line. Consequently its centralizer $\mathfrak z(A)$ is exactly the span of the second-matching rotations. In particular $Z'\perp\mathfrak z(A)$.

For the trace inner product (1), $\operatorname{ad}A$ is skew-adjoint. Its image is therefore $\mathfrak z(A)^\perp$, and its restriction to that orthogonal complement has a bounded inverse, of norm depending only on this fixed $A$. Let $V$ be the solution of $[A,V]=Z'$ in this complement. Then $|V|\leq C_n|Z|$. For $z=|Z|>0$, take

$$
 X=\sqrt z\,QAQ^{-1},\qquad
 Y=z^{-1/2}QVQ^{-1}.
$$

They satisfy (16). The differential of the covering preserves brackets, and either Spin lift implements conjugation by $Q$. This proves the lemma on the full Lie algebra, including $\mathfrak{so}(4)$. $\square$

This is an elementary quantitative instance of the orthogonal-Cartan and commutator-image mechanism treated by Malkoun–Nahlus [MN, Theorem B, Corollary C, and Lemma 2.3]. The argument supplies an explicit dimension-dependent factor bound for the present real skew matrices.

**Lemma 4 (group error and perturbation).** There are constants $\delta_*,K_0,A>0$, depending only on $G$ and its metric, such that if
$d_G(e,1)\leq\delta\leq\delta_*$, then there are $a_e,b_e\in G$ with

$$
 d_G(a_e,1),d_G(b_e,1)\leq A\sqrt\delta,\qquad
 d_G([a_e,b_e],e)\leq K_0\delta^{3/2}.
 \tag{17}
$$

Here $[a,b]=aba^{-1}b^{-1}$. If also
$d_G(\widetilde a,a_e),d_G(\widetilde b,b_e)\leq\delta$, then

$$
 d_G([\widetilde a,\widetilde b],e)\leq K_0'\delta^{3/2}
 \tag{18}
$$

after enlarging the fixed constant.

*Proof.* In a small full-Spin exponential chart, write $Z=\log e$, so $|Z|=d_G(e,1)$. Apply Lemma 3 and put $a_e=\exp X$, $b_e=\exp Y$. The analytic commutator expansion is

$$
 \log(e^Xe^Ye^{-X}e^{-Y})=[X,Y]
       +O\bigl(|X||Y|(|X|+|Y|)\bigr).
 \tag{19}
$$

For completeness, the logarithm of the matrix product is analytic near $(0,0)$ in a faithful representation. It vanishes on each coordinate axis, and multiplication of the exponential series gives degree-two term $XY-YX$. All remaining monomials contain both variables and have total degree at least three. Absolute convergence on a smaller ball bounds their sum by the remainder in (19), and the injective differential transfers it to the Lie algebra. The exponential map is Lipschitz on this ball. With (16), this proves (17).

The improvement in (18) uses cancellation from exact inverses. In a bi-invariant metric, smoothness of the adjoint representation gives
$\|I-\operatorname{Ad}_z\|\leq C d_G(z,1)$. Varying $a$ along $a(t)=\exp(tE)a$, the right logarithmic velocity of $[a(t),b]$ is
$E-\operatorname{Ad}_{a(t)ba(t)^{-1}}E$, of norm at most $C d_G(b,1)|E|$. Varying $b(t)=\exp(tF)b$ with $a$ fixed gives velocity
$\operatorname{Ad}_aF-\operatorname{Ad}_{[a,b(t)]}F$. Its norm is at most $C d_G(a,1)|F|$, since
$d_G(a,[a,b(t)])=d_G(a,1)$. Integrate these two estimates along shortest small logarithmic paths. They prove

$$
 d_G([\widetilde a,\widetilde b],[a,b])
 \leq C\delta\bigl(d_G(a,1)+d_G(b,1)+\delta\bigr)
 \tag{20}
$$

whenever both factor errors are at most $\delta$. Substitution of (17), and the triangle inequality, prove (18). $\square$

Both lemmas take logarithms in the identity chart of the full Spin group. They apply to a small residual obtained by comparing any two nearby endpoints, even when those endpoints are near the other lift of an orthogonal target.

### Local seeds, first correction, and the word-cost recurrence

Fix a constant $K\geq1$ large enough that (18) is bounded by $K\delta^{3/2}$. Set

$$
 \delta_0=ah,\qquad \delta_{r+1}=K\delta_r^{3/2}.
 \tag{21}
$$

Choose $h$ sufficiently small that $K^2ah<1$, $\delta_0<\delta_*$, and all local charts above apply. Then $\delta_r$ decreases to zero. Choose a fixed $R\geq\max\{1,A\sqrt a\}$ and put
$U_h=\{u:d_G(u,1)\leq R\sqrt h\}$. Decrease the cutoff until $U_h$ is inside the neighborhood in (13) and $ah\leq R\sqrt h$.

For $u\in U_h$, the actual coarse word from (14) has

$$
 d_G(P_D(u),u)\leq\delta_0,\qquad
 h\operatorname{len}P_D(u)
 \leq C_0\sqrt{R\sqrt h}+2h\leq L_0,
 \quad L_0=C_1h^{1/4}.
 \tag{22}
$$

The local seed cost follows from the control duration with a constant uniform in the moving alphabet.

We construct approximations $Q_r(u)$ for all $u\in U_h$ with error at most $\delta_r$ and rescaled word length at most $L_0 5^r$. Set $Q_0=P_D$ on $U_h$. Given $Q_{r-1}$, form
$e=uQ_{r-1}(u)^{-1}$, whose distance from 1 is at most $\delta_{r-1}$. Lemma 4 gives factors $a_e,b_e$ in $U_h$, since
$A\sqrt{\delta_{r-1}}\leq A\sqrt{ah}\leq R\sqrt h$. Define

$$
 Q_r(u)=
 [Q_{r-1}(a_e),Q_{r-1}(b_e)]\,Q_{r-1}(u).
 \tag{23}
$$

Right invariance and (18) give error at most $\delta_r$. The commutator uses each factor word and its exact inverse, so

$$
 L_r\leq L_{r-1}+2L_{r-1}+2L_{r-1}=5L_{r-1}.
 \tag{24}
$$

Every inverse is obtained by reversing the word and inverting its signed letters. Every product is scheduled in the chronological convention of (2)–(3). No fractional comparison, new direction, or changed value of $D$ is used.

For a general target $g\in G$, begin with $V_0=P_D(g)$, whose cost is at most $d_D(1,g)+2h$ and error at most $\delta_0$. If $V_{r-1}$ has error at most $\delta_{r-1}$, apply Lemma 4 to $gV_{r-1}^{-1}$ and put

$$
 V_r=[Q_{r-1}(a_e),Q_{r-1}(b_e)]V_{r-1}.
 \tag{25}
$$

The error is at most $\delta_r$, while

$$
 h\operatorname{len}V_r
 \leq d_D(1,g)+2h+4L_0\sum_{j=0}^{r-1}5^j
 =d_D(1,g)+2h+L_0(5^r-1).
 \tag{26}
$$

In particular, the **first** correction has error $O(h^{3/2})$ and added rescaled cost $O(h^{1/4})$: its factors are at Riemannian distance $O(\sqrt h)$, so (13)–(14) supply their coarse whole-slot seeds at that cost. Subsequent levels use those same letters, and their error bounds in (21) decrease to zero.

The construction is an existence and cost argument. Choosing the coarse seeds in (14) uses the source's near-minimum control approximation. We make no constructive complexity assertion for finding those seeds at near-control-time cost.

### Accuracy, endpoint equality, and the lower bound

Solve (21) exactly. With

$$
 L_h=\log\frac1{K^2ah}>0,
 \qquad
 \delta_r=K^{-2}\exp\bigl(-(3/2)^r L_h\bigr),
 \tag{27}
$$

let $r$ be the smallest nonnegative integer for which $\delta_r\leq\epsilon$. It is finite for every $\epsilon>0$. For $r\geq1$, minimality gives

$$
 (3/2)^{r-1}<\frac{\log(1/(K^2\epsilon))}{L_h},\qquad
 5^r<5\left(\frac{\log(1/(K^2\epsilon))}{L_h}\right)^c.
 \tag{28}
$$

For small enough $h$, $L_h\geq\tfrac12\log(1/h)$. At $r=0$ the length factor $5^r$ equals one. Thus, in both cases,

$$
 5^r\leq C\left(1+\frac{\log(1/\epsilon)}{\log(1/h)}\right)^c.
 \tag{29}
$$

Equations (26) and (29) prove the upper half of (4). Equation (15), applied to a minimizing whole-slot word, proves the lower half. The minimum is attained because a finite admissible word exists and word lengths are nonnegative integers. Equation (13) then proves (5). The identity itself has zero minimal cost, by the empty word. Taking suprema in (5) proves (6) and the family statement (9).

To verify the joint and equality cases explicitly, take the $c$-th root of the last expression in (6). It tends to zero exactly when
$h^\beta(1+\log(1/\epsilon)/\log(1/h))\to0$, which is (7). If
$\log(1/\epsilon)\leq b h^{-\alpha}$, the inequality
$(1+x)^c\leq C_c(1+x^c)$, $x\geq0$, gives (8). At $\alpha=\beta$, the power $h^{1/4-\alpha c}$ equals one and the remaining factor $(\log(1/h))^{-c}$ still tends to zero. All other errors vanish because $D\to0$, $h\asymp D^2$, and $\epsilon\to0$.

The uniformity follows from precisely the frozen bounds in (13)–(14). Lemmas 3–4 depend only on the fixed dimension and metric. The constants $a,R,C_1,K$ can therefore be chosen once for a covered strict compact family, and every subsequent inequality remains uniform there. Although every physical letter tends to 1, none of the refinement constants presumes a noncollapsing discrete library. The degenerating seed length in unscaled slots is accounted for by (22) and (26).

Since the common prefix is positive, $S(D,L;p,u_1)\to S_{\rm pre}>0$ as in [C, (39)]. For a fixed nonidentity target in the regime (6), it follows that
$\mathsf T_\epsilon(D,g)\sim(2S_{\rm pre}/h)d_0(1,g)$. The extension concerns this physical clock, including both target lifts.

:::

::: {.theorem #thm-ou-clairaut-tolerance-obstruction title="A necessary accuracy condition for uniform cost convergence" status="written-proof" proof="pf-ou-clairaut-tolerance-obstruction" source="Theorem 2" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4744"}
Put $q_G=\dim G=n(n-1)/2$ and $M=2k+1$. For the same fixed data, set

$$
 \Delta(D,\epsilon)=
   \sup_{g\in G}\bigl(H_\epsilon(D,g)-d_0(1,g)\bigr)\in[0,+\infty].
$$

For all sufficiently small $D,\epsilon>0$, there is a constant $C$, independent of them, such that

$$
 \Delta(D,\epsilon)\ \geq\
 \frac{q_G}{\log M}\,h\log(1/\epsilon)
 -\frac{2q_G}{\log M}\,h\log(1/h)-Ch.
 \tag{10}
$$

Thus uniform convergence to $d_0$ necessarily requires

$$
 h\log(1/\epsilon(D))\longrightarrow0.
 \tag{11}
$$

In particular, if $\epsilon(D)=\exp(-b/h)$ for any fixed $b>0$, then

$$
 \liminf_{D\downarrow0}\sup_g
     |H_\epsilon(D,g)-d_0(1,g)|
 \ \geq\ \frac{q_G b}{\log(2k+1)}>0.
 \tag{12}
$$

If $h\log(1/\epsilon)\to+\infty$, the supremum excess in (10) diverges. These statements, too, have uniform constants on the specified compact families. Condition (7) gives a sufficient range and (11) gives a necessary range. The intervening accuracy range remains open.
:::

::: {.proof #pf-ou-clairaut-tolerance-obstruction}

### A local entropy obstruction

Normalize Haar measure $\mu$ on $G$. Smooth positive volume density in an identity Riemannian normal chart, and bi-invariance, give constants $c_G,C_G,r_G>0$ such that

$$
 c_G r^{q_G}\leq\mu(B_G(x,r))\leq C_G r^{q_G}
       \quad(0<r<r_G).
 \tag{30}
$$

The local estimate (13) at zero implies that, for small $h$,

$$
 K_h:=\{g:d_0(1,g)\leq h\}
   \supset B_G(1,(h/C_0)^2),\qquad
 \mu(K_h)\geq c h^{2q_G}.
 \tag{31}
$$

If $\Delta=+\infty$, (10) already holds. Otherwise $\Delta\geq0$, because the identity contributes zero, and every target in $K_h$ has a word of length at most
$N=\lfloor(h+\Delta)/h\rfloor$. Pad shorter words by neutral slots. There are at most $M^N$ possible endpoints, whether or not distinct words coincide. Their radius-$\epsilon$ Riemannian balls cover $K_h$, so

$$
 c h^{2q_G}\leq C_G\epsilon^{q_G}M^N
            \leq C_G\epsilon^{q_G}M^{1+\Delta/h}.
 \tag{32}
$$

Taking logarithms and multiplying by $h/\log M$ yields (10). If uniform convergence held, $\Delta\to0$, and (10) would force (11), since $h\log(1/h)\to0$. Substitution of $\epsilon=\exp(-b/h)$ gives (12), and the divergent case follows in the same way. The constants in (31) are uniform on the covered families, proving the corresponding uniform assertion. $\square$

The restriction to small-control-cost targets in (31) is essential for the assertion about **every** $b>0$. A count using only the full diameter, as in [C, (40)], supplies a bounded-cost obstruction for sufficiently fast tolerances but alone does not exclude a small positive $b$. Here the small neighborhood forces a positive uniform excess already at $b/h$. The estimate uses the lower volume bound proportional to $h^{2q_G}$.

:::

## Quadratic logarithmic precision for equal-slot Clairaut transport

The physical minimum-time limit for the actual equal-slot Clairaut alphabet persists at endpoint error $\exp(-b h^{-1/6})$ for every fixed $b>0$, where $h$ is one comparison's rotation angle. The proof works inside the exact Spin(3) subgroups generated by pairs of comparison directions. Cubic commutator words provide two separated directions for the initial small steps. Shrinking conjugators then generate steps at finer scales with a quadratic logarithmic cost.

The short-step recursion and the separate precision scales for the target and its conjugators follow [K, §§4.2–4.3]. Here the alphabet depends on $D$ and the conjugators shrink with $h$.

::: {.theorem #thm-ou-clairaut-quadratic-log-precision title="Quadratic logarithmic precision for the actual comparison alphabet" status="written-proof" proof="pf-ou-clairaut-quadratic-log-precision" source="Theorem 3" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4751"}
Use the strict geometry, fixed positive prefix, continuously registered Spin lifts and fixed spanning menu of C. Put $G=\operatorname{Spin}(m+1)$, $m\ge2$, with the metric in C (1). Write $d_D$ and $d_0$ for the continuous minimum times of the actual and limiting signed hulls. Put $h=\theta(D)$ and $H_\epsilon(D,g)=h\ell_\epsilon(D,g)$ for the minimum normalized number of actual whole slots with terminal distance at most $\epsilon$ from $g$. There are $D_*,\epsilon_*,C>0$ such that for $0<D<D_*$, $0<\epsilon<\epsilon_*$ and every $g\in G$,

$$
 d_D(1,g)-C\sqrt\epsilon\ \le H_\epsilon(D,g)\ \le
 d_D(1,g)+2h+C h^{1/3}\left(1+\frac{\log(1/\epsilon)}{\log(1/h)}\right)^2.
 \tag{Q1}
$$

The constants are uniform on the same fixed strictly admissible compact families as in [C] and the fine-tolerance theorem. The estimate relative to $d_0$ adds an error $C\sqrt D$ on each side. Thus for $\epsilon(D)\downarrow0$, a sufficient condition for uniform convergence to $d_0$ is

$$
 \log(1/\epsilon(D))=o\!\left(h^{-1/6}\log(1/h)\right).
 \tag{Q2}
$$

In particular, $\epsilon(D)=\exp(-b h^{-\alpha})$ works for fixed $b>0$ and $0<\alpha\le 1/6$. At equality the added correction term is $O(h^{1/3}+\log(1/h)^{-2})$. Since $h\asymp D^2$ by [C, (15)], the regime includes $\epsilon(D)=\exp(-bD^{-1/3})$ for each fixed $b>0$. The preceding fine-tolerance theorem gives the exponent $\log(3/2)/(4\log 5)$. Condition (Q2) applies on each fixed retained phase family of [C, §7]. The necessary condition $h\log(1/\epsilon)\to0$ from the local volume bound still applies.

For a fixed compact family, the same uniform conclusion holds whenever $\sup_\lambda\epsilon(D,\lambda)\to0$ and $\sup_\lambda h_{D,\lambda}^{1/3}(1+\log(1/\epsilon(D,\lambda))/\log(1/h_{D,\lambda}))^2\to0$.
:::

::: {.proof #pf-ou-clairaut-quadratic-log-precision}

### Exact three-dimensional subgroups and the coarse net

In the registered orthogonal frame, each $d\pi B_j(D)$ is the unit skew rotation $w\wedge v_j$ by C (16). Choose $m$ indices for which the $v_j(D)$ form a basis of $w^\perp$ for small $D$. The indices can be chosen once by selecting an affinely independent subset of the fixed menu. The augmented-coordinate map in C (18) and its positive compact-family bounds in C (19) make this basis and its inverse uniformly bounded. For each pair $i<j$ among the selected letters, the exact group generated by those two letters lies in the embedded Spin(3) on $\operatorname{span}(w,v_i,v_j)$. The two unit generator axes have angle bounded away from $0$ and $\pi$, uniformly in the family. The inherited metric on this subgroup has the unit-bracket convention $[A,[B,A]]=B$ for perpendicular unit axes $A,B$. This follows either from an orthonormal basis of plane-rotation matrices or from the quaternion lift with trigonometric half-angle.

Work in one such subgroup temporarily. Let $T=\log(1/h)$ and $\rho=h^{2/3}$. The signed convex hull of the two axes contains a disk of uniformly positive radius in its plane. The local control bound and the cumulative whole-slot rounding argument of C §local aiming–4 apply to this two-axis star in dimension three. Hence for every fixed $R$, an element of Riemannian distance at most $R\rho$ from the identity has an actual two-letter word of error at most $a h$ and normalized length $O(\sqrt\rho)=O(h^{1/3})$. The constants may depend on $R$ and the lower angle margin. This also supplies approximations of all conjugators of radius $C\rho$ used below.

Two commutator estimates used below follow by differentiating group products in a fixed small chart. Conjugation of $\exp(sA)$ changes by $O(|s|\,d(V,\widehat V))$ as its conjugator varies, since the adjoint acts on $sA$. With a first factor of radius $O(s)$ frozen, varying the second factor of its commutator has Lipschitz constant $O(s)$ near the identity. For the latter estimate the right logarithmic derivative is a difference of two adjoint maps whose arguments are at distance $d(1,\exp(sA))$ by bi-invariance, as in the commutator estimate (20). The estimates remain uniform at arbitrarily small $s$.

### Two short steps at each scale

Fix any constant $C_0>0$. For every $t\ge T/3-C_0$ we construct two actual two-letter words with Lie logarithms whose lengths both belong to $[c_*e^{-t},C_*e^{-t}]$ for fixed $c_*,C_*>0$. Their axes have angle bounded away from $0$ and $\pi$. The comparability constants and angle margin can be chosen independently of $C_0$. The cutoff in $h$ and the cost constant may depend on $C_0$. Each word has normalized length

$$
 S(t)\le C h^{1/3}(1+t/T)^2.
 \tag{Q3}
$$

For $T/3-C_0\le t\le T$, take the power $\lceil e^{-t}/h\rceil$ of each original letter. The spacing is $h\le e^{-t}$, the axes are the original two, and the normalized length of either word is at most $2e^{-t}=O(h^{1/3})$.

For $T<t\le 8T/3$, choose $s=h\lceil e^{-t/3}/h\rceil$ and let $P_1,P_2$ be the corresponding powers about the original axes $A_1,A_2$. The ratio $h/e^{-t/3}$ is bounded above by $h^{1/9}$, so $s$ is uniformly comparable to $e^{-t/3}$. Use the two words $[P_i,[P_1,P_2]]$. Their logarithms are $s^3[A_i,[A_1,A_2]]+O(s^4)$ by the commutator estimate (19) applied twice. The two leading vectors have length $|[A_1,A_2]|$, uniformly bounded below. They are the images of $A_1,A_2$ under the scaled isometry given by bracketing on the right with the common perpendicular vector $[A_1,A_2]$. Thus they retain the original angle margin. Each word has a fixed number of factors $P_i^{\pm1}$ and normalized length $O(s)=O(h^{1/3})$.

Choose $c_*,C_*$ to cover both base ranges and the interval of relative sizes $[1,2]$. For $t>8T/3$, set $u=(t-2T/3)/2>T$ and use the first of the previously constructed words at $u$. Write it as $Q=\exp(sA)$, with $|A|=1$ and $s\in[c_* e^{-u},C_*e^{-u}]$. Choose two orthonormal vectors $B_1,B_2\perp A$. For either $B=B_i$, put

$$
 \gamma=\frac{3e^{-t}}{2s^2},\qquad V=\exp(\gamma B),\qquad
 Z=[Q,VQV^{-1}].
 \tag{Q4}
$$

Since $e^{-2u}=e^{-t}/\rho$, $\gamma$ lies between fixed positive multiples of $\rho$, and $s^2\gamma=3e^{-t}/2$.

In a neighborhood of $(s,\gamma)=(0,0)$, the logarithm of $Z$ vanishes to order two in $s$ for each fixed $\gamma$ and vanishes identically when $\gamma=0$. Factor out $s^2\gamma$ using Taylor's integral remainder twice in $s$ and once in $\gamma$. The value after dividing out those factors, at $(0,0)$, is $[A,[B,A]]=B$. The remainder is uniform over the compact orthonormal axis pairs. Therefore

$$
 \log Z=s^2\gamma\big(B+O(s+\gamma)\big).
 \tag{Q5}
$$

The coarse two-axis net supplies a word $\widehat V$ within $O(h)$ of $V$, at cost $O(h^{1/3})$. The two Lipschitz bounds of the two-axis estimate show that the two commutator logarithms differ by $O(s^2h)$. Relative to $s^2\gamma$ this is $O(h/\rho)=O(h^{1/3})$. Each resulting word consequently has length of its logarithm in $[e^{-t},2e^{-t}]$ for all sufficiently small $h$, and its axis tends uniformly to $B_i$. The axes are separated at each generation since that generation chooses two perpendicular vectors from one exact input axis.

Each output word has four copies of $Q$ or $Q^{-1}$ and four of $\widehat V$ or $\widehat V^{-1}$. Beyond the base range $t\le8T/3$ its normalized length satisfies $S(t)\le4 S(u)+C h^{1/3}$. In the recursion $u+2T/3=(t+2T/3)/2$. Iteration to the base range thus multiplies length by at most a constant times $(1+t/T)^2$. This proves (Q3).

### Local aiming with small conjugators

Let $Q_i=\exp(s_i A_i)$ be the two words at a common scale $s$, so $s_i/s\in[c_*,C_*]$ and their unit axes have a uniform angle margin. The map

$$
 F(X_1,X_2)=s^{-1}\log\!\left([\exp X_1,Q_1][\exp X_2,Q_2]\right)
$$

extends smoothly to $s=0$ with bounded first and second derivatives on a fixed small input ball. To see this, make $s_i/s$ independent positive parameters in their fixed compact interval, and divide by $s$ using the integral of the derivative in $s$ of the logarithm, which vanishes at $s=0$. Its derivative in $(X_1,X_2)$ at the origin is

$$
 DF(0)(X_1,X_2)=s^{-1}\sum_{i=1}^2(I-\operatorname{Ad}_{Q_i})X_i.
$$

At $s=0$ the summands are $-(s_i/s)[A_i,X_i]$. Their ranges are the two distinct planes $A_i^\perp$. The angle margin and the compactness of the normalized inputs give a right inverse of uniformly bounded norm, also for all small $s>0$. Compose with this right inverse. The resulting map of the three-dimensional Lie algebra has derivative equal to the identity at zero and a uniform second derivative bound. On a fixed small ball its derivative differs from the identity by at most $1/2$. The fixed-point map $Y\mapsto z-(F(JY)-Y)$ sends the ball $|Y|\le r$ to itself and is a contraction when $|z|\le r/2$. Taking $r=\rho$ yields the following fact. Every residual of distance at most $c_0s\rho$ from the identity is exactly a product $[g_1,Q_1][g_2,Q_2]$ with $d(g_i,1)\le C_1\rho$. Replacing each $g_i$ by an approximation within $\eta$ changes the product by at most $C_2s\eta$, from the two-axis estimate and bi-invariance. Both constants are independent of $s$ and $h$.

### Quadratic logarithmic cost of local approximation

Fix $R$ large enough for the exact conjugators of local aiming and the coarse nets of the two-axis estimate. Let $W(t)$ be the supremum, on $d(1,g)\le R\rho$, of the minimum normalized word length needed for error $e^{-t}$. Choose $a\ge1$ in the coarse error bound, put $t_0=T-\log a$, and use the coarse bound $W(t_0)\le C h^{1/3}$.

Consider one refinement from precision $e^{-u}$ to $e^{-t}$, for $t>u\ge t_0$. Remove the residual using local aiming with seed scale $s=M e^{-u}/\rho$, where $M$ is fixed sufficiently large for $c_0 M\ge1$. The seeds are available from the short-step construction at logarithmic scale $u-2T/3-\log M\ge T/3-\log(aM)$. The exact conjugators are within the ball for $W$. Approximating them to error $e^{-v}$ for $v=t-u+2T/3+B_0$ makes the terminal error at most $e^{-t}$, where $B_0$ is fixed large enough for $C_2 M e^{-B_0}\le1$.

For each fixed $K$ the net to precision $e^{-KT}$ follows by a bounded number of refinements, using the coarse word approximation for every conjugator. Take the grid $t_k=t_0+kT/4$. For $u=t_{k-1}$ and $t=t_k$ the needed conjugator exponent is $v=11T/12+B_0\le t_0$ at small $h$. The seed costs are $O_K(h^{1/3})$ through the first grid point at or above $KT$, since each seed's logarithmic scale is $O_K(T)$. Each refinement adds four such seed words and four coarse conjugator words. The number of stages is bounded in terms of $K$, establishing $W(t)\le C_K h^{1/3}$ for $T\le t\le KT$.

For $t>KT$ take $u=7t/8$ and $v=t/8+2T/3+B_0$ in the same correction. Using $W$ for the finer conjugators gives

$$
 W(t)\le W(u)+4W(v)+C h^{1/3}(1+t/T)^2.
 \tag{Q6}
$$

With a fixed large $K$ and small enough $h$, both arguments belong to $[T,t)$ and $v/t\le3/16$ for $t>KT$. The coefficient $(7/8)^2+4(3/16)^2=29/32<1$. The base net and induction in the decreasing arguments of (Q6) give

$$
 W(t)\le C h^{1/3}(t/T)^2\qquad(t\ge T).
 \tag{Q7}
$$

Indeed, for $t>KT$ the additive term is at most $C'(h^{1/3}t^2/T^2)$, and choosing the claimed constant at least $C'/(1-29/32)$ closes the estimate. The induction can be taken on the finite tree that terminates at $t\le KT$, since both children shrink by a fixed factor.

### The full Spin correction and endpoint

For an arbitrary $g\in G$, first use C (35) at error $a h$ and normalized length at most $d_D(1,g)+2h$. Its residual has logarithm $O(h)$ in the identity chart of the full Spin group. The selected horizontal basis $B_i(D)$ and its pairwise brackets span the complete Lie algebra by C (20), with uniform inverse basis constants. The product of their one-parameter exponentials in any fixed order has this basis as its differential at zero. The inverse function theorem with uniform constants expresses the residual as a product of $q_G=\dim G$ such exponentials, each of angle $O(h)$. This remains in the identity chart even when the target itself is near the other Spin lift. Each factor is in one of the exact Spin(3) subgroups specified above. For a horizontal direction choose any second selected letter, which exists because $m\ge2$. For a bracket choose its two defining letters.

Approximate each factor to $\epsilon/q_G$ by (Q7) with $t=\max(T,\log(q_G/\epsilon))$. The error of their product is at most $\epsilon$ by bi-invariance. Each factor has angle $O(h)\le R\rho$ for sufficiently small $h$, so its normalized cost is bounded by (Q7), uniformly over the original target. The sum of the $q_G$ costs proves the upper inequality in (Q1). The lower inequality is the original C (36), which holds for all tolerances in its local radius. Equation C (37) then replaces $d_D$ by $d_0$ with error $O(\sqrt D)$. Finally the added term in (Q1) vanishes exactly under (Q2). At $\alpha=1/6$ the squared logarithmic denominator remains, proving the stated equality endpoint.
:::

## The phase bands and the scope of the gate comparison

The exponent $c$ and the error/length mechanism $\delta\mapsto O(\delta^{3/2})$, $L\mapsto5L$, belong to classical Solovay–Kitaev commutator refinement [DN, §§4.2 and 5]. The contribution here is the target-uniform added **rescaled physical cost** for the actual $D$-dependent equal-slot alphabet: the local seed bound (22), its preservation under (23), and the sum (26). The frozen control-distance theorem [C, (7)–(9)] requires $\epsilon\geq C_{\rm round}h$ and in particular covers $D^a$, $0<a<2$. The present theorem covers every fixed power of $h$, the stated stretched exponentials, and the more general regime (7).

The frozen native waist excerpt [N] concerns a different endpoint-approximation problem. After common waist registration, the rational extension $(3+4i)/5$ gives a **fixed** dense $\operatorname{SU}(2)$ library of normalized tangent gates, with normalized words fixing the waist normal $i$ of the form $(ib\bar i,b)$. It approximates a supplied signed tangent lift in $\operatorname{SU}(2)$ within $\epsilon$, with projected tangent-operator error at most $2\epsilon$, and states the fixed-library Solovay–Kitaev length $O(\log(1/\epsilon)^c)$. At its short shape scale $t$, choosing $\epsilon=t^{2+\eta}$, $\eta>0$, preserves the second-order endpoint separation. The excerpt also records a logarithmic existence bound using its algebraic-library spectral gap. The frozen result quantifies the gate count in that fixed tangent library. Equations (4) and (5) quantify the cost for the moving Clairaut menu in the full Spin group.

The same excerpt's ordered integer construction exactly replays a **prescribed finite normalized word**, using prime tags and denominator clearing, so it realizes the endpoint of that word. Its literal fixed-priority 64-rule list, without that compilation, repeatedly selects its initially enabled gate and has only the accumulated actions $I,G,G^2$. The tagged replay has the precise alphabet, integer semantics, and rule costs stated in [N]. The common waist detours preserve the clock equalities of their paired routes. The reflected comparisons use the physical slot duration $2S(D,L;p,u_1)$. The relation between the two clocks and their registered operators remains open.

The existing arithmetic application remains conditional on exactly the frozen inputs and additional selector of [C, §7]. In this paragraph, $K\geq1$ is that source's fixed catalogue depth and $r$ its waist radius. With

$$
 z_\gamma=|\cos(\gamma\log2/2)|,\qquad
 p_\gamma=rz_\gamma/\sqrt2,\qquad y_\gamma=-\log z_\gamma,
$$

the prescribed multiplicity-weighted phase mass is

$$
 d\mu(y)=\frac{2\,dy}{\pi\sqrt{e^{2y}-1}},\qquad
 M(s)=\frac2\pi\arccos(e^{-s}),\qquad
 F_K=M(K\log\sqrt2),
 \tag{33}
$$

as in [C, (52)–(55)]. Values $z_\gamma=0$ give $y_\gamma=+\infty$ and lie outside the retained bands. For a fixed positive band margin $\sigma$, its retained set
$R_\sigma=\bigcup_{j=1}^K[(j-1)\log\sqrt2+\sigma,j\log\sqrt2-\sigma]$
has the same mass $\mu(R_\sigma)>F_K-\tau$ when chosen as in that source. The fine-tolerance theorem and the quadratic logarithmic precision theorem both apply on these same strict compact bands. In particular, the latter gives uniform convergence there for $\epsilon(D;p,j)=\exp(-b_0 h(D;p,j)^{-1/6})$ with fixed $b_0>0$. The inherited selector, the retained zero fraction, and the fixed-positive-scale upper bound are those in [C, §7].

## The meridional probe

::: {.proposition #thm-ou-clairaut-meridional-observed-cost title="Observed cost of the meridional probe" status="written-proof" proof="pf-ou-clairaut-meridional-observed-cost" source="Proposition 1" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4745"}
Let $\xi=F_A^{-1}e$ be the registered meridional unit vector. The minimum slot count to hit a spherical tolerance about a signed terminal vector is the infimum of the full-group counts over its exact observation fiber. The uniform full-group cost limit descends to this sphere. At the original meridional probe the differential is invertible on the horizontal rotations, and the two six-direction menus of [C] have different limiting costs to the same nearby observed target, despite equal projected centered inradii. An equatorial probe has rank one at first order. On a fixed covered strict compact family, the same small target parameter separates the two costs uniformly.
:::

::: {.proof #pf-ou-clairaut-meridional-observed-cost}

### The exact quotient of the slot count

Keep the geometry and signed whole-slot comparisons of *Control-distance limit for equal-slot Clairaut comparisons*. Use its notation $G=\operatorname{Spin}(m+1)$, $\pi:G\to\operatorname{SO}(m+1)$, $d_G$ with the normalization in (1), $h=\theta(D)$, the rescaled count $h\ell_\epsilon(D,g)$, and the limiting distance $d_0$ of the signed horizontal hull $\mathcal C_0$. Write $\xi=F_A^{-1}e$ for the registered meridional unit probe. The readout records all coordinates of the transported signed unit vector in the common departure frame, with spherical distance $d_S$. For each sphere point $q$, define

$$
 F_q=\{g\in G:\pi(g)\xi=q\},\qquad
 T_0^\xi(q)=\inf_{g\in F_q}d_0(1,g).
 \tag{R1}
$$

The probe count $\ell_\epsilon^\xi(D,q)$ is the least number of the same whole slots in a word $W$ satisfying $d_S(\pi(W)\xi,q)\le\epsilon$. For every $W\in G$,

$$
 \inf_{g\in F_q}d_G(W,g)=d_S(\pi(W)\xi,q).
 \tag{R2}
$$

The action map $g\mapsto\pi(g)\xi$ is 1-Lipschitz in these metrics. Indeed, for a skew matrix, its operator norm is the largest magnitude among its plane frequencies. The normalized Lie-algebra norm in the source is the square root of the sum of their squares. Applying the operator bound along a path gives the length inequality. For the reverse inequality, choose a rotation from $\pi(W)\xi$ to $q$ in their plane with angle equal to their spherical distance. At an antipodal pair any plane containing the pair's line suffices, and at equality use the identity. The standard lift of the rotation path from the identity has $d_G$-length equal to that angle. Left multiplying $W$ by its terminal lift gives an element of $F_q$, with the same path length by right invariance. This also gives a minimizing point in (R2).

Every feasible word for a full target $g\in F_q$ is feasible for the probe count by the first inequality in (R2). Conversely, each feasible probe word has an exact full-target lift $g\in F_q$ within the same tolerance by the second inequality and its attainment. Thus

$$
 \ell_\epsilon^\xi(D,q)=\inf_{g\in F_q}\ell_\epsilon(D,g).
 \tag{R3}
$$

Taking infima over each fiber in the chapter's uniform convergence theorem now gives

$$
 \sup_q |h\ell_{\epsilon(D)}^\xi(D,q)-T_0^\xi(q)|
 \ \le\ \sup_{g\in G}|h\ell_{\epsilon(D)}(D,g)-d_0(1,g)|.
 \tag{R4}
$$

In particular the chapter's quantitative upper and lower errors hold for the probe count with the same constants. This implication applies to any joint accuracy regime in which the full-group bound holds. It uses spherical error and includes both Spin lifts in each observation fiber. [Source, equations (1)–(8) and (14)–(19)](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)

### Reading the two equal-clock menus

Write $\mathfrak h_0=\operatorname{span}\mathcal C_0$, and let $F$ be the Minkowski norm of $\mathcal C_0$ in $\mathfrak h_0$. Put $w_A=F_A^{-1}w_0$, where $w_0=(a_0e+b_0X)/\sqrt{a_0^2+b_0^2}$ is the unit direction common to the limiting rotation planes in [C, (14)–(16)]. Then

$$
 \lambda=\langle w_A,\xi\rangle
 =\frac{a_0}{\sqrt{a_0^2+b_0^2}}>0.
$$

Horizontal generators project to skew matrices $w_A\wedge z$ with $z\perp w_A$. The linear map $\mathcal L(B)=d\pi(B)\xi$ takes $\mathfrak h_0$ to $T_\xi S^m$. On a generator it has value $\lambda z-\langle z,\xi\rangle w_A$. Orthogonal projection to $w_A^\perp$ therefore recovers $\lambda z$. Hence $\mathcal L$ is injective, and both spaces have dimension $m$, so it has a bounded inverse.

Fix $Z\in\mathfrak h_0$ and define $q_a=\pi(\exp(aZ))\xi$ for $a>0$. The constant control in the direction $Z$ gives $T_0^\xi(q_a)\le aF(Z)$. For the lower bound, choose a control $B(t)\in\mathcal C_0$ that reaches the fiber in time $T\le T_0^\xi(q_a)+a^2$, which exists by the two infima defining (R1) and $d_0$. In sphere coordinates the path satisfies $\dot q=d\pi(B(t))q$. Since $\mathcal C_0$ is in the unit ball for (1) of the source, this path has $|q(t)-\xi|\le t$. Integrating gives

$$
 q(T)-\xi=\mathcal L\!\left(\int_0^T B(t)\,dt\right)+R_T,\qquad
 |R_T|\le T^2/2.
$$

At the chosen target $q_a-\xi=a\mathcal L(Z)+O(a^2)$. The comparison of these two equal vectors and the inverse bound for $\mathcal L$ give

$$
 \left|a Z-\int_0^T B(t)\,dt\right|\le C(T^2+a^2).
$$

The integral is in $T\mathcal C_0$ by convexity. The norm $F$ is bounded by a constant times the Euclidean norm on $\mathfrak h_0$, since the hull contains a positive-radius ball there. Consequently $aF(Z)\le T+C'(T^2+a^2)$. The upper bound gives $T=O(a)$, so

$$
 \lim_{a\downarrow0}\frac{T_0^\xi(q_a)}{a}=F(Z).
 \tag{R5}
$$

The identity case $Z=0$ has zero cost. For the two six-direction menus, take the common $Z_*=A_0(r_0Y_{45^\circ})$ in (49) of the source. The probes start at the same $\xi$, and $q_a$ is the same target for both menus. The computed values of $F(Z_*)$ are $1$ and $\cos(15^\circ)/\cos(30^\circ)>1$. By (R5), all sufficiently small positive $a$ give distinct probe costs, and (R4) passes that difference to the limits of the actual whole-slot probe counts. This uses the original signed meridional readout and the same physical clocks as the full-group example. [Source, equations (42)–(50)](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)

The two projected velocity balls at $\xi$ also have the same inradius. In (42) of the source, the axial unit direction $v_0$ lies in the plane of $w_0$ and $e$. Its image under the transported horizontal map followed by $\mathcal L$ has unit length, since rotation by an infinitesimal angle in that plane moves any unit vector in the plane at unit speed. The transverse plane $E$ is perpendicular to both $w_0$ and $e$, and its image is scaled by $\lambda$ into a plane orthogonal to the projected axis. The projected balls are therefore orthogonal products of the same axial interval $[-|t_0|,|t_0|]$ and the transverse polygons scaled by $\lambda r_0$. Both centered inradii are $\min\{|t_0|,\lambda r_0/\sqrt2\}$ by the common transverse inradius in (44). Thus even the scalar inradius computed in the observed tangent sphere is identical for the two menus whose probe costs differ. [Source, product hull and inradius](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)

On a fixed strict compact family with the same menus and admissible positive prefix, $\lambda$ has a positive lower bound by (15), and the horizontal inradius has a positive lower bound by (19). These bound the two inverses used above, while $|Z_*|$ is uniformly bounded. The proof therefore gives $T_0^\xi(q_a)=aF(Z_*)+O(a^2)$ with a uniform remainder for each menu. A single sufficiently small $a>0$ separates the two costs on the entire family, using each experiment's own registered $q_a$. [Source, uniformity on the strict phase bands](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)

In the source's application, take the prescribed momentum selector (52) and the strict bands $R_\sigma$ of (55), denoting their margin by $\sigma$ to distinguish it from the step angle. For each fixed catalogue size $K$ and each mass tolerance $\tau>0$, the source chooses $\sigma$ so that the retained phases have limiting multiplicity-weighted mass $\mu(R_\sigma)>F_K-\tau$. Its compact-family result applies to the two fixed menus above and therefore to their uniformly separated probe costs on these retained phases. The phase measure uses the source's frozen classical RH and the fixed-base Landau limit. [Source, equations (52)–(55)](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)

### Changing the probe direction

For an arbitrary registered unit probe $\xi'$, the same derivative is

$$
 (w_A\wedge z)\xi'=\langle w_A,\xi'\rangle z-\langle z,\xi'\rangle w_A.
$$

Write $\xi'=\lambda' w_A+\mu v$, with $v$ perpendicular to $w_A$ and $\mu=\sqrt{1-(\lambda')^2}$. When $\mu=0$ any such unit $v$ suffices. The derivative sends $v$ to the unit vector $\lambda' v-\mu w_A$ and multiplies vectors perpendicular to both $w_A,v$ by $\lambda'$. Its singular values are $1$ and $|\lambda'|$ repeated $m-1$ times. For $\lambda'\ne0$, the operator norm of its inverse is $1/|\lambda'|$. This is the maximum first-order amplification when recovering the underlying horizontal velocity from a perturbed readout.

For the meridional probe, the body profile gives $-f''(u_1)=2f_1+1$ and $1-f'(u_1)^2=(2f_1+1)^2/2$. In the source's notation $\alpha=H_p(u_1)^{-1}=f_1\sqrt{f_1^2-p^2}/p$, so the first-order coefficients in (15) give $a_0/b_0=2\alpha/(2f_1+1)$. Its inverse derivative norm is therefore

$$
 \lambda^{-1}=\frac{\sqrt{(2f_1+1)^2+4\alpha^2}}{2\alpha}.
$$

At fixed $f_1$, this grows as $(2f_1+1)/(2\sqrt{2f_1(f_1-p)})$ as $p\uparrow f_1$ through strict momenta, since $f_1/p\to1$ and $f_1^2-p^2=(f_1-p)(f_1+p)$. This is a limit of the derivative in the limiting frames at strict momenta, with $D$ sent to zero first at each fixed $p$. [Source, body profile and curvature coefficients](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)

If $\xi'\perp w_A$, the image is the line spanned by $w_A$. The instantaneous velocity ball is then a centered interval of radius $\max_{z\in F_A^{-1}\mathcal K_0}|\langle z,\xi'\rangle|$, where $\mathcal K_0$ is the source's signed hull of horizontal vectors in (18). These derivative images give precisely the attainable first-order velocities. Constant controls give every point of the image, and averages stay in $\mathcal C_0$ as time tends to zero, with integrated trajectory error bounded by $T^2/2$ as above. At the probe $F_A^{-1}v_0$ the two directional menus give the identical interval $[-|t_0|,|t_0|]w_A$. At the probe $F_A^{-1}Y_{45^\circ}$ the radii are $r_0$ and $r_0\cos15^\circ$, since in the second transverse polygon the closest available direction to $45^\circ$ is $30^\circ$. These are statements about instantaneous velocities at departure. [Source, signed hull and menu angles](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)

:::

## Conditioning under the prescribed zero phases

### Inversion factor in the chosen phase bands

Put $r=(\sqrt2-1)/2$, $b=\frac12\log 2$, $f_j=r e^{-jb}$ for $j\ge1$. The cited construction chooses the split level with radius $f_j$, and from a positive ordinate $\gamma$ forms

$$
 y=-\log|\cos(\gamma\log2/2)|,\qquad
 p=r e^{-y}/\sqrt2 .
$$

Write $y=(j-1)b+s$ on band $j$, with $0<s<b$. Then $f_j/p=e^s$. The chapter's frozen classical RH, fixed-base Landau limit, and analytic-multiplicity counting give the limiting phase measure

$$
 d\mu(y)=\frac{2\,dy}{\pi\sqrt{e^{2y}-1}},\qquad
 \mu([0,z])=\frac2\pi\arccos(e^{-z}).
 \tag{C1}
$$

Below the observable is evaluated at each strict $p$ in the $D\downarrow0$ geometry. At that split, write $\alpha=H_p(u_j)^{-1}=f_j\sqrt{e^{2s}-1}$ for the inverse angular arclength derivative, and write $a_0,b_0$ for the two positive leading coefficients of the rotation direction. The profile identities $-f''(u_j)=2f_j+1$ and $1-f'(u_j)^2=(2f_j+1)^2/2$, together with the coefficients in (15), give $a_0/b_0=2\alpha/(2f_j+1)$. [Fixed G.10 source, equations (11)–(16), (52)–(55)](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)

The meridional inverse-norm formula from the preceding section now gives the amplification at a fixed strict momentum.

$$
 A_j(s)=\sqrt{1+\frac{(2f_j+1)^2}{4 f_j^2(e^{2s}-1)}}.
 \tag{C2}
$$

Equation (C2) uses the horizontal norm in (1) and the Euclidean norm on the probe tangent space. The common prefix registration preserves both norms and their corresponding inner products.

### Distribution of the inversion factor

Fix $0<\sigma<b/2$. Write $R_{\sigma,J}=\bigcup_{j=1}^J[(j-1)b+\sigma,jb-\sigma]$ and $R_{\sigma,\infty}=\bigcup_JR_{\sigma,J}$. Set $A(y)=A_j(s)$ for $y\in R_{\sigma,\infty}$.

::: {.proposition #thm-ou-clairaut-phase-conditioning title="Reciprocal phase tail of probe conditioning" status="written-proof" proof="pf-ou-clairaut-phase-conditioning" source="Proposition 2" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4746"}
There are positive constants $c_\sigma,C_\sigma$ such that, for all sufficiently large $t$,

$$
 \frac{c_\sigma}{t}\le
 \mu\{y\in R_{\sigma,\infty}:A(y)>t\}
 \le\frac{C_\sigma}{t}.
 \tag{C3}
$$

The same event has the stated $\mu$-mass as its limiting multiplicity-weighted fraction of positive zero ordinates, for each fixed threshold $t$. Moreover,

$$
 \lim_{J\to\infty}\frac1J\int_{R_{\sigma,J}} A(y)\,d\mu(y)
 =\frac{e^b}{\pi r}
 \left(\sqrt{1-e^{-2(b-\sigma)}}-\sqrt{1-e^{-2\sigma}}\right)>0 .
 \tag{C4}
$$

:::

::: {.proof #pf-ou-clairaut-phase-conditioning}

To prove (C3), throughout the trimmed interval of $s$ use $A_j(s)\asymp_\sigma e^{jb}$ from (C2). Also, the density in (C1) is $(2/\pi)e^{-y}/\sqrt{1-e^{-2y}}$, so each trimmed band has mass comparable to $e^{-jb}$, uniformly in $j$. The lower comparison for $A_j$ makes every band past $\log(t/c)/b$ belong to the event, with $c>0$ a fixed lower comparison constant. The upper comparison excludes all bands below $\log(t/C)/b$. Both geometric sums are comparable to $1/t$. In each retained band (C2) decreases strictly with $s$, so a fixed threshold gives an interval or an empty event there. The finite union through band $J$ has a boundary of $\mu$-measure zero, and its weighted zero fraction converges by (C1). The possible contribution of later bands is bounded by the fraction with $y\ge Jb$, which converges to $\mu([Jb,\infty))\to0$. Letting $J\to\infty$ proves the asserted fraction for the full event. In particular the limiting first moment of $A$ on the retained set diverges. The same tail estimate holds after conditioning on the retained set, whose mass is positive.

For (C4), the density times (C2), at $y=(j-1)b+s$, converges uniformly on $[\sigma,b-\sigma]$ to

$$
 \frac{e^b}{\pi r}\frac{e^{-s}}{\sqrt{e^{2s}-1}}.
$$

Indeed $e^{-jb}A_j(s)$ tends uniformly to $1/(2r\sqrt{e^{2s}-1})$, and the density multiplied by $e^{jb}$ tends uniformly to $2e^b e^{-s}/\pi$. The integrand $e^{-s}/\sqrt{e^{2s}-1}$ is the derivative of $\sqrt{1-e^{-2s}}$. Each band integral tends to the right-hand side of (C4), and the Cesàro mean has the same limit. The coefficient tends to $1/(\pi r)$ as the margin tends to zero after this calculation.

The largest inversion factor on the first $J$ retained bands is of order $e^{Jb}$, while the phase mass with $y\ge Jb$ is $(2/\pi)\arcsin(e^{-Jb})$ and is of order $e^{-Jb}$. This comparison concerns the high-band tail. The discarded margins have their own mass. The calculation takes the geometric limit at each fixed strictly admissible momentum before evaluating conditioning under the phase law. The proposition gives a law for that coefficient and a fixed-threshold occurrence limit. A common finite step on the infinite catalogue, or a measurement-noise law, would require additional hypotheses.

:::

## References

- **[C]** *Control-distance limit for equal-slot Clairaut comparisons*, the [immutable control-distance chapter at revision f4b2636c55](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md) in G.10. Its definitions (1)–(6), physical geometry and expansions (14)–(20), local correction (21)–(24), full-Spin diameter (25)–(26), current-alphabet rounding (28)–(35), lower bound (36), and compact-family distance transport (37) are the mathematical premises used here. Its §7 and (52)–(57) specify the separate inherited arithmetic application. The chapter itself pins the geometry sources *Sharp comparison counts under a common Clairaut clock* and *Direction Rank and Scale Coverage under a Common Clairaut Clock*, including their equation-level dependencies.
- **[DN]** Christopher M. Dawson and Michael A. Nielsen, *[The Solovay–Kitaev algorithm](https://arxiv.org/abs/quant-ph/0505030v2)*, arXiv:quant-ph/0505030v2, especially §§4.2 and 5. Attribution is to classical fixed-library balanced-commutator refinement and the exponent $\log5/\log(3/2)$. The local estimates and moving-alphabet cost needed in this note have been proved here.
- **[K]** Greg Kuperberg, *[Breaking the cubic barrier in the Solovay–Kitaev algorithm](https://arxiv.org/html/2306.13158v2#S4.SS2)*, arXiv:2306.13158v2, §§4.2–4.3. The short-step construction and the use of separate refinement scales are the methods used here.
- **[MN]** Malkoun and Nahlus, Journal of Lie Theory **27** (2017), 1027–1032, DOI **10.5802/jolt.980**, Theorem B, Corollary C, and Lemma 2.3, on orthogonal Cartan subalgebras and the commutator image. The balanced-commutator section above supplies the quantitative argument for real skew matrices used here.
- **[N]** *A common waist frame and exact integer execution of its gate words*, the [frozen native waist section at revision faafe43fb0](https://github.com/the-omega-institute/trureturing-books/blob/faafe43fb08baf5bba0a93d7040adc31f77e5a4c/books/omega-unification/en/appendix-a-arc-body-transport.md#ou-short-waist-native-replay), in particular its fixed rational tangent-library paragraph, logarithmic endpoint-existence paragraph, and “Ordered integer execution.” Its linked Books source for ordered divisibility semantics is chapter 16 of *Omega Math* at revision `31ca62e13aefed1802c1fb0e38df5f2dd981b10d`, lines 116–124, as recorded in that excerpt.
