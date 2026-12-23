# I.1.1 Common prefactors and absolute scales in theta chains {#sec-ou-common-prefactor}

The [local coefficient bounds in I.1](appendix-b-inert-theta-coefficients.md) control integrality at individual primes. To connect them to an entire theta chain, two further questions arise: whether one normalization serves every twist and every column, and which absolute scales remain in the final reading. The first determines whether different outputs come from the same row; the second determines their values, norms and local valuations.

A simple linear calculation separates the questions. Suppose $F$ is linear and one coherent collection of witnesses gives $W=CV$ and $Y=aF(W)=aCF(V)$, with $\lambda=aC\ne0$. Setting $c_0=d_0/\lambda$ gives $c_0Y=F(d_0V)$. The right side can be evaluated by expanding the finite numerator $d_0V$, leaving $\lambda$ in the proof. If $F=\Gamma F_{\rm bare}$, however, the answer remains $\Gamma F_{\rm bare}(d_0V)$: eliminating the common normalization does not eliminate the absolute scale. This section applies that observation to the original seesaw witnesses, projected Poincare rows and their actual lifts.

The argument has the grade of a **conditional handwritten derivation and reuse of existing proofs**. The cited source declarations supply their stated premises and identities; the assembled application has not separately undergone Lean compilation, axiom-closure checks or kernel replay. Programs producing finite coefficients, complete cuts, class representatives, character labels and primitive theta values remain explicit effective-input obligations. Mathematical correspondence, finite-precision evaluation, acquisition and certification of a family, and physical realization are treated separately. No physical samples or complete realization of unification are supplied here.

## I.1.1.1 Fixed configuration and calibration {#sec-ou-cp-fixed}

Quantify first over every admitted parameter set $P$ and every $D:\mathrm{Data}(P)$, then fix that $D$ throughout an application. Its field $E$, embeddings, CM and Weil data, $N,\pi,\pi_G$, characters, frames, gradings, levels, weights, branching matrix, columns, ramified columns, Poincare map, finite group $G$, good idempotent $e_0$, row space, $\mathrm{iotaAtLevel}$ and $\Theta$ retain their original meanings. The [configuration and choices][src-data] and [index and twist types][src-index] specify these objects. Auxiliary expressions do not define replacement Data.

$$
\begin{aligned}
p&=D.\varrho+1,\qquad m=D.m=2p,\qquad n_j=k+j(t_D+1),\\
k&=D.k,\quad t_D=D.t=5D.r,\quad f=D.f,\\
b_{\rm cut}&=D.\mathrm{cutBound}=g_{\rm Prod}^{\,f n_m^2},
\qquad d_0=b_{\rm cut}^{\,2m}>0,\\
A_g&=\mathrm{goodProjTranslate}(g)\circ\mathrm{Poin}\circ J_{\rm ram}.
\end{aligned}
$$

Here $J_{\rm ram}$ is the original inclusion of ramified columns into columns and $\mathrm{Poin}=D.\mathrm{poincare}$. The positive integer $b_{\rm cut}$ differs from the real scale $b=D.b$. The row space is the range of the actual $e_0$ action. A complex unit means a nonzero complex number; neither modulus one nor being a unit at every place is implied.

A twist $\theta$ always has the original $D.\mathrm{Twist}$ type, including its tame character, finite set $Q$, nontriviality at every place in $Q$, conjugate disjointness and conductor coprimalities. Write $q_\theta=\theta.\mathrm{levelNorm}$. Uses of $\Theta$ retain the original $D.\mathrm{MFoldTwist}$ type, its power conditions and coercions. An arbitrary character cannot be substituted.

Write $\mathrm{Adm}(A,q,d,H,B;r)$ for the [original coefficient predicate][src-coeff]. A finitely supported complex coefficient function $r$ must have support in $A$; for **every** $t$, $d\,r(t)\in\mathrm{integralAway}(q)$; and, if proposition $H$ holds, for **every** field automorphism $\sigma$ of $\mathbb C$, $\sum_t|\sigma(r(t))|\le B$. The subring $\mathrm{integralAway}(q)$ requires norm at most one under every unital ring map $\mathbb C\to\mathbb C_\ell$, for every prime $\ell$ coprime to $q$. This is a universal symbolic integrality condition, not a numerical test.

Put $\Phi_{t,j}=D.\mathrm{translateDatum}(t,j)$ and $V_t=D.\mathrm{reducedVacuum}(t)$, and, for $c\in\mathbb C^\times$, define calibration using the original linear operations:

$$
\begin{aligned}
L_{\theta,\phi}(w)
 &=\mathrm{TensorChain.lift}
   (\mathrm{liftInPairs}(\mathrm{liftKernel}(\theta).\mathrm{lift}),\phi,p,w),\\
F_{\theta,\phi}(w)&=\mathrm{restrictToY}(L_{\theta,\phi}(w)),\\
\mathrm{SS}_D(c)\quad\Longleftrightarrow\quad&
 \forall\theta:D.\mathrm{Twist}\ \exists\Psi_\theta,\
 \mathrm{Good}(\theta,\Psi_\theta)\ \land\\
&\forall\phi:D.\mathrm{ramifiedColumns},\
 \iota_\theta(\mathrm{Poin}(cJ_{\rm ram}\phi))
 =B_\mu(\theta,\Psi_\theta)(J_{\rm ram}\phi).
\end{aligned}
\tag{1}
$$

The predicate $\mathrm{Good}(\theta,\Psi)$ means precisely the three clauses of [Data.IsGoodDatum][src-good-def]. First, $\mathrm{Adm}(\mathrm{admissibleTranslations}(q_\theta N),q_\theta,1,Q=\varnothing,\exp(x^{60});\Psi)$. Second, the entire weighted pure tensor satisfies $\mathrm{IsJointlyInvariant}$. Third, for every smooth algebraic form $\phi$ on $X_0$, the original $\mathrm{chainComb}$ equals the $\Psi$-weighted chain of $p$ paired lifts with data $\mathrm{pairTranslates}(\mathrm{projOnFinPart}(\mathrm{piPlaces},\Phi_t))$. The second clause tests all level tuples with $a_j=1$ for $j\ge m$ and every linear contraction of the whole pure tensor. The finite projection and $\mathrm{translateSum}$ at $N$ in the third clause are essential.

The quantifier order in (1) is decisive: **one** $c$ precedes **all** $\theta,\phi$, and the **one** $\Psi_\theta$ for each twist precedes **every** ramified column for that twist. Goodness alone is not seesaw calibration. We do not require $c$ to equal the unit selected by $D.\mathrm{seesaw.choose}$; the later family consumer accepts any same-$D$ family meeting its hypotheses. The output also requires no comparison of selected scalars, faithful row action, field embedding of the native carrier or inverse-$\Theta$ algorithm.

## I.1.1.2 The common factor and its nonvanishing {#sec-ou-cp-nonzero}

Choose one coherent collection with the [full specifications used by Data.seesaw][src-seesaw], before all twists and columns. Choose $C$ and its specification from `exists_isAdmissibleComb_reducedVacuum`; choose the last-stage map $R_{\rm top}$, its conversion to $\mathrm{restrictToY}$ and coefficient functional $c_{\rm top}$ from `exists_last_stage_map`; choose $T(\xi)$ satisfying the universal `unfoldStage_even` identity; finally apply `exists_isAdmissibleComb_unfolding` to $\xi\mapsto c_{\rm top}(T(\xi))$ and choose $a,w_\theta$. Retain every invariance, period, integrability and admissible-combination specification accompanying those choices. Independently optimized existential values cannot replace this collection.

The original unfolding specification has denominator one and size at most $b_{\rm cut}^m$ at $Q=\varnothing$. Combining it with the reduced-vacuum specification by the [bind rule for admissible combinations][src-comb] gives finite coefficients $r_\theta$:

$$
\begin{aligned}
S_\theta(y)&=\mathrm{pure}(\mathrm{evaluatedDatum}(\theta,y),p),
\qquad W_\theta=w_\theta(S_\theta),\\
W_\theta&=C V_\theta,\qquad V_\theta=\sum_t r_\theta(t)V_t,\\
\mathrm{Adm}\bigl(\mathrm{admissibleTranslations}(q_\theta),
 q_\theta,d_0,Q=\varnothing,b_{\rm cut}^{\,m};r_\theta\bigr)&.
\end{aligned}
\tag{2}
$$

The stagewise level invariance of $W_\theta$ is retained. Equation (2) does not say that these coefficients have been computed. For every twist and ramified column, the same collection gives:

$$
\begin{aligned}
\mathrm{liftChainY}_{\theta,m}(\mathrm{Poin}(J_{\rm ram}\phi))
 &=aR_{\rm top}(L_{\theta,\phi}(W_\theta)),\\
\iota_\theta(\mathrm{Poin}(J_{\rm ram}\phi))
 &=aC F_{\theta,\phi}(V_\theta),\qquad \lambda=aC\ne0 .
\end{aligned}
\tag{3}
$$

The first line is obtained before applying the conversion and linearity of the last-stage map to obtain the second. In detail, test against every top form $\Xi$. The [terminal even unfolding identity][src-unfold] supplies $T(\xi)$; the [last-stage specification][src-degree] expresses the terminal Bessel period as $c_{\rm top}(T(\xi))$ times $\langle\Xi,R_{\rm top}(L(S_\theta(y)))\rangle$. Thus the same coefficient function satisfies the universal premise of `exists_isAdmissibleComb_unfolding`. Its conclusion is $a$ times the corresponding inner product at $W_\theta$. Inner-product extensionality gives equality of top forms. The displayed source choice is $R_{\rm top}=\mathrm{ofAlgForm}\circ\mathrm{restrictToY}$, so conversion back gives (3). Finite reduced-vacuum expansion and linearity yield the same identity. No integrals are reordered beyond the identities already used in those declarations.

To prove $\lambda=aC\ne0$, no numerical separation bound is needed. If $\lambda=0$, equation (3) kills $\iota_1(\mathrm{Poin}(J_{\rm ram}\phi))$ for every ramified column. By [iota_principalRep][src-gradings], every principal-representation translate also vanishes. Expand the actual finite group-algebra element $e_0$, retaining $|G|$ and every coefficient, to obtain $\Theta_1(A_g\phi)=0$ for every $g,\phi$. The declaration [volume_iota_eq_prod_liftVolume][src-volume] gives a nonzero squared norm determinant of $\Theta_1$ on the same row space. Its kernel characterization makes $\Theta_1$ injective, hence every $A_g\phi=0$.

This contradicts the [original filling theorem][src-filling] with scalar $c=1$ and the zero row subspace. The image of $\mathrm{ramifyingOp}(\mathrm{univ})$ is exactly the ramified columns. If every $A_g$ vanishes, every corresponding composite has all columns as the preimage of zero. The filling bound instead limits its dimension to $(1/2+b^{-2})\dim(\mathrm{Column})$. The columns have positive dimension by $\mathrm{columnCoords.nontrivial}$, and the Data scale inequalities give $b>2$, so that coefficient is strictly below one. The declaration `finrank_rows_ne_zero` ensures positive row dimension and makes the zero-subspace dimension fraction zero. The contradiction proves $\lambda\ne0$, hence $a\ne0$ and $C\ne0$.

This holds for **every** coherent collection satisfying the full original specifications. Within each collection one product serves all twists. Products from different collections need not be identified. No nonzero lower bound, computable name or uniform startup deadline follows.

There is also an original ordered-integral expression for the scalar. In [Grading.exists_integral_eq_sum_over_cut][src-integral], the order is $\forall A,a\ \exists\kappa\ \forall P,y,J,T,b$: the scalar precedes the cuts. Its exhibited $\kappa$ integrates against a density built from the original proper-action cutoff $\beta_A$; $\eta_A$ is Haar measure normalized by $A\cap\mathrm{besselFin}$. In the original backward order,

$$
\begin{aligned}
\alpha_A(g)&=\int \beta_A(g,s)\,d\eta_A(s),\qquad
 \mu_A=\mathrm{withDensity}(\mathbb P,\alpha_A),\\
f_m(\xi)&=c_{\rm top}(T(\xi)),\\
f_j(\xi)&=\int f_{j+1}(\mathrm{update}(\xi,j,z))\,d\mu_{A_j}(z)
 \quad(j=m-1,\ldots,0),\\
A_0&=\mathrm{chosenLevel},\quad A_j=K_f\ (j>0),\qquad
a=f_0(1),\quad \lambda=Ca .
\end{aligned}
$$

Here $\mathbb P$ is the source probability measure. The actual Lean integration conventions remain in force. Existence and integrability do not give a quadrature program. Runtime twist cuts are unnecessary merely to name this scalar, although their universal correctness remains part of the seesaw proof.

## I.1.1.3 Denominator clearance and the finite numerator {#sec-ou-cp-numerator}

Nonvanishing permits the proof-level unit

$$
c_0=\frac{d_0}{\lambda}\ne0,\qquad
c_0aC=d_0,\qquad Z_\theta=d_0V_\theta=c_0aW_\theta .
\tag{4}
$$

Multiplication by the integer $d_0$ preserves support, while $d_0r_\theta(t)$ belongs to the original $\mathrm{integralAway}(q_\theta)$, giving denominator one. At $Q=\varnothing$, every automorphism fixes the natural integer $d_0$, and the total conjugate modulus is at most $d_0b_{\rm cut}^m=b_{\rm cut}^{3m}$. Since $m=2\varrho+2$, this is exactly the allowance $d_0b_{\rm cut}^{2\varrho+2}$ in `exists_isGoodDatum_of_invariant`.

The invariance of the whole tensor $W_\theta$ survives multiplication by $c_0a$. Equivalently, cancel nonzero $C$ in $W_\theta=CV_\theta$. No separate invariance of each reduced vacuum is assumed. The [original Good construction][src-good] therefore supplies $\Psi_\theta$ and, for every smooth input,

$$
L_{\theta,\phi}(Z_\theta)
 =\mathrm{chainComb}(\theta,\Psi_\theta,\mathrm{translateDatum},m,\phi)
 \quad\text{for all smooth }\phi .
\tag{5}
$$

Combining (3)-(5) proves $\mathrm{SS}_D(c_0)$ without selected-scalar comparison or extra normalization loss. The Good proof first expands each reduced vacuum using its literal $\mathrm{translateSum}$, retaining roots of unity and finite projections. Support becomes $\mathrm{admissibleTranslations}(q_\theta N)$ and the denominator away from $q_\theta$ is one. The original Data inequality bounds the empty-$Q$ size by $\exp(x^{60})$ under every automorphism. Tensor contraction transports joint invariance, and `projOnFinPart_pairTranslates` supplies the original `chain_at_N`. This does not arbitrarily rescale an already good datum. Numerical approximation cannot establish these exact properties.

An explicit finite numerator recipe is available under the primitive-program hypotheses below. For $j<m$, take the original stable cut $T_j(\theta)$ and covering multiplicity $M_j(t)$. Expand the recursion over $y_j\in T_j$, with $y_m=1$ and unused components equal to one:

$$
\mu_\theta(y)=\prod_{j<m}M_j(y_j)^{-1},\qquad
r_\theta(t)=\sum_y\mu_\theta(y)r_{\theta,y}(t),\qquad y_m=1 .
\tag{6}
$$

On the cuts, $M_j$ is a positive finite integer dividing a power of $q_\theta$. Its specification also controls multiplicity everywhere unfolding can be nonzero, uniformly over ramified columns, real parameters and history variables. When $Q$ is empty, $M_j=1$ and the source proof bounds each stage's cardinal contribution by $b_{\rm cut}$. Thus $\sum_y|\sigma(\mu_\theta(y))|\le b_{\rm cut}^m$ for every $\sigma$.

For each such $y$, the pair-coefficient program must return a list representing $S_\theta(y)=C\sum_t r_{\theta,y}(t)V_t$, with $\mathrm{Adm}(\mathrm{admissibleTranslations}(q_\theta),q_\theta,d_0,Q=\varnothing,1;r_{\theta,y})$. Its $C$ must be the same constant as in (2), before all $y,\theta$. Products of pair lists followed by the original name, moved-vacuum and Fourier expansions give (6). Binding their estimates gives exactly (2); neither phases nor denominators can be discarded.

To expand $V_t$, for every $i<p$ enumerate all $z_i:X_{2i+1}\to\mathrm{piPlaces}\to\mathbb Z/N\mathbb Z$. The original [translateSum][src-names] adds last column $-\mathrm{residueOverN}(z_i)$ at stage $2i$ and last row $-\overline{\mathrm{residueOverN}(z_i)}$ at stage $2i+1$, with all other added entries zero. Compose with $t$ using the actual finite Heisenberg law to obtain $t'(t,z)$ and the character product $\zeta(t,z)$:

$$
\begin{aligned}
V_t&=\sum_z\zeta(t,z)
 \bigotimes_{i<p}\bigl(\Phi_{t'(t,z),2i}\otimes
                         \Phi_{t'(t,z),2i+1}\bigr),\\
L_N&=N^{\,f\sum_{i<p}n_{2i+1}}\le N^{\,f n_m p},\\
\Psi_\theta&\ \longleftarrow\
 [(t'(t,z),\,d_0r_\theta(t)\zeta(t,z)):t\text{ in (6)},\ z].
\end{aligned}
\tag{7}
$$

The phase $\zeta$ is defined by that source composition law, with its literal signs and conjugations. A program must evaluate the finite character expression from its conductor and exact lattice data; an arbitrary phase is not an input. Its factors have finite order and all conjugates have modulus one. The arrow in (7) means that the finitely supported aggregate of the list is $\Psi_\theta$. Duplicate tuples and zero expressions may remain. Finite summation and the triangle inequality retain the same bounds without runtime analytic zero tests.

For fixed $D$ and every valid encoded twist, total programs meeting the specifications below would make (7) a total finite output while leaving $C,a,c_0$ unevaluated. To preserve one $c_0$ across queries, each actual pair must have one $C_i$ before all $n,y,\theta$, and all cuts must use the same $A_j$ and measure normalization. Per-query normalization choices are insufficient. The recipe itself produces no such programs or coefficient representatives.

## I.1.1.4 Absolute vacuum, jet and restriction scales {#sec-ou-cp-scales}

Fix every action, frame and map of $D$, and set

$$
\begin{aligned}
K&=P.\mathrm{vacuumScale}(D.s),\qquad
 Z=\overline{D.\pi_G}\,P.\mathrm{jetScale}(D.s),\\
r_\pi&=\prod_\tau\Phi_\tau(\overline{D.\pi})^{-D.\mathrm{branchExp}(\tau)},\\
R_{\rm vac}&=\sum_{j<m}n_jn_{j+1},\\
J_{\rm jet}&=\sum_{j<m}\mathrm{boxes}(D.\kappa,n_{j+1}),\qquad
\mathrm{boxes}(D.\kappa,n)=\sum_\tau\sum_{0\le h<n}hD.\kappa(\tau,h).
\end{aligned}
$$

The boxes sum includes every infinite place and uses the **target rank** of each lift. Branching exponents remain signed integers, including negative values. The definition of [intVacuum][src-vacuum], linearity of the Heisenberg action and [schurJet_jetSeries_eq_smul][src-branching] give

$$
\begin{aligned}
\phi^0_{t,j}
 &=\mathrm{heisFinPart}(t_j)(\mathrm{vacElem}(\mathrm{Hom}(X_j,X_{j+1}))),\\
M^0_j(\theta,t;g,h)
 &=\mathrm{toLin}'\!\left(\mathrm{schurJet}(D.\kappa,
   \mathrm{jetSeries}(1,\omega_{\theta,j}(g,h)\phi^0_{t,j}))\right),\\
\Phi_{t,j}&=K^{n_jn_{j+1}}\phi^0_{t,j},\\
M_j(\theta,t;g,h)
 &=K^{n_jn_{j+1}}Z^{\mathrm{boxes}(D.\kappa,n_{j+1})}
    M^0_j(\theta,t;g,h).
\end{aligned}
\tag{8}
$$

Only the datum scalar and Taylor-argument scale have been stripped; $\omega$ is unchanged. The map $\mathrm{Kernel.lift}$ is linear in the datum and uses $\mathrm{classIntegral}$ with $\mathrm{vol}(\mathrm{columnLevel}(j))=1$. Induction through all $m$ stages, followed by the finite $\Psi$ sum and final restriction, gives

$$
B_\mu(\theta,\Psi)(\phi)=\Gamma_D B_{\rm bare}(\theta,\Psi)(\phi),
\qquad
\Gamma_D=r_\pi K^{R_{\rm vac}}Z^{J_{\rm jet}}\ne0 .
\tag{9}
$$

The auxiliary expression $B_{\rm bare}$ uses $M_j^0$ with the same branching matrix, $\mathrm{borderU}$, class measures and original coefficients. The restriction factor $r_\pi$ occurs once after the chain. The reduced vacuum has scale $K^{R_{\rm vac}}$, since every one of the $m$ data occurs once across the $p$ pairs. Summing the integer ranks also gives

$$
R_{\rm vac}
 =mk^2+kd\,m^2+\frac{d^2m(m-1)(m+1)}3,\qquad d=t_D+1 .
\tag{10}
$$

The integer sum is the implementation definition. The closed form follows by summing $1,2j+1,j(j+1)$. For $m=2$ it is $n_0n_1+n_1n_2$. No asymptotic or limit is involved.

Each factor is nonzero: `Parameters.kappa₀_ne_zero` gives $K\ne0$; [`jetScale_ne_zero`][src-generator] gives the nonzero jet scale; the norm $g_0g_1$ of $\pi_G$ is nonzero; and $\pi\bar\pi=N>0$. Every field embedding preserves nonvanishing, so $\Gamma_D\ne0$. This supplies no effective separation bound for the CM choices.

Equation (9) is homogeneity of one fixed expression, not a comparison after changing CM curves, periods, Bessel frames, characters or Data. The indefinite lifts in $\mathrm{iotaAtLevel}$ retain their $\mathrm{stdLevelIndex}$ factors; Poin retains $\mathrm{columnCoords}$ and its Weyl-Bessel choice. Neither has been rescaled by (9). The composite with the [original restriction map][src-column] must include $\Gamma_D$ internally in the scaled jets or explicitly through (9). The common $\lambda=aC$ is different from $\Gamma_D$.

In ordinary complex norm, multiplication by $\Gamma_D$ multiplies norms by $|\Gamma_D|$ and squared Gram covolumes of $n$ vectors by $|\Gamma_D|^{2n}$. Under an automorphism or a $p$-adic embedding, its respective image is required. Bounds for the bare expression do not replace the original all-conjugate or local bounds. The consumer below always uses original Good and original $B_\mu$.

## I.1.1.5 The exact lift of a projected Poincare row {#sec-ou-cp-composite}

Expand the actual group-algebra element over its finite support $E_0$. For $c$ satisfying $\mathrm{SS}_D(c)$, every $g,\phi$, every original MFoldTwist $\theta$, finite adelic output point $h$, and explicitly encoded rational query multiplier $q$ satisfy

$$
\begin{aligned}
e_0&=\sum_{s\in E_0}e_s[s],\qquad P_g^c(\phi)=cA_g(\phi),\\
\bigl[\Theta_\theta(qP_g^c(\phi))\bigr]\!(h)
 &=q|G|\sum_{s\in E_0}e_s\,
 \bigl[B_\mu(\theta,\Psi_\theta)(J_{\rm ram}\phi)\bigr]
       (h\,\mathrm{groupLift}_\theta(sg)).
\end{aligned}
\tag{11}
$$

The equality is for the underlying algebraic-form value of $\Theta$; its codomain membership remains that of the same fixed row. To prove it, start with [goodProjTranslate][src-bessel]: it is $|G|$ times the range restriction of the $e_0$ action, composed after $\mathrm{principalRep}(g)$. Expanding the group algebra gives $\mathrm{principalRep}(sg)$. Apply `iota_principalRep` and (1) term by term to $\mathrm{Poin}(c\phi)$, then use right translation in the algebraic-form representation. The argument becomes $h\,\mathrm{groupLift}_\theta(sg)$. The identity [iota_goodProjTranslate_apply][src-monomial] confirms this order explicitly. The group order, coefficients and product $sg$ are literal. No inverse map, faithful group action or surjectivity is needed.

With $c=c_0$ and (7), the outputs at different twists are images of **one semantic row** $c_0A_g(\phi)$, even without effective names for $c_0$, Poin, $\mathrm{columnCoords}$ or the row coordinates. Independently normalized answers for different twists cannot replace that common realization.

Under the original joint invariance and free-level hypotheses, $B_\mu$ has a complete finite class expression. For every $j<m$, choose representatives $r_{j,a}$ for **all** classes in $C_j$. The original Data rank/level result makes the class automorphism groups trivial. The measure remains the normalization of $\mathrm{Kernel.lift}$ with $\mathrm{vol}(\mathrm{columnLevel}(j))=1$. Then

$$
\begin{aligned}
B_\mu(\theta,\Psi)(\phi)(h)
={}&r_\pi\,\mathrm{branchingMatrix}
 \sum_{a_0\in C_0,\ldots,a_{m-1}\in C_{m-1}}\ \sum_t\Psi(t)\\
&\quad M_{m-1}(\theta,t;r_{m-1,a_{m-1}},r_m)\cdots
 M_0(\theta,t;r_{0,a_0},r_{1,a_1})\,\phi(r_{0,a_0}),\\
C_j&=\mathrm{StdClasses}(\mathrm{columnLevel}(j)),\quad
c_j=|C_j|,\quad r_m=\mathrm{borderU}(h).
\end{aligned}
\tag{12}
$$

Equivalently, replace each $M_j$ by $M_j^0$ and the leading $r_\pi$ by $\Gamma_D$.

The proof first contracts the **whole** invariant tensor. Its simultaneous action under every internal level tuple is trivial by $\mathrm{IsJointlyInvariant}$, and the input column is fixed by level zero. Kernel equivariance gives rational invariance, with adjacent weight actions canceling. After the other variables are contracted or integrated, the entire remaining weighted sum is therefore right-invariant under that stage's level. At free levels the stabilizer denominator is one, so normalized $\mathrm{classIntegral}$ is the class sum. Iterate in the original integration order, moving only finite sums through integrals. This is the [full induction in sum_chain_mem_nsmul][src-names] with its equalities retained; [exists_chain_eq_sum][src-good-def] is its actual Data specialization.

A per-$t$ matrix product is an arithmetic intermediate. It need not be a level-invariant form and cannot individually be subjected to the class-integration rule. Only after the equality for the whole weighted sum is proved may it be distributed into the finite arithmetic expression (12). Nonfree levels, incomplete representatives or changed volumes require their corresponding weights and do not support this unweighted formula.

For finite queries, a direct circuit runs through $t$ and all class tuples, evaluates the $m$ matrices, applies them successively to $\phi(r_{0,a_0})$, applies the branching matrix and $r_\pi$, and accumulates. It performs that evaluation at each argument $h\,\mathrm{groupLift}(sg)$ from (11), then sums with weights $q|G|e_s$. There is no Poincare truncation, analytic zero test, favorable-twist selection or inversion of $\lambda$.

## I.1.1.6 One family and the short-form and long-form consumers {#sec-ou-cp-family}

The [ShortAndEnough proof][src-short] can be used for any nonzero $c$ satisfying $\mathrm{SS}_D(c)$. This is reuse of the proof, not a literal renaming of source definitions that use $\mathrm{seesaw.choose}$. Put

$$
H=\mathrm{mainHeight}-m\,\mathrm{remainder}
       +\mathrm{logB}\,\mathrm{budget},\qquad
R_{\rm dim}=\mathrm{rowDim},\quad C_{\rm dim}=\dim_{\mathbb C}(\mathrm{Column}).
$$

There are a rational $q>0$, maps $B_g$ and a set $S$ of ramified columns such that

$$
\begin{gathered}
q\in\mathbb Q,\quad q>0,\quad B_g=qP_g^c,\quad
S\subseteq\mathrm{integralRamified},\quad
\mathrm{span}_{\mathbb C}S=\mathrm{ramifiedColumns},\\
\forall\phi\in S\ \forall g\ \forall\sigma\in\mathrm{Aut}(\mathbb C),\
 \mathrm{normSqAt}_\sigma(\Theta_1(B_g\phi))\le e^H,\\
\forall t\subseteq G\text{ finite}\ \forall n\
 \forall y:\mathrm{Fin}(n)\to\mathrm{rows},\
 \bigl(\forall i,\ y_i\in\mathrm{image2}(B,t,\mathrm{integralRamified})\bigr)
 \ \Longrightarrow\
 \mathrm{IndexLe}(y,|t|C_{\rm dim}\mathrm{budget}).
\end{gathered}
\tag{13}
$$

Here $\mathrm{integralRamified}$ is the original set of ramified columns integral at every prime and every PadicPlace above it. The full meaning of $\mathrm{IndexLe}(y,\delta)$ is that there is **one** $e:\mathbb N\to\mathbb R$ with $\sum_{\ell\in U}e(\ell)\le\delta$ for every finite set $U$ of natural numbers; for every prime $\ell$, every PadicPlace $\iota$ above it and every actual MFoldTwist $\theta$ with $\gcd(\ell,\theta.\mathrm{levelNorm})=1$, there is an $n\times n$ matrix $u$ over the valuation ring with $e^{-e(\ell)}\le|\iota(\det u)|$ and every $\Theta_\theta(\sum_k u_{ik}y_k)$ integral at $\iota$. The local matrix may depend on $\ell,\iota,\theta$; the same $y,e$ serve all of them.

To prove (13), use (1) where `short_forms` uses its seesaw equality. Its rational $q$ is constructed from the finite prime set $\mathrm{nonsplitPrimes}\cup\{N\}$ and integers $\lfloor\mathrm{allowedLoss}(\ell)-\mathbf1_{\ell\in\mathrm{nonsplitPrimes}}\mathrm{gain}(\ell)\rfloor$, independently of $c$. The declaration `span_short_ramifiedColumns` gives a short integral spanning set. Apply `weylNormSq_Bmu_le` to the same $\Psi_1$, then the original projection estimate, `heightPerRow_le`, the floor inequality and `sum_allowedLoss_mul_log_le` to obtain the norm bound.

The critical local quantifier order is in [exists_indexDvd_Bmu_divisible][src-local]: a source module is chosen for a prime and place before **all** twists and **all original Good data**. Substituting (1) therefore gives the same IndexLe specification for every finite $y$ in the indicated images. No new coarse-floor algorithm or rational-normalizer producer is introduced. Numerical $q$-weighted output still requires effective production of $q$.

The filling theorem works for every nonzero $c$. Its few-translates consequence selects finite $t$, with image span dimension at least $(1-4/b^2)R_{\rm dim}$ and the first bound below. Since $q\ne0$ preserves images and $S$ spans all ramified columns, a finite basis $y=(y_i)$ can be selected from the **same** $\mathrm{image2}(B,t,S)$:

$$
\begin{gathered}
|t|C_{\rm dim}\le5R_{\rm dim}\log(1+b^2),\\
\mathrm{LinearIndependent}_{\mathbb C}(y),\qquad
(1-4/b^2)R_{\rm dim}\le n\le R_{\rm dim},\\
\delta\le5R_{\rm dim}\log(1+b^2)\mathrm{budget},
\qquad\mathrm{IndexLe}(y,\delta).
\end{gathered}
\tag{14}
$$

This is existence selection, not a produced label list or rank algorithm. For this **same family**, (13) bounds every vector at every automorphism. The [Gram-Hadamard estimate used in LongForms][src-long] gives

$$
\forall\sigma\in\mathrm{Aut}(\mathbb C),\
 \mathrm{covolumeSq}(\Theta_1\circ y,\sigma)\le e^V,\qquad V=nH .
\tag{15}
$$

The actual [Data.integral_forms_long][src-long] accepts any same $y$ satisfying independence, the lower bound on $n$, $\mathrm{IndexLe}(y,\delta)$ and (15) for every $\sigma$, and concludes

$$
R_{\rm dim}\bigl(\mathrm{mainHeight}
                -3\,\mathrm{logB}\,\mathrm{budget}\bigr)\le V+2\delta .
\tag{16}
$$

Its proof internally uses the fit-twist family from `exists_isFitFamily`. That existence supplies neither an effective algorithm nor an acquired physical family. Taking $c=c_0$, equation (11) describes precisely the lifted output for this conditional family route. It does not produce $t,S$, basis labels, numerical $q$, row coordinates, effective index witnesses at every prime/place/twist, rank certificates or all-automorphism Gram certificates. A numerical norm at one embedding, a finite twist census or an approximate determinant cannot replace those universal hypotheses. Separately attainable optimal families also cannot be combined into the one family in (14).

## I.1.1.7 Effective inputs and stronger scalar outputs {#sec-ou-cp-inputs}

The following sufficient interface for finite lifted-composite evaluation applies to every fixed $D$ and every valid finite encoded list of twists, ramified columns, group elements, query points and rational errors. It is not an implementation of that interface. Every program must be total on its declared domain, have a same-$D$ correctness proof, and supply computable nondecreasing bounds for code/evidence length, argument/output length, bit work, **the program's own workspace**, latency, setup and delivery. Finiteness, compactness and existence theorems supply none of these bounds. A wrapper also does not decide arbitrary program totality or universal mathematical proof validity.

**A. Arithmetic and literal choices.** Produce exact field polynomials, isolated embeddings, integral bases, ideals and local residue presentations, lattice/splitting/frame matrices, conductors and actual additive/multiplicative character algorithms. Every $N,\pi,\pi_G$, weight, index set, level, CM curve/period choice and branching matrix must correspond to the original $D$. Ceilings, selected primes, roots, integral bases and class choices require exact certificates, not only real names. Canonical alternatives need a proved comparison to the literal choices. Target normalizers, rows, $B_\mu$ operators, primeError, remainder, heights and desired-sign answers are not primitive inputs.

**B. Pair-coefficient frontend.** For each of the actual $p$ pairs, use A to produce a finite translation/coefficient list for every admissible input to [IsAdmissibleEval][src-eval]. One proof-level $C_i$ per pair must precede every coprime $n$, bound proposition and weighted translation. The list must satisfy the original support, denominator $|\widehat{\mathcal O}/\beta|^{(|X|+|\mu|+2)|X'|}$ and size at most one under every automorphism. It must construct the finite name/Fourier and moved-vacuum expansions and zero-or-finite-order coefficient selectors. Neither phase values nor an evaluation map may be supplied as an oracle.

In [zeroTermFin_finHeisOp_vacElem][src-edge], the unresolved operation is a lattice/frame decomposition and a zero-or-root-of-unity coefficient, uniformly in $y$, with $C_3$ before all $y$. The constant term zeroTermFin uses the source-selected adapted real Weil transform. Elementary character formulas can evaluate a returned decomposition; producing that decomposition and its common-factor certificate remains necessary. A residue-ring loop alone does not do so. Compose the per-pair lists and reduced-vacuum proof to obtain (2), including the conversion from bare-vacuum $C_i$ to the original scaled-vacuum $C$. Equation (7) needs no numerical $C_i$ or $C$ at runtime.

**C. Stage cuts and multiplicities.** Produce representatives of every $T_j(\theta)$, finite action/quotient tables and positive $M_j$, with the **entire** `exists_stage_cut` specification. It covers every possible nonzero unfoldStage support, all ramified columns and real parameters. Fixed $A_j$ precede $\theta$; covering tested samples is insufficient. For $j>0$, the original proof passes through adapted flag valuations, $\mathrm{componentOn}(Q)\circ\mathrm{invFun}(\Phi_Q)$ on a finite bounded valuation box, [integral Witt correspondence in EqualLinesOrbit][src-orbit], and a finite orbit transversal/saturation.

One sufficient implementation would decide realization of every bounded signature, return an original finite adelic representative or a nonrealizability certificate, and compute congruence radii and quotient tables. Positive search without a terminating negative case gives no deadline. Other certified complete cut constructions are allowed. At $j=0$, retain the original chosenLevel. Once a correct finite presentation exists, multiplicities can be computed by table operations; testing whether a target period vanishes is not permitted. Finite ncard or compactness is not this program.

**D. Definite classes, projector labels and algebraic operations.** Produce complete $C_j$ representatives for every $j<m$, together with the original free-level and measure identifications. [ClassReps][src-classes] constructs Fintype through ofFinite, which is not a listing algorithm. Use the actual finite goodTuples/tupleIdem construction to produce residue-group encodings, $e_s$, its character labels and groupLift/right-product operations. An $e_0$ operator answer is not primitive. Generate an exact finite branching matrix, or carry it as primitive arithmetic choice data with proof of equality to the original branching choice; it cannot be selected to fit outputs. Produce input-column value programs on $C_0$ from finite coordinates and level/ramification evidence. A column is a legitimate query parameter, but its name does not establish production, universal integrality or shortness.

**E. Primitive theta evaluation.** From the original CM curve/differential, period/lattice/section/frame data and exact finite Heisenberg/Weil words, generate names for Taylor coefficients to the finite orders needed by schurJet. Supply absolute tails, continuity/precision moduli, magnitude bounds and equality to the actual vacElem/jetSeries. Finite Schur polynomials, word expansions and matrix contractions are subsequent processing. A source theta series with certified moduli is admissible; arbitrary kernel entries, theta-integral answers, $B_\mu$/row values and universal operator answers are not. The defining and effectivity import closure of the source theta series is not proved here.

E may supply the original scaled Taylor coefficients with all CM factors included. Alternatively it may supply unit-Taylor bare coefficients and $\Gamma_D$, or primitive factors sufficient to compute it. Any adequate certified presentation is allowed. No separate names for $K,Z,r_\pi$ are required if their exact product/action is already included. For (7), $a,C,C_i,C_3,\mathrm{normUnit},c_0$, their inverses and nonzero margins may remain proof-only. Universal coherence, nonvanishing and Good certificates may also be non-executable proofs.

A name for $c_0$ itself or row coordinates before $\Theta$ is a stronger output. Given a total disk name $L(j)$ with $|L(j)-\lambda|\le2^{-j}$ and a nonvanishing proof, for $\epsilon>0$ scan until

$$
\begin{aligned}
&\max(|\operatorname{Re}L(j)|,|\operatorname{Im}L(j)|)>2\,2^{-j},\\
&\beta=\max(|\operatorname{Re}L(j)|,|\operatorname{Im}L(j)|)-2^{-j}>0,\\
&e=2^{-s}\le\min\!\left(\frac\beta2,
              \frac{\epsilon\beta^2}{4d_0}\right),\qquad
\left|\frac{d_0}{L(s)}-\frac{d_0}{\lambda}\right|
 \le\frac{2d_0e}{\beta^2}.
\end{aligned}
$$

Every $j$ with $2^{-j}<|\lambda|/8$ passes, and $\beta$ is a certified lower bound for $|\lambda|$. Rounding $d_0/L(s)$ with an additional error at most $\epsilon/2$ gives total error at most $\epsilon$. The scan uses rational comparisons, not exact real-zero tests or a preloaded target separation. Work depends on the first successful $j$ and leaf-name costs; nonvanishing alone gives no uniform deadline.

Producing a name for $\lambda$ still requires the original parametric terminal coefficient from the [dense-range/closed-range argument in DoubleLiftValue][src-double], the original reduced-vacuum constants, and effective data for the ordered source integrals of the second section. On infinite-mass quotients, child errors need integrable weights: if the error is at most $E_{j+1}w_j$ and $\int w_j\le M_j$, propagated error is at most $M_jE_{j+1}+\eta_j$. Absolute tails, moduli, weights and computed bounds must come from primitive programs. Uniform pointwise error alone is insufficient. No scalar name or separate scalar engine is supplied here. The composite route avoids those scalar-name obligations while retaining the actual primitive inputs, including B-E.

## I.1.1.8 Finite postprocessing, joint errors and resources {#sec-ou-cp-resources}

Assume A-E have instances with universal certificates and total resource bounds. Use binary integer/rational encodings. Exact finite character values may use cyclotomic expressions with isolating and source certificates and their own total approximation routines. For every finite input list and rational $\epsilon>0$, or integer precision requesting $\epsilon=2^{-p}$, the output is a value enclosure in ordinary complex coordinate norm at the declared embedding. It is not an exact algebraic-integrality or rank decision.

First generate certified cuts, pair lists and multiplicities, then expand (6)-(7) by finite products and sums, retaining duplicates if desired. If $c_j^{\rm cut}=|T_j|$ and $s_i$ bounds the full pair-list length including name/moved-vacuum expansions, a sufficient pre-aggregation bound is

$$
S_\theta\le
 \left(\prod_{j<m}c_j^{\rm cut}\right)
 \left(\prod_{i<p}s_i\right)L_N .
\tag{17}
$$

Charge every item, multiplicity division, finite-character operation, multiplication by $d_0$ and serialization. Binary powering constructs $d_0$. Materializing it requires $1+\lfloor\log_2d_0\rfloor=O(m\log_2(b_{\rm cut}+1))$ bits, not just the encoding length of its exponent.

For each $\theta,g,\phi,h$, evaluate (12) at all $|E_0|$ points required by (11). Successive matrix-vector operations use a constant times $\sum_{j<m}w_jw_{j+1}$ scalar operations per class tuple and datum; the branching matrix uses another $w_mw_Y$. For $N_{\rm req}$ finite query/row labels, a sufficient arithmetic count apart from primitive generation and evaluation is

$$
O\!\left(
 N_{\rm req}|E_0|S_{\max}C_{\rm prod}
 \left(1+m+\sum_{j<m}w_jw_{j+1}+w_mw_Y\right)\right),
\quad
C_{\rm prod}=\prod_{j<m}c_j,\quad w_j=|\mathrm{WeylIndex}(X_j,\kappa)|.
\tag{18}
$$

For unequal twist supports, use the explicit sum of their counts. Add group/argument construction, exact coefficient programs, every Schur-polynomial construction and every primitive Taylor-name call. When lists are expanded, the input length of a succinct weight or residue description is not the full output cost.

A joint precision schedule covers coefficients, phases, Taylor data, columns, scales and projector errors, including cancellation. Build the finite addition/multiplication expression for every output coordinate. Reciprocal algebraic branch factors first need nonzero margins generated from exact isolated embeddings; at $e\le\mathrm{lower}/2$, pay reciprocal error $2e/\mathrm{lower}^2$ inside their names. No reciprocal of $\lambda$ occurs. Repeated or binary multiplication retains the full precision effect of powers.

For a bound, symbolically expand the remaining syntax without testing analytic coefficients for zero. A leaf has term count and degree $(N,d)=(1,1)$; addition adds term counts and takes the maximum degree, while multiplication multiplies counts and adds degrees. Signs are scalar leaves. A-E must supply an a priori rational $U\ge1$ bounding every exact leaf, including rational $q$, $|G|$, branching entries and $e_s$. In the factored presentation expand $K,Z$ and algebraic powers for this bound; in the scaled-jet presentation their bounds and errors are already in E. Evaluate exact constants when $d=0$; otherwise use $\max(1,d),\max(1,N)$.

If every leaf error is $\eta\le1$, telescoping a product bounds each exact or approximate intermediate factor by $U+1$. The error of one monomial is at most $d(U+1)^{d-1}\eta$. Thus

$$
C_{\rm coord}=Nd(U+1)^{d-1},\qquad
|\mathrm{error}_{\rm coord}|\le C_{\rm coord}\eta,\qquad
\eta\le\min\!\left(1,\frac{\epsilon}
 {4\max(1,D_{\rm out})C}\right),\quad
C=\max_{\rm coord}(1,C_{\rm coord}).
\tag{19}
$$

Here $D_{\rm out}$ is the scalar output-coordinate count. Integer comparisons select the least binary query precision meeting that rational inequality. Exact rational operations on returned centers followed by rounding with total $\ell^1$ error at most $\epsilon/2$ give total error at most $\epsilon$. Euclidean coordinate error is no larger. A Weyl/level norm request needs the produced actual norm-comparison bound as an extra multiplier. Ordinary complex precision controls neither arbitrary discontinuous automorphisms of $\mathbb C$ nor $p$-adic embeddings; the consumer still needs exact universal symbolic evidence.

The fixed finite computation graph contains all calls. Let $Q_{\rm rat}$ count **all** expanded integer/rational primitives, including loop counters, power/precision selection, comparisons, shifts, rounding, serialization and arithmetic in (6)-(12). Equations (17)-(18), finite Schur-expression sizes and actual input/output bit bounds generate it by finite additions and products. Let $w_0$ cover all initial, scheduled and returned rational bit bounds, including shift lengths. Expand primitives so operand length obeys $w\mapsto4w+16$. Induction gives the following conservative schoolbook bounds:

$$
\begin{aligned}
W&=16^{Q_{\rm rat}+1}(100w_0+16),\\
\mathrm{Work}\le{}&
 \mathrm{Setup}+\mathrm{Validation}+\mathrm{Delivery}
 +\sum_{\rm calls}T_{\rm call}
 +10^6(Q_{\rm rat}+1)(W+1)^3,\\
\mathrm{Space}\le{}&
 \mathrm{Resident}(\mathrm{code,evidence,input,output})
 +\sum_{\rm calls}S_{\rm call}
 +10^6(Q_{\rm rat}+1)(W+1)^2 .
\end{aligned}
\tag{20}
$$

The quantities $T_{\rm call},S_{\rm call}$ cover the suppliers' entire program work and workspace, not just returned string lengths; maxima over scheduled argument/precision lengths may be used. Sequential execution can replace sums of mutually exclusive workspaces by their maximum, but (20) is safe without that optimization. Streaming class tuples still needs counters, current matrix/vector buffers and accumulators. Storing every matrix pays the full table space. The crude bound $W$ need not be materialized, but construction of every schedule integer actually used is charged.

The serial deadline is setup/validation/delivery plus all supplier latencies and arithmetic time bounded by Work in the declared machine model. Each supplier returns its value/certificate or declared failure within its bound. Under A-E every valid encoded query terminates correctly. If a concrete supplier reports failure, return failure by its bound and withhold the enclosure/correspondence claim. There are no replacement draws or hidden retries. The wrapper infers no arbitrary program or proof soundness and does not claim to detect every silent statistical or certificate error.

Arithmetic postprocessing itself spends no source copies or physical samples. These are conditional finite-loop upper bounds, not measured seconds, polynomial complexity in succinct input length, feasibility, speedup or Pareto dominance. As $D$ grows, class counts, supports, weights, $d_0$, derivative orders, scale magnitudes and inverse algebraic margins may grow. No uniform $h\to0$, unbounded-height, infinite-query-family or finite whole-law certificate follows. Finite evaluation of supplied labels also does not acquire the family in (14).

## I.1.1.9 The same arithmetic target and the native observation boundary {#sec-ou-cp-native}

The composite correspondence does not construct $D$ from native observations or replace the effective-test construction for the arithmetic remainder. The [definition and finite-sum identity for primeError][src-prime] and [remainder_eq][src-short] require the parameters of the **same configured object**:

$$
\begin{aligned}
A&=D.a,\quad M=P.N_0,\quad d=P.d,\quad
 t=\#\mathrm{thick},\quad u=\#\mathrm{tops},\\
x&=\exp(\mathrm{logX}),\quad y=\exp(\mathrm{logX1}),\quad
 \ell=\mathrm{chowlaSelbergConst}(d),\quad g_z(n)=(1/n-1/z)_+,\\
Q_{xy}&=\sum_{n=2}^{A}\Lambda(n)(1-\chi_K(d,n))
 \left\{t\,\mathbf1_{n\equiv1\pmod M}(g_x(n)-g_y(n))+u g_y(n)\right\},\\
\mathrm{remainder}
 &=A\left\{Q_{xy}-\frac{t(\log x-\log y)}{\varphi(M)}
                   -u\log y+u(1+\ell)\right\}.
\end{aligned}
\tag{21}
$$

Admitted Data also ensures $0<x,y\le A$. The counts $t,u$ differ from $t_D$ in the ranks. The factor $\Lambda$ occurs once, including every prime power and its actual Legendre weight. Only the same-modulus-$M$ logarithmic-derivative constant cancels in the difference. The modulus-one constant is $-1-\ell$. Neither primeError, remainder nor the desired sign is an input.

The exponent in the family bounds (13)-(16) must be distinguished from the exact height base:

$$
\begin{aligned}
\mathrm{budget}&=fA(\mathrm{logB})^3,\\
E_{\rm top}&=u\{m(\mathrm{jetSize}(A)-\mathrm{mainAsk})-A\log N\},\\
U_D&=\mathrm{mainHeight}-m\,\mathrm{remainder}+\mathrm{budget},\\
\mathrm{heightPerRow}
 &=\mathrm{mainHeight}-m\,\mathrm{remainder}+E_{\rm top}
  =U_D-\mathrm{budget}+E_{\rm top},\qquad E_{\rm top}\le\mathrm{budget}.
\end{aligned}
\tag{22}
$$

With the [original heightPerRow definition][src-size], this is the exact calculation inside `heightPerRow_le`. It gives $\mathrm{heightPerRow}\le U_D$, not equality with $U_D$. The short-family exponent uses $\mathrm{logB}\,\mathrm{budget}$, which differs from the budget term in $U_D$.

The [original bigOmega definition][src-different] and [Data.jetSize][src-data] give the shared-scalar check

$$
\begin{aligned}
J_0&=\sum_\tau w(0,\tau),\quad
 F_{\rm fac}=\sum_\tau\log(w(0,\tau)!),\\
c_\Omega&=\log\!\left(\frac{(2\pi/\mathrm{rootDisc}(E))}{g_{\rm Prod}}\right),
\quad Q_{\rm dir}=\sum_\tau\mathrm{primeSum}(\mathrm{nominalWeight}(\tau),\tau),\\
R_0&=\mathrm{remainder}-Au\ell,\qquad k_{\rm rank}=D.k,\\
U_D&=mk_{\rm rank}(F_{\rm fac}-J_0c_\Omega-Q_{\rm dir})
      -mR_0+\mathrm{budget}-m(k_{\rm rank}J_0+Au)\ell,\\
\Delta U_D&=-m(k_{\rm rank}J_0+Au)e
 \quad\text{when the same }\ell\text{ changes by }e .
\end{aligned}
\tag{23}
$$

With other $D$ fields fixed, $E_{\rm top}-\mathrm{budget}$ is independent of $\ell$. Numerical exact height still requires joint evaluation of that correction, $Q_{\rm dir}$, all discrete weights/roundings/places and other scales. A remainder interval, a finite composite name and basis existence cannot manufacture them. Errors in shared inputs must be propagated on the same realization with summed sensitivities. Separately attainable optima are not jointly attainable by implication. The existing effective-test construction retains its conditional evidence grade; no program for it is produced here.

On the native side, fix

$$
q_h=\frac{1-14h^2+2h(i+2j+3k)}{1+14h^2},
\quad h\in\mathbb Q,\quad0<h\le1/100,\qquad T_{A,B}q=Aq\overline B .
$$

The 24 Hurwitz units are $H_{\rm H}=\{\pm1,\pm i,\pm j,\pm k\}\cup\{(\pm1\pm i\pm j\pm k)/2\}$. The alphabet consists of the eight half-units with positive scalar part, $A_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$, $\alpha\in\{-1,1\}^3$. Order $\alpha,\beta$ lexicographically with $-1<1$. An address has number $8\iota(\alpha)+\iota(\beta)$, where $\iota(\alpha)=4(\alpha_1+1)/2+2(\alpha_2+1)/2+(\alpha_3+1)/2$. Retain all 64 ordered bilateral occurrences. The full signed orbit has 288 states and its antipodal quotient 144 rays. Only the strict **signed** guard $0<\operatorname{Re}(\bar qT_{A,B}q)<1$ is legal, and only legal terms use the raw duration $\tau=-\log u$. The weight is $w=1$ and the original gain changes only the P7 exponent. Zero/negative illegal overlaps have zero weight without logarithm evaluation. Absolute-value/positive-part guards, a uniform-64 kernel and forced words are excluded.

The channel remains the full four-body old49 detector. For an ordinary ray represented by $x+b$, with $x>0,r=|b|>0$, body registration is $((1+r-x)/2,(x+r-1)b/(2r))$. The scalar ray is the past tip and the entire pure-imaginary projective plane the future tip. Centers are the 12 Hurwitz rays, each represented with first nonzero coordinate positive and ordered lexicographically by twice its coordinates. Choose the first center $c$ maximizing absolute inner-product score, orient so $\langle c,q'\rangle>0$, then choose the first maximum absolute axis score of $\operatorname{Im}(\bar cq')$ in the order $(1,1,1),(1,1,-1),(1,-1,1),(-1,1,1)$. A zero relative imaginary vector takes the first axis; a pure-imaginary ray emits tip directly. Labels are tip and the center/axis pairs. All four body coordinates participate. Repeated exposures at one time are one label with multiplied factors.

The native ray group here is $G_{\rm ray}=(H_{\rm H}\times H_{\rm H})/(\{\pm1\}\times\{\pm1\})$; the signed operator group quotients only simultaneous sign reversal. Neither is identified with the arithmetic group $D.G$. The native small parameter $h$ also differs from the Data weight gap $D.h=2D.r^8$.

The geometry in $G_{\rm ray}$ gives the actual 48 three-ray fibers $gK$, where $K=\{1,k_0,k_0^{-1}\}$, $k_0=[T_{s_0,s_0}]$ and $s_0=(1+i+j+k)/2$. The center at $Lq_h\bar R$ is $[L\bar R]$ and the relative axis is $\operatorname{Ad}_R(1,1,1)$; its Hurwitz-conjugation stabilizer is exactly that three-element subgroup. Freeness of the ray action makes a within-cell stay equivalent to a moving-frame increment in $K$. The eight letters inject into $H_{\rm H}/\{\pm1\}$. Their pairs represent no identity increment; the other two elements have unique representatives 63 and 0. Precisely those two maximal legal occurrences stay in the cell, and the shortest exits are 27 and 36. Using these addresses algebraically exposes no address, mark or moving frame to the detector. All 64 overlaps, including zero weights of illegal occurrences, remain in the fixed-$h$ holding law.

$$
U_c=1-\frac{ch^2}{(1+14h^2)^2},\quad
\delta_h=-\log U_{12},\quad d_2=-\log U_{52},\quad
\Delta_h=d_2-\delta_h,\quad c_h=\frac{\log(1/\delta_h)}{\Delta_h},
\quad \kappa_h=\frac{c_h}{\gamma_*},\quad r_\xi=\frac{|\gamma_\xi|}{\gamma_*},
\quad s=c_h r_\xi=\kappa_h|\gamma_\xi| .
$$

The quantity $\gamma_*=\min_\xi|\gamma_\xi|>0$ is the least absolute ordinate in the actual support. Its existence separately uses compact zero finiteness and exclusion of height zero; RH alone does not supply it. The [original full-body registration][src-native-body] and [channel contract][src-native-law] supply the registration and probability semantics respectively; the particular finite-orbit classification retains handwritten-derivation grade.

P7, conditional on the same selected zero occurrence $\xi$ and its **full pre-draw history**, gives legal probabilities proportional to $e^{-s\tau_b}$. Iterated conditioning yields product moving-frame increments within a component. Decomposing a finite exit index by its integer values proves its restart law. Mixing over $\xi$ does not give IID increments; no additional stopping-time or independence theorem is supplied here.

The prior draws the actual signed nontrivial-zero divisor **once per whole path**, retaining analytic orders and copies. Folding both signs for general known Cauchy parameters gives exactly

$$
\begin{aligned}
W(z)&=\frac{a_0}{a_0^2+(u_0-z)^2}
       +\frac{a_0}{a_0^2+(u_0+z)^2},\qquad a_0>0,\quad u_0\in\mathbb R,\\
Z_{\rm prior}&=\sum_{z>0}\mathrm{multiplicity}(z)W(z),\\
\mu\{z/\gamma_*\}&=\frac{\mathrm{multiplicity}(z)W(z)}{Z_{\rm prior}} .
\end{aligned}
\tag{24}
$$

The normalizer $Z_{\rm prior}$ differs from jet scale $Z$ and tensor $Z_\theta$. Exponent $s$, ratio $r$, absolute height $z$, counting multiplicity, one path, the whole law and independent whole-path preparations are distinct objects. No equal-sign-mass assumption or extra $\pi$ factor is introduced.

In the [original pending-edge preparation][src-native-pending], $Q_{h,\xi}$ is the two-sided stationary addressed epoch law, $\sigma_a$ shifts the raw-time origin, and $\rho_\xi=a_0/[Z_{\rm prior}(a_0^2+(u_0-\gamma_\xi)^2)]$ is the signed occurrence weight retaining copies:

$$
m_{h,\xi}=\mathbb E_{Q_{h,\xi}}\tau_0,\qquad
P_{h,\xi}(F)=\frac1{m_{h,\xi}}\,
 \mathbb E_{Q_{h,\xi}}\int_0^{\tau_0}F(\sigma_a\omega)\,da,\qquad
P_h=\sum_\xi\rho_\xi P_{h,\xi}.
$$

P8 is the stationary suspension of a two-sided full history, normalized by **each component's own mean**, retaining the length-biased pending edge. Regrouping its occupation integral between exits gives the complete visible stay and actual stationary age/residual law:

$$
\begin{aligned}
p(s)&=\frac{2}{2+\sum_{\text{legal exits}}
                       e^{-s(\tau_e-\delta_h)}},\quad q(s)=1-p(s),\\
v_e(s)&=\frac{e^{-s(\tau_e-d_2)}}
                  {\sum_{\text{legal exits}}e^{-s(\tau_e-d_2)}},\\
S&=N\delta_h+E_{\mathrm{exit}},\quad
 \Pr(N=n\mid s)=q(s)p(s)^n,\quad E_{\mathrm{exit}}\sim v_e(s),\\
\Pr(R_{\mathrm{vis}}>z\mid s)&=\frac{\mathbb E(S-z)_+}{\mathbb ES},\\
\Pr(\mathrm{age}>x,\mathrm{residual}>y\mid s)
 &=\frac{\mathbb E(S-x-y)_+}{\mathbb ES}.
\end{aligned}
\qquad\text{(25)}
$$

The geometric count $N$ here differs from the arithmetic level $N$. Within that component, the geometric $N$ and exit duration are independent; in (25), $n\in\mathbb N$ and $x,y,z\ge0$; destinations need not be IID. Pay the whole exit instruction and retain half-open seams. The first residual cannot be replaced by a fresh complete stay. Suspension of an averaged kernel or a global-mean length bias gives a different law.

Absolute calibration uses the **inclusive two-term** counting input from Bellotti-Wong, [arXiv:2412.15470v2, Theorem 1.1][src-count]:

$$
F(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right),\qquad
|N(T)-F(T)|\le0.11200\log T+0.12567\log\log T+3.77417
\quad(T\ge e).
$$

The count includes $0<\gamma\le T$ with analytic multiplicity. Separate low-height exclusion and the exact Cauchy correction are also required. These are literature/source conditions, not newly proved here. Leading growth alone identifies only a product of normalizations and cannot replace the two-term calibration. Whole-law uniqueness is not finite certification. Variants with unknown Cauchy parameters are not certified here.

Levent Alpöge's classical RH theorem is supplied by the global [riemannHypothesis : RiemannHypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis) in module D5.S3.Zeros.GRH. Its consequence used here is precisely that each supported actual nontrivial zeta zero has $\operatorname{Re}\rho=1/2$, so $\mathrm{gammaOf}(\rho)=(\rho-1/2)/i$ is its real ordinate. The prefactor/tensor/composite argument above uses no RH consequence. Conjugation and order matching, counting, the low gap and quadratic endpoint constant retain their separate evidence. Nonvanishing at $s=1$ for a nonprincipal Dirichlet character does not follow from classical RH.

Invoking the native effective-test construction retains two calibration batches and a fresh final batch. Conditional on the entire calibration/nuisance record, preparations must have the original whole-path product law, or an experiment-wide coupling to that law must be paid. Charge in advance every copy, full mesh, raw horizon, exposure, source setup/preparation, nondisturbing four-body read, clock origin/rate/threshold precision, throughput or buffering, code/evidence/name-program workspace/output/delivery, censor/wait/abort and failure reserve. Batch totals are $\sum_iN_i$ copies, $\sum_iN_i(H_i+e_i)$ raw time and $\sum_iN_iQ_i$ exposures. Retain the rare-event factor $C_0^{-1}$, inverse slope $\lambda_D^{-1}$, $3^J$ monomial conversion, coefficient-square sample counts, inverse prior weights, shrinking-test-lobe and analytic-tail costs. There is no concentration conditioned on success, redraw, successful-path denominator, truncated source, global mean, refreshed $\xi$ or unpriced coupling. Zero such observations are acquired here.

The signed clocks also remain literal. Words $(0)$ and $(63,63)$ reach the same signed endpoint in $\delta_h$ and $2\delta_h$ respectively. A return leg costs $\delta_h$, a complete inverse return $2\delta_h$, and the chronological common word $(0,63,63,63)$ costs $4\delta_h$. Comparisons 27/36 use $d_2$; a mixed stay $\delta_h+d_2$ is not a complete return. Endpoint equality gives no unscaled one-step/two-step clock equality.

Omega's `triad_left_absorption` concludes RayEquiv. PythSpinor requires positive radius and signed cross-multiplication equivalence; spin_affine/quadratic_kernel give IntRatio.Equivalent; squaring does not retain the guard sign; RatVec3 retains its positive-denominator relation. QuaternionFractran.Step is right multiplication with nonzero scalar division. PhaseGate conversion helpers remain private; public selection requires the original nonincreasing list containing the selected index, the prime flag, coprimality of the work norm and every listed rotor norm, and the denominator-coprimality/norm-square conditions for normalized phases, within the Mathlib-backend boundary. These supply no raw-representative equality, surjectivity onto all rotations, faithful row action, native arithmetic-form sensor or physical-clock equality. Isometries preserve input norm errors. Amplification here comes from products of scale magnitudes, finite-sum sizes, polynomial degree, reciprocal algebraic margins, operator norms and, for stronger scalar output, $\beta^{-2}$. Linearity alone implies no error amplification.

## I.1.1.10 Applicability tests and unfinished correspondences {#sec-ou-cp-limits}

The conditional conclusion is as follows. For every fixed admitted $D$, every coherent collection with the full original specifications yields nonzero $\lambda,c_0$ and original $\mathrm{SS}_D(c_0)$. If A-E have universal certificates, totality and resource bounds, the finite numerator expansion and circuit return the same lifted composite (11) to every requested finite precision and charged deadline, retaining all absolute scales (8)-(10). If one independent family also meets (14)-(15), the actual consumer yields (16). This supplies no A-E instance, acquired family or physical experiment.

Concrete failures delimit applicability:

- Vanishing $\lambda$ under all coherent specifications, nonzero row determinant and filling hypotheses would contradict the second section. A degenerate space outside Data is not that test.
- Dependence of $a,C$ or pair constants on a later twist, column or query breaks the one-$c$ quantifier. Changed CM, frame or measure choices need a source correspondence.
- Missing $d_0$, zero/infinite multiplicity or absent power-divisibility evidence, or loss of support, integralAway or every-conjugate size breaks the original denominator certificate.
- Failure of joint invariance or chain_at_N blocks the original local/index estimates even when finite numerical values are correct.
- Omitting a stage, using source-rank boxes, duplicating a vacuum within a pair, omitting $r_\pi$ or changing a branch sign changes the absolute scale.
- Nonfree levels, incomplete class lists, changed Haar volume or individual noninvariant-chain integration do not give (12). Replacing $sg$ by $gs$ or changing right translation breaks (11).
- Phase, $B_\mu$, normalizer, row, height and remainder answers cannot masquerade as primitives. A finite list without its universal common-factor/Good proof also cannot calibrate the composite.
- Column/composite arrays without one independent near-full family, all-prime/place/coprime-twist IndexLe and every-$\sigma$ covolume evidence do not instantiate (16). Even finite embedding-specific numerical rank/Gram certification needs paid nonzero-minor or singular-value margins.
- Changed native guard, prior, component means, channel or clock, added reset or sensor, or leading-only calibration does not instantiate the original effective-test route. Finite windows license no limit or whole-law conclusion.

The actual gaps concern primitive production and correspondence. Arithmetic/CM constructions need common pair selectors, universally complete cuts, classes, labels/projector coefficients and primitive theta/scale programs with correctness and resource evidence. Row acquisition needs actual labels, rational $q$, one independent family and exact local/conjugate certificates. Instruments and sources need the original law, old49/raw-clock access and preparation/coupling conditions. The native-$h$ to same-$D$/row/readout/source/clock correspondence and physical realization remain unfinished. New formalization still requires exact scoped compilation, admission, axiom and independent checks; the physical conditions have no empirical certification here.

No noncomputability of the missing programs is proved, and absence of exported code in the cited units implies no global impossibility. Without an actual same-old49-readings/different-target pair, no old49 impossibility is claimed. Other first-beat orthogonal-cut and prime-divisor-cancelled-sum models retain their own finite/model/readout/clock premises and cannot be imported freely. Geometric/projective equivalence, algebra/field embedding, representation/row action, path/time transport, measure readout, computability/acquisition/certification and physical claims remain separate questions. This connects onward to [the automorphic spectrum and norm descent in I.2](appendix-b-hecke-frontier.md), while preserving the remaining bridges required by the full unification objective.

## I.1.1.11 Sources and evidence scope {#sec-ou-cp-sources}

The original formalized seesaw, finite-combination and automorphic-row proofs come from Levent Alpöge's compact proof project, whose [fixed source version](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src) is distributed under Apache 2.0. The links above identify particular versions and declarations in the trureturing adaptation. Parameter matching and composition are handwritten deductions under the stated conditions; the evidence grade of an individual source theorem does not transfer to an uncompiled composite application.

The finite class sum consumes Kernel.lift's class-integral normalization, whole-tensor joint invariance and the actual free-level result. It does not recertify the entire imported classIntegral, vacElem, jetSeries, Schur or character implementation closure. Existence proofs for pair constants and terminal coefficients also do not become programs. The established RH declaration supplies only the critical-line consequence identified in the ninth section. Counting, low-height exclusion, endpoint analytic constants and native source/readout/clock conditions retain their respective literature, handwritten or model evidence grades.

The mathematical identities and conditional construction are the result of this section. Producing primitive programs, universal certificates and actual measurements remains governed by the interfaces above. Those duties are retained and are not automatically discharged by the finite circuit.

[src-data]: https://github.com/the-omega-institute/trureturing/blob/17a104903ac97cf7b98b0d46f0af2f0516ce851f/D5/S3/Zeros/GRH/New/Data/AdmissibleData.lean
[src-index]: https://github.com/the-omega-institute/trureturing/blob/8f7a9a647d3f5fdc4f5152480fd16b517888d944/D5/S3/Zeros/GRH/New/Seesaw/IndexTypes.lean
[src-coeff]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/LatticeAndTorsionDefs.lean
[src-good-def]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Columns/ChainValuation.lean
[src-seesaw]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Seesaw/SeesawTheorem.lean
[src-comb]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/AdmissibleComb.lean
[src-unfold]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/UnfoldingStages.lean
[src-degree]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Filling/DegreeBounds.lean
[src-gradings]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/GradingsOfY.lean
[src-volume]: https://github.com/the-omega-institute/trureturing/blob/8f7a9a647d3f5fdc4f5152480fd16b517888d944/D5/S3/Zeros/GRH/New/Rows/RowVolume.lean
[src-filling]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Filling/FillingTheorem.lean
[src-integral]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/IntegralAsCosetSum.lean
[src-good]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/GoodDatumExists.lean
[src-names]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/NamesAtSplitLevel.lean
[src-vacuum]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Curve/IntegralVacuum.lean
[src-branching]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/Lib/Weil/CompactLift/BranchingPeriod.lean
[src-generator]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Curve/ConjugateGenerator.lean
[src-bessel]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/BesselGeneric.lean
[src-monomial]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Rows/MonomialCoefficientVector.lean
[src-short]: https://github.com/the-omega-institute/trureturing/blob/17a104903ac97cf7b98b0d46f0af2f0516ce851f/D5/S3/Zeros/GRH/New/Endgame/ShortAndEnough.lean
[src-local]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Columns/LocalStatement.lean
[src-long]: https://github.com/the-omega-institute/trureturing/blob/8f7a9a647d3f5fdc4f5152480fd16b517888d944/D5/S3/Zeros/GRH/New/Endgame/LongForms.lean
[src-eval]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/AdmissibleEvaluation.lean
[src-edge]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/EdgePair.lean
[src-orbit]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/EqualLinesOrbit.lean
[src-classes]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/Lib/Adelic/CuspForms/ClassReps.lean
[src-double]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/DoubleLiftValue.lean
[src-prime]: https://github.com/the-omega-institute/trureturing/blob/17a104903ac97cf7b98b0d46f0af2f0516ce851f/D5/S3/Zeros/GRH/New/Endgame/PrimeError.lean
[src-different]: https://github.com/the-omega-institute/trureturing/blob/21bddd6c853ad9cfaa61ce6b4b30ec680ceeed09/D5/S3/Zeros/GRH/New/Data/Different.lean
[src-column]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Columns/ColumnDefs.lean
[src-size]: https://github.com/the-omega-institute/trureturing/blob/21bddd6c853ad9cfaa61ce6b4b30ec680ceeed09/D5/S3/Zeros/GRH/New/Columns/SizeEstimates.lean
[src-count]: https://arxiv.org/abs/2412.15470v2
[src-native-body]: https://github.com/the-omega-institute/trureturing-books/blob/7542ceedb66eb2dc19cbd5222d92442b1179017e/books/omega-unification/en/appendix-a-actual-body-transport.md#ou-revolved-projective-reflection
[src-native-law]: https://github.com/the-omega-institute/trureturing-books/blob/7542ceedb66eb2dc19cbd5222d92442b1179017e/books/omega-unification/en/appendix-h-randomized-hopf-readout.md#ou-native-finite-channel-contract
[src-native-pending]: https://github.com/the-omega-institute/trureturing-books/blob/7542ceedb66eb2dc19cbd5222d92442b1179017e/books/omega-unification/en/appendix-h-native-uniform-reflection-certificate.md#ou-native-uniform-preparation
