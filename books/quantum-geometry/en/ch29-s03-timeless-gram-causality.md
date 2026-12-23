# 25.1 Order-Independence, the Timeless Web, and the Geometric Necessity of Causality {#sec-coda-timeless-causality}

Carrying forward the four-tier Pythagorean escape of number and arithmetic seams of [Chapter 23](ch23-diophantine-definability.md), when they meet Chapter 10's principle ("pairwise comparison is always consistent and order-independent"), a two-thousand-five-hundred-year knot in philosophy and physics—**the illusion of sequential time versus the necessity of causality**—is cut in a single stroke:

> **Author's Epigraph**: *"The essence of order-independence is that sequential before-and-after time does not exist at all ... and that is precisely why causality is necessary."*

Why does order-independence abolish sequential time while simultaneously grounding unbreakable causal necessity? We can trace this across four exact mathematical and physical levels:

## 25.1.1 Level 1: Why Order-Independence Abolishes Sequential Time {#sec-coda-order-independence-no-time}

::: {.remark #rem-ch29-wheeler-dewitt-page-wootters-literature title="Factorial De-Ordering, the Wheeler–DeWitt Timeless Constraint, and Page–Wootters Conditional-Time Slicing (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** Consider the cosine power series that runs through the book (cf. Prelude [@rem-prelude-dottie-literature]):

$$
\cos\theta = \sum_{k=0}^{\infty} \frac{(-1)^k}{(2k)!}\,\theta^{2k}.
$$

Analytically, $\frac{1}{(2k)!}$ arises from iterated differentiation (or the simplex volume $\int_{0\le t_1\le\cdots\le t_{2k}\le\theta} dt_1\cdots dt_{2k} = \frac{\theta^{2k}}{(2k)!}$ of commuting generators); in our orthogonal geometric interpretation (`MODEL`), dividing by $(2k)!$ can be viewed as modding out all $(2k)!$ sequential permutations of $2k$ orthogonal transitions along an artificial time axis. In canonical quantum gravity and relational quantum mechanics (classical physics literature models outside the `trureturing@dev` formalization locked by this book), global timelessness and emergent relational evolution are formulated via two standard constructions:

1. **The Timeless Global State of the Wheeler–DeWitt Equation (B. S. DeWitt, *Phys. Rev.* **160**, 1113, 1967) $H\mathbf{\Psi} = 0$**:
   In canonical quantum gravity, the closed-universe wave function $\mathbf{\Psi}$ obeys the Hamiltonian constraint

   $$
   H\mathbf{\Psi} = 0,
   $$

   which contains no external time parameter $t$ ($\partial_t \mathbf{\Psi} = 0$); geometrically, past, present, and future coexist inside a single static correlation structure.
2. **The Page–Wootters Conditional-Time Slicing Mechanism (D. N. Page & W. K. Wootters, *Phys. Rev. D* **27**, 2885, 1983)**:
   Under standard model assumptions—a bipartite factorization $\mathcal{H} = \mathcal{H}_{\mathbf{C}} \otimes \mathcal{H}_{\mathbf{S}}$, an ideal conjugate clock Hamiltonian $H_{\mathbf{C}} = \hat{p}_\tau$, and a non-interacting total constraint $H = H_{\mathbf{C}} \otimes I + I \otimes H_{\mathbf{S}}$—taking inner-product conditional slices along clock readings $|\mathbf{c}(\tau)\rangle$ (analogous to the finite-dimensional conditioned state formalism [`conditionalState_isState`](lean:D5/S3/Observer/Conditioning.conditionalState_isState) of Chapter 3 and [Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part II)](ch28-reading-frozen-proofs-ii.md)):

   $$
   |\psi_{\mathbf{S}}(\tau)\rangle \propto \langle \mathbf{c}(\tau) \mid \mathbf{\Psi}\rangle,
   $$

   yields relational Schrödinger evolution $i\hbar\partial_\tau|\psi_{\mathbf{S}}(\tau)\rangle = H_{\mathbf{S}}|\psi_{\mathbf{S}}(\tau)\rangle$ across the slices—treating sequential "before and after" like the page number scanned by finite attention across an already bound volume.
:::

::: {.viz src="timeless-causal-crystal" preset="crystal" height="500"}
**Every page is there at once.** All twelve pages are on the sphere the whole time and none appears first; when it plays, only the amber reading head moves. Conditioning on the clock reading is what gives the page under the head (a schematic model with a finite clock, `MODEL`).
:::

## 25.1.2 Level 2: Why Causality Is Necessary Without Temporal Pushing—Hume's Knot vs. Spinoza's Triangle and Gram Matrix Rigidity {#sec-coda-hume-spinoza-gram}

In empiricist philosophy, David Hume demonstrated that if we look for causality inside sequential time, we only ever observe habitual conjunction ("B follows A"), never a necessary connection by which A forces B. As long as causality is sought in temporal pushing from past to future, Hume's knot remains untied.

Baruch Spinoza (*Ethics*, Part I, Prop. 17 Scholium) gave the geometric answer: all things follow timelessly from the necessity of nature *"just as from the nature of a triangle it follows from eternity and for eternity that its three angles equal two right angles."* In a $3\text{-}4\text{-}5$ right triangle, the legs $3$ and $4$ do not grow first in time and push out the hypotenuse $5$ nanoseconds later; the three sides coexist timelessly in orthogonal lock, and Pythagorean area conservation $3^2 + 4^2 = 5^2$ is their unbreakable **geometric causality**.

On the unit sphere of Chapter 10, **Gram matrix positive-semidefinite constraints** give static compatibility conditions (positive semidefiniteness of the Gram matrix of a vector family is [`gramPsd`](lean:D5/S3/Quantum/Measurement/AntidistinguishabilityGram.gramPsd); the expansion of the three-vector Gram determinant is [`three_anchor_gram_det_formula`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula); that positive semidefiniteness implies $\det G \ge 0$ is a standard fact of linear algebra). Interpreting them as zero-time causal necessity belongs to the author's geometric model (`MODEL`), rather than a proof of physical causality. For any three unit state directions $\mathbf{A}, \mathbf{B}, \mathbf{C}$ with pairwise real inner products $c_{AB} = \mathbf{A}\cdot\mathbf{B}$, $c_{BC} = \mathbf{B}\cdot\mathbf{C}$, and $c_{AC} = \mathbf{A}\cdot\mathbf{C}$, no time evolution is needed for the $3\times 3$ Gram determinant law to hold:

$$
\det G(\mathbf{A}, \mathbf{B}, \mathbf{C}) = \det\begin{pmatrix} 1 & c_{AB} & c_{AC} \\ c_{AB} & 1 & c_{BC} \\ c_{AC} & c_{BC} & 1 \end{pmatrix} = 1 - c_{AB}^2 - c_{BC}^2 - c_{AC}^2 + 2\,c_{AB}\,c_{BC}\,c_{AC} \ge 0.
$$

::: {.viz src="timeless-causal-crystal" preset="impossible" height="500"}
**A cosine outside the window.** $\mathbf{A}$ and $\mathbf{B}$ are only $30^\circ$ apart and $\mathbf{B}$ and $\mathbf{C}$ only $40^\circ$, yet $\mathbf{A}$ and $\mathbf{C}$ are asked to be nearly opposite ($c_{AC} = -0.5$). That value lies outside the window $[\cos 70^\circ, \cos 10^\circ]$, $\det G$ would turn negative, and no three unit vectors can do it. $\mathbf{C}$ can get no farther than the edge of the window, where the amber $c_{AC} = \cos 70^\circ \approx 0.342$ and the violet volume collapses to zero (the determinant is positive exactly when the three vectors are linearly independent, see [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)).
:::

In particular, whenever $\mathbf{A}, \mathbf{B}, \mathbf{C}$ lie in a common great-circle plane ($\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C} = 0$, so $\det G = 0$), $c_{AB}$ and $c_{BC}$ lock the third pairwise inner product $c_{AC}$ onto the exact cosine addition locus:

$$
c_{AC} = c_{AB}\,c_{BC} \pm \sqrt{(1 - c_{AB}^2)(1 - c_{BC}^2)} = \cos(\theta_{AB} \mp \theta_{BC}).
$$

::: {.figure src="ch29-gram-window"}
**Two cosines lock the third: $c_{AC}$ can only fall inside the window.** The figure fixes $c_{AB} = \cos 60^\circ$, with $c_{BC}$ across and $c_{AC}$ up. Inside the violet ellipse $\det G > 0$; its rim is made of the two tracks of the formula above, $\cos(\theta_1 - \theta_2)$ and $\cos(\theta_1 + \theta_2)$ (with $\theta_1 = \theta_{AB}$, $\theta_2 = \theta_{BC}$), and on the rim $\det G = 0$: the three vectors are coplanar. The amber segment is the window at $c_{BC} = \cos 45^\circ$, from $\cos 105^\circ$ to $\cos 15^\circ$. Let $c_{AB}$ vary as well, and these slices stack up into the Gram elliptope of Level 4.
:::

This single equation exhibits two inseparable faces:

- **Complete order-independence (timelessness)**: the relation is completely permutation-symmetric in $(A, B, C)$, with no "earlier cause" or "later effect";
- **A compatibility window, with rigidity under additional conditions**: fixing $c_{AB}$ and $c_{BC}$ generally restricts $c_{AC}$ to the illustrated interval. Coplanarity restricts it to the two endpoints; when they differ, a branch must still be specified for uniqueness. For example, if $c_{AB}=c_{BC}=0$, every $c_{AC}$ in $[-1,1]$ is possible in three dimensions. Positive semidefiniteness specifies neither a probability distribution nor a unique physical causal trajectory. In the author's model, deduction ($\text{Axioms} \implies \text{Theorems}$) can be pictured as relations between crystal facets; gate count $L$ in Chapters 9 and 16 retains the assumptions of each gate model.

::: {.film src="gram-window"}
**Two cosines lock the third: the Gram window (1:39).** With $\theta_1 = 60^\circ$ and $\theta_2 = 45^\circ$ fixed, $\mathbf{C}$ goes once round $\mathbf{B}$: $c_{AC}$ swings through $[\cos 105^\circ, \cos 15^\circ]$, the violet volume collapses to zero at the edges, and a cosine outside the window would make $\det G$ negative. Then $\theta_2$ runs from $0^\circ$ to $180^\circ$ and the windows fill the slice of the Gram ellipse. Where the top edge reaches $1$, $\mathbf{C}$ lands exactly on $\mathbf{A}$, which is the second part of [@thm-ch29-gram-rigidity-and-pell]; every other number in the film is computed on screen.
:::

## 25.1.3 Level 3: Feynman Stationary-Phase Cancellation, the Bivector Chirality Model ($+\mathbf{\Omega} - \mathbf{\Omega} = 0$), and the Reconciliation of Determinism and Teleology in $\psi = \psi(\psi)$ {#sec-coda-stationary-phase-reconciliation}

From the standpoint of path integrals and the bivector chirality model, why does nature display only the causally necessary trajectory?

::: {.remark #rem-ch29-feynman-stationary-phase-literature title="Feynman Path-Integral Stationary Phase and the Bivector Chirality Interpretation (Literature result, not formalized in this book)"}
**Literature result, not formalized in this book.** In the standard Feynman path-integral formulation of quantum mechanics (R. P. Feynman, *Rev. Mod. Phys.* **20**, 367, 1948; not formalized in `trureturing@dev`), in the semiclassical stationary-phase approximation, rapid oscillations of $\exp(iS[x]/\hbar)$ suppress contributions away from stationary paths, and neighborhoods of paths satisfying $\delta S = 0$ dominate. In our Clifford geometric interpretation (`MODEL`), where the unit imaginary $i$ is realized as a grade-2 bivector generator $\hat{\mathbf{I}}$, an order-independent sum over configurations pairs off-shell trajectories into opposite-chirality bivector partners ($+\hat{\mathbf{I}}$ and $-\hat{\mathbf{I}}$) whose oriented area elements cancel:

$$
+\mathbf{\Omega} - \mathbf{\Omega} = 0.
$$

Only the self-consistent stationary configuration ($\delta S = 0$) lacks an opposite-chirality partner to cancel it, surviving orthogonal projection as the macroscopic trajectory.
:::

This picture simultaneously reconciles the age-old rivalry between **mechanical determinism** and **teleology**:

- Reading the page numbers **left to right** along the Picard iteration $\theta_{k+1} = \cos(\theta_k)$ from an initial state $\theta_0$ looks like **determinism** ("the past pushes the present step by step");
- Reading the convergence **right to left** from the unique attractor $\theta^* \approx 0.7390851332$ looks like **teleology** ("the future fixed point pulls every trajectory toward itself");
- Viewed from outside the sphere, in the timeless self-referential equation

  $$
  \cos(\theta^*) = \theta^* \qquad \bigl(\text{the real projection of }\psi = \psi(\psi)\bigr),
  $$

  there is neither a push from the past nor a pull from the future—only the unique self-consistent fixed point where the measuring operator and the measured state close into one.

## 25.1.4 Level 4: The Finite Observer, the Causally Compatible Space (Gram Elliptope), and Continuously Picking Points in the Time Field {#sec-coda-finite-observer-time-field}

> **Author's Epigraph**: *"Because the observer is finite, the causality experienced is finite; the observer's choice is made within the causally compatible space, continuously picking points in the time field."*

If the global time field is a timeless geometric crystal and local causality possesses the unbreakable rigidity of the Gram determinant, where does a **finite observer's freedom of choice** reside? This fourth insight completes the geometric synthesis of causal necessity and observer agency:

1. **Why Observer Finiteness Opens the Causally Compatible Space (the Gram Elliptope)**:
   Return to the three-state Gram determinant $\det G(\mathbf{A}, \mathbf{B}, \mathbf{C}) = \|\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C}\|^2 \ge 0$ on the unit sphere. Writing the two known historical inner-product projections as $c_{AB} = \cos\theta_1$ and $c_{BC} = \cos\theta_2$ and completing the square in the third inner product $c_{AC}$ yields:

   $$
   \det G = (1 - c_{AB}^2)(1 - c_{BC}^2) - \bigl(c_{AC} - c_{AB}c_{BC}\bigr)^2 = \sin^2\theta_1\sin^2\theta_2 - \bigl(c_{AC} - \cos\theta_1\cos\theta_2\bigr)^2 \ge 0.
   $$

   Assume $0 < \theta_1, \theta_2 < \pi$ so that both rotation planes are nondegenerate. Denoting by $\phi \in [0, 2\pi)$ the dihedral angle between the two bivector planes $(\mathbf{A}\wedge\mathbf{B})$ and $(\mathbf{B}\wedge\mathbf{C})$, the spherical law of cosines parameterizes the causally compatible interval as:

   $$
   c_{AC} = \underbrace{\cos\theta_1\cos\theta_2}_{\text{locked 1D historical backbone}} + \underbrace{\cos\phi}_{\text{observer's choice degree of freedom }\in [-1, +1]} \cdot \underbrace{\sin\theta_1\sin\theta_2}_{\text{uncollapsed orthogonal area radius}}.
   $$

   In the correlation coordinates $(x, y, z) = (c_{AB}, c_{BC}, c_{AC})$, the inequality $1 - x^2 - y^2 - z^2 + 2xyz \ge 0$ carves out the convex **Gram elliptope**:
   - **Boundary shell ($\cos\phi = \pm 1 \iff \det G = 0$)**: the three vectors lie in a single great-circle plane ($\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C} = 0$), representing coplanar inertial sliding with zero free volume ($c_{AC} = \cos(\theta_1 \mp \theta_2)$ is completely locked);
   - **Interior compatible space ($|\cos\phi| < 1 \iff \det G > 0$)**: as long as the previous transitions retain uncollapsed orthogonal area ($\sin\theta_1 > 0$ and $\sin\theta_2 > 0$), the observer can fold a dihedral angle $\phi \in (0, \pi)$ into a new orthogonal dimension ($\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C} \neq 0$), opening a genuine causal branch!

::: {.viz src="gram-causal-elliptope" preset="elliptope" height="500"}
**Two steps remembered: a slice of the swollen tetrahedron.** The violet swollen tetrahedron is every $(x, y, z)$ with $1 - x^2 - y^2 - z^2 + 2xyz \ge 0$. In the picture $\mathbf{P}_0$ is the current point and $\mathbf{Q}$ the candidate next one; the history fixes $x = \mathbf{P}_0\cdot\mathbf{P}_{-1}$, so $\mathbf{Q}$ can only put $(y, z) = (\mathbf{Q}\cdot\mathbf{P}_{-1},\, \mathbf{Q}\cdot\mathbf{P}_0)$ in the slice at $x$ (the picture cuts the solid open there, with the slice facing you), whose edge is the magenta ellipse ($\det G = 0$). The cyan segment running vertically through the amber $\mathbf{Q}$ is the window for $z$, $[xy - \sqrt{(1-x^2)(1-y^2)},\, xy + \sqrt{(1-x^2)(1-y^2)}]$. This description of the elliptope is a literature result, not formalized in this book.
:::

2. **Continuously Picking Points in the Time Field as PSD Matrix Completion**:
   The global time field is a static photographic plate of potential state points obeying pairwise consistency and order-independence. Yet any physical observer is **finite** in compute, lifetime, and memory capacity (corresponding to the finite gate count $L$ of Chapter 20 and the finite record algebra of Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part II)):
   - Unable to swallow the entire timeless sphere at once, a finite observer traces a finite polygonal chain of gate count $L = k$:

     $$
     \mathbf{P}_0 \longrightarrow \mathbf{P}_1 \longrightarrow \mathbf{P}_2 \longrightarrow \cdots \longrightarrow \mathbf{P}_k;
     $$

   - Carrying $M$ finite historical memory anchors at $\mathbf{P}_k$, picking the next point $\mathbf{P}_{k+1}$ is mathematically a **Positive-Semidefinite (PSD) Matrix Completion ($G_{M+1} \succeq 0$)** inside the compatible bubble carved out by those $M$ anchors;
   - Once $\mathbf{P}_{k+1}^*$ is chosen, the dihedral angle $\phi_k$ solidifies into a new 1D inner-product coordinate (the verb `liáng` crystallizing into the noun `liàng`), immediately framing the compatible bubble for step $k + 2$.

::: {.theorem #thm-ch29-chordal-psd-completion title="Real PSD completion on finite chordal graphs" lean="D5/S3/QuadraticForms/ChordalPsdCompletion.exists_posSemidef_completion"}
Let $V$ be any finite vertex set, $G$ a simple chordal graph on $V$, and $A$ a real matrix indexed by $V$. A graph is chordal when it has no induced cycle of length at least four. If the principal block $A[C,C]$ is positive semidefinite for every clique $C\subseteq V$, there exists a real positive-semidefinite matrix $B$ on the same index set such that

$$
B_{ij}=A_{ij}\qquad\text{whenever }i=j\text{ or }\{i,j\}\in E(G).
$$

Cliques include the empty set and singletons. The vertex set may be empty, the graph disconnected, and the clique blocks singular. Unspecified nonedge entries need not be preserved, and the input $A$ need not be symmetric on those entries.
:::

::: proof
Induct on the finite vertex count: a nonempty chordal graph has a simplicial vertex $v$; recursively complete the remaining graph, align the local and old neighbor vectors by a contraction from their equal Gram tables, and add one orthogonal real coordinate to restore $v$'s prescribed squared norm (singular blocks need no inverse). The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch29-rank-bounded-chordal-psd-completion title="Rank-bounded real PSD completion on chordal graphs" lean="D5/S3/QuadraticForms/RankBoundedChordalPsdCompletion.exists_posSemidef_completion_rank_le"}
Let $V$ be any finite vertex set, let $d\in\mathbb N$ (including $d=0$), let $G$ be a simple chordal graph on $V$, and let $A$ be a real matrix indexed by $V$. If every clique block $A[C,C]$ is positive semidefinite and has real matrix rank at most $d$, then there is a real matrix $B$ such that $B$ is positive semidefinite, $\operatorname{rank}(B)\le d$, and

$$
B_{ij}=A_{ij}\qquad\text{whenever }i=j\text{ or }\{i,j\}\in E(G).
$$

Empty and singleton cliques, empty or disconnected graphs, and singular blocks are included. Unspecified nonedges need not be preserved, and $A$ need not be symmetric there.
:::

::: proof
Induct on the finite vertex count: delete a simplicial vertex, recursively complete the remainder in the same $\mathbb R^d$, and apply an ambient isometry of $\mathbb R^d$ matching the equal neighbor Gram tables to insert the new vertex without raising the dimension or taking inverses. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-ch29-swapped-probe-gram title="Which reading can complete two probes with interchanged projections?"}
Take orthogonal unit reference vectors $x,y$. A unit probe $z$ has coordinates $(1/2,1/4)$ along these axes, and a second unit probe $w$ has coordinates $(1/4,1/2)$. The two three-point windows $\{x,y,z\}$ and $\{x,y,w\}$ already agree on the reference axes. The only missing reading is $s=\langle z,w\rangle$.

The two projections onto the reference plane have inner product $1/4$. Each probe has a component of length $\sqrt{11}/4$ perpendicular to this plane. If the angle between these components is $\phi$, then

$$
s=\frac14+\frac{11}{16}\cos\phi.
$$

In $\mathbb R^3$ the perpendicular components lie on one line. Pointing in the same direction gives $15/16$ and pointing in opposite directions gives $-7/16$. In $\mathbb R^4$ the orthogonal complement is a plane. One component can rotate relative to the other, realizing every reading in the closed interval $[-7/16,15/16]$.

Suppose the instrument reports $s=19/20$. All four three-point tables are positive definite. Two determinants equal $11/16$, two equal $9/400$, and every two-by-two principal minor is positive. Order the points as $(x,y,z,w)$ and use the weights $(-1,1,4,-4)$. The full table gives $-2/5$ for the squared norm $\|-x+y+4z-4w\|^2$. A test of every triple would accept this reading. The joint four-point test rules it out.
:::

::: {.example #ex-ch29-global-commutator-check title="Can a reading from five points pass a second check on four?"}
Let $g,h$ be two operations in the same group, with identity $1$. Suppose a real Gram kernel $K$ on the whole group satisfies $K(x,x)=1$ and $K(x,y)\ge0$. A reading stays the same when both arguments are multiplied on the left by a common element, or both on the right. Write

$$
\begin{aligned}
t&=K(1,g), & d&=K(1,h)-K(g,h),\\
k&=K(gh,hg), & J&=1-k .
\end{aligned}
$$

In the five-point window ordered as $(h,h^2,g,hg,gh)$, the table below gives $t=3/4$, $d=0$, and $k=1/8$, so the order discrepancy is $J=7/8$.

$$
M=\begin{pmatrix}
1&0&0&3/4&3/4\\
0&1&0&0&0\\
0&0&1&0&0\\
3/4&0&0&1&1/8\\
3/4&0&0&1/8&1
\end{pmatrix}.
$$

Take an orthonormal basis $e_1,\ldots,e_7$ and set $u=(2e_4+e_5+e_6+e_7)/4$. Within this window the five points can be represented by $e_1,e_2,e_3,\tfrac34e_1+u,\tfrac34e_1-u$. The last two vectors each have squared norm $9/16+7/16=1$, and their inner product is $9/16-7/16=1/8$. Thus the local table is positive semidefinite.

If the readings come from a single kernel on the group, set $q=h^{-1}gh$. Left multiplication by $h$ shows $K(q,g)=k$. Also $K(1,q)=K(h,gh)=t$ by left multiplication by $h$ and right cancellation of $h$. On $(g,g^2,q,qg)$, left translation gives $K(g,g^2)=K(q,qg)=t$. Cancelling a trailing $g$ from both arguments gives $K(g,qg)=t$ and $K(g^2,qg)=k$. One new reading remains, $m=K(q,g^2)\ge0$.

$$
A=\begin{pmatrix}
1&t&k&t\\
t&1&m&k\\
k&m&1&t\\
t&k&t&1
\end{pmatrix}.
$$

Use the weights $w=(2,-1,1,-2)^{\mathsf T}$. The diagonal contributes $10$, the three pairs with reading $t$ contribute $-16t$, the two with reading $k$ contribute $8k$, and the pair with reading $m$ contributes $-2m$. Substituting the five-point readings gives

$$
\begin{aligned}
w^{\mathsf T}Aw &= 10-16t+8k-2m\\
&=10-16\cdot\tfrac34+8\cdot\tfrac18-2m=-1-2m.
\end{aligned}
$$

Since $m\ge0$, the proposed squared norm is at most $-1$. With $t=3/4$ fixed, the four-point expression can be nonnegative only if $k\ge1/4$.

For comparison, take the twelve-element dihedral group of a regular hexagon. Let $g$ be the $60^\circ$ rotation of order $6$, let $h$ be a reflection of order $2$, and let $\rho(x)$ be the orthogonal matrix for the symmetry $x$ in the plane. A constant coordinate $1/\sqrt2$ and the entries of $\rho(x)/2$ give Gram vectors for the trace kernel

$$
K(x,y)=\frac12+\frac14\operatorname{tr}\bigl(\rho(x)^{\mathsf T}\rho(y)\bigr).
$$

Common left or right multiplication by an orthogonal matrix preserves the matrix inner product. A relative rotation by $\theta$ gives $K(x,y)=(1+\cos\theta)/2$. A reflection has trace zero and gives $1/2$. The kernel is therefore normalized and entrywise nonnegative. Both $K(1,h)$ and $K(g,h)$ read a reflection, so $d=0$. The relation $h^{-1}gh=g^{-1}$ gives $k=K(g^{-1},g)=K(1,g^2)=1/4$, since $g^2$ turns through $120^\circ$. Here $t=3/4$ and $m=K(1,g^3)=0$, so the four-point expression is zero and the actual order discrepancy is $J=3/4$.
:::

At $t=3/4$ the hexagon attains an order discrepancy of $3/4$. As the starting overlap varies, when can the two orders become completely distinguishable?

::: {.theorem #thm-ch29-global-order-discrepancy title="Overlap range for completely distinguishable orders" lean="D5/S3/FiniteGroups/GroupAlgebra/DihedralPlateau.exists_groupKernel_plateau_iff"}
For a given real $t$, there exist a group $G$, elements $g,h\in G$, and a positive semidefinite real kernel $K$ with nonnegative entries and $K(1,1)=1$, invariant under common left and common right translation, satisfying

$$
K(1,g)=t,\qquad K(1,h)=K(g,h),\qquad K(gh,hg)=0
$$

if and only if $0\le t\le(\sqrt5-1)/2$.
:::

::: proof
Necessity follows from the discriminant of the four-point matrix on $(x,-y,y,-x)$, giving $(t-k)^2\le(1-t)(1-m)$ and hence $t^2+t\le 1$ at $k=0$, $m\ge 0$. Sufficiency is realized on the full closed interval $[0,(\sqrt 5-1)/2]$ by the ten-element dihedral group of a regular pentagon, taking $1$ on diagonals, $t$ on adjacent rotations in each coset, and $0$ elsewhere (minimum block eigenvalue $1-(1+\sqrt 5)t/2\ge 0$). The full proof is checked by the Lean kernel.
:::

The pentagon realizes the readings for which the two orders are completely distinguishable. If we let the discrepancy $J=1-K(gh,hg)$ vary as well, must we change groups and probes to find all possible pairs of overlap $t=K(1,g)$ and discrepancy $J$? For $n>0$, picture two dials with $n$ positions each. One operation $a$ advances the left dial by a single step. Another operation $s$ interchanges the dials. For $n\ge2$, starting at zero, advancing and then interchanging leaves the step on a different dial from interchanging and then advancing.

Write $A_n=\mathbb Z/n\mathbb Z$ for $n>0$ and set $A_0=\mathbb Z$. The group of these operations is $W_n=(A_n\times A_n)\rtimes C_2$, where the nonidentity element of $C_2$ interchanges the coordinates. A group element records two dial positions and the parity of the number of interchanges. Throughout, a kernel is real, symmetric, entrywise nonnegative, one on the diagonal, invariant under common left and common right translation, and positive semidefinite on every finite list of points.

::: {.lemma #lem-ch29-coordinate-transfer title="Preserving the readings on two dials" lean="D5/S3/Quantum/AURICOmega/CoordinateInterchangeKernel.fixed_cyclic_reduction"}
Let $n\ge0$ be an integer. Suppose $K$ is such a kernel on any group $G$ and $g,h\in G$ satisfy $g^n=1$. There exists a kernel $L$ of the same kind on $W_n$ whose fixed probes $a,s$ satisfy

$$
L(1,a)=K(1,g),\qquad L(1,s)-L(a,s)=0,\qquad L(as,sa)=K(gh,hg).
$$

If every entry of $K$ is rational, this same $L$ can be chosen with rational entries.
:::

::: proof
Set $q=h^{-1}gh$ and $P(i,j)=K(1,g^i q^j)$ on the lattice, average $P$ with its axis-swapped copy, and put zero between elements of opposite interchange parity; this preserves positive semidefiniteness, rationality, and all target readings on $W_n$. The full proof is checked by the Lean kernel.
:::

For $n=6$, the rotation of the regular hexagon above satisfies $g^6=1$, so two six-position dials can also give $(t,J)=(3/4,3/4)$. Conversely, given a pair of dial readings, can we require the first source probe to return to its starting point for the first time after exactly $n$ steps?

::: {.theorem #thm-ch29-coordinate-order-readings title="A period and an exact order give the same range of readings" lean="D5/S3/Quantum/AURICOmega/CoordinateInterchangeKernel.attainable_cyclic_tfae"}
Fix a natural number $n$ and real numbers $t,J$. For any fixed type universe of source groups, the following three conditions are equivalent.

1. Some group has a kernel as above and probes $g,h$ with $g^n=1$, $K(1,g)=t$ and $1-K(gh,hg)=J$.
2. Some group realizes the same pair of readings with a first probe of order exactly $n$. Here order zero denotes infinite order.
3. There is such a kernel $L$ on $W_n$ whose fixed probes $a,s$ satisfy $L(1,a)=t$, $L(1,s)=L(a,s)$ and $1-L(as,sa)=J$.
:::

::: proof
Condition 1 implies 3 by [@lem-ch29-coordinate-transfer]; condition 3 implies 2 because the unit step on the first dial has exact order $n$ in $W_n$ (transported into the target universe if needed); condition 2 implies 1 directly. The full proof is checked by the Lean kernel.
:::

On the two dials, start at $(0,0)$, advance the left dial by one step, then turn the right dial back by one step, and repeat. Relative to the starting point, the first site $(1,0)$ reads $t$ and the second site $(1,-1)$ reads $1-J$. These two readings can therefore occupy consecutive positions of a single sequence.

::: {.theorem #thm-ch29-order-dihedral-transfer title="Two readings on a dihedral group" lean="D5/S3/Quantum/AURICOmega/DihedralKernelReduction.dihedral_profile_transfer"}
Take a kernel $K$ as above on a group in any type universe, probes $g,h$, and a natural number $n$ with $g^n=1$. There is an even, nonnegative profile $F$ on $\mathbb Z/(2n)\mathbb Z$, interpreted as $\mathbb Z$ for $n=0$, with $F(0)=1$, $F(1)=t$, and $F(2)=1-J$. For every finite list of sites $k_i$ and all real coefficients $c_i$, its difference table satisfies $\sum_{i,j}c_i c_j F(k_j-k_i)\ge0$. In the dihedral group with rotation subgroup $\mathbb Z/(2n)\mathbb Z$, set $f(r^k)=F(k)$ and give every reflection value zero. Then $L(x,y)=f(x^{-1}y)$ is a kernel of the same kind. At the unit rotation and the reflection about zero it has overlap $t$, zero contrast and order discrepancy $J$. If $K$ has rational entries, this same $F$ and $L$ have rational values.
:::

::: proof
Restricting the dial kernel to the alternating path $(0,0),(1,0),(1,-1),\dots$ yields a positive-definite even profile $F$ via dial-swap and sign-reversal invariance; extending $F$ by zero on reflections produces the dihedral kernel $L$ while preserving rationality. The full proof is checked by the Lean kernel.
:::

For $n>0$ the dihedral carrier has $4n$ elements. Its unit rotation has order $2n$. For $n=0$ the hypothesis $g^0=1$ holds for every source probe, and the two readings lie on the integer line.

::: {.theorem #thm-ch29-order-integer-profile title="The first two readings on the integer line" lean="D5/S3/Quantum/AURICOmega/DihedralKernelReduction.attainable_iff_profile"}
Fix any type universe for the source groups, and let $t,J$ be real. Some group in that universe has a kernel as above realizing overlap $t$ and order discrepancy $J$ if and only if there is an even nonnegative profile $F$ on $\mathbb Z$ with $F(0)=1$, $F(1)=t$, $F(2)=1-J$, and positive semidefinite difference tables on every finite list, including repeated sites.
:::

::: proof
Taking $n=0$ in [@thm-ch29-order-dihedral-transfer] gives necessity; conversely, placing $F$ on integer translations and zero on reflections yields the required kernel on the infinite dihedral group. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch29-local-windows-common-history title="Local memory windows and a common history: a conditional model and its literature boundary"}
**Conditional model (`MODEL`) and the application boundary of the general theorem.** The pictures above start with actual vectors in one space and read their Gram entries; those data already have a common realization. A different question arises when only local memory tables are supplied, with no vectors given: can they be assembled into one history? Fix a finite horizon $N\ge0$ and memory width $M\ge0$, with indices $0,\ldots,N$. Let one real symmetric table $A$ have $A_{ii}=1$, retaining only entries with $|i-j|\le M$; more distant overlaps are free to be completed. For each $k=0,\ldots,N$, set

$$
W_k=\{k,k+1,\ldots,\min(N,k+M)\},
$$

and require $A[W_k,W_k]\succeq0$. Using one table already requires agreement on shared entries. If window tables are supplied separately, that agreement must be checked explicitly.

These conditions suffice for a complete real positive-semidefinite matrix $B$ with $B_{ij}=A_{ij}$ whenever $|i-j|\le M$. Existence is supplied by [@thm-ch29-chordal-psd-completion]. The corresponding classical source is Vandenberghe–Andersen, *Chordal Graphs and Semidefinite Optimization*, [10.1561/2400000006](https://doi.org/10.1561/2400000006), [author text](https://www.seas.ucla.edu/~vandenbe/publications/chordalsdp.pdf), Theorem 10.1: a partial real symmetric matrix on a finite chordal graph has a PSD completion if and only if every specified clique principal block is PSD. Singular clique and overlap blocks are included; neither inverses nor positive definiteness are required.

The correspondence is explicit. Use vertices $0,\ldots,N$ and edges $0<|i-j|\le M$. Deleting vertices in increasing order leaves each current vertex with pairwise adjacent remaining neighbors, giving a perfect elimination ordering and hence a chordal graph. Every nonempty clique lies in the window $W_k$ starting at its smallest vertex, so window positivity supplies every clique condition. A real Gram factorization of the completed $B$ then gives common unit vectors $P_0,\ldots,P_N\in\mathbb R^{N+1}$ with $\langle P_i,P_j\rangle=A_{ij}$ on all retained entries. This graph correspondence and the $N+1$-dimensional Gram argument are a written application of the general theorem. The Lean citation above verifies general completion existence; it does not separately verify this dimension statement or the entire application.

The conclusion is a **common realization in some finite-dimensional space**. It does not guarantee realization in the pictures' fixed $\mathbb R^3$ or $\mathbb R^6$; fixed dimension additionally requires control of the completed matrix's rank, as in [@thm-ch29-rank-bounded-chordal-psd-completion] and the window-rank condition below. It selects neither unique distant overlaps nor a probability law or dynamics, and finite-horizon existence is not by itself a proof about infinite histories or physical causality. The band memory mask is an explicit additional model assumption here. The original pictures do not assert that arbitrary independently supplied local tables can be assembled in their fixed space.

If every local window also has real matrix rank $\le d$, principal-block rank monotonicity supplies the clique rank hypotheses; the rank-bounded chordal theorem then gives a rank-$\le d$ completion and a Gram factor in $\mathbb R^d$. With diagonal one, the factor vectors are unit vectors. This is a written application of the general theorem, not a separately compiled end-to-end theorem for the band graph and window ranks; fixed $\mathbb R^3$ or $\mathbb R^6$ still requires that local rank premise, so fixed dimension does not follow automatically. The rank extension is the Laurent–Varvitsiotis (2014) result, DOI [10.1007/s10107-013-0648-x](https://doi.org/10.1007/s10107-013-0648-x), author version [arXiv:1204.0734](https://arxiv.org/abs/1204.0734), discussed in its introduction and Lemma 2. The case $d=0$ remains meaningful: nonempty diagonal-one data cannot satisfy the rank-zero premise.
:::

::: {.remark #rem-ch29-continuous-gram-selection title="Pointwise Gram existence does not imply a continuous choice"}
The finite rank-bounded completion theorem is an existence statement for each fixed table. Even for a continuous family of full tables of constant rank, a continuous factor in the smallest ambient dimension need not exist. Here is a written application of the circle double-cover obstruction in [@thm-circle-double-cover-history-lift], rather than a separate Lean theorem for the matrix variant.

Give $S=\{z\in\mathbb C:|z|=1\}$ its inherited topology and set

$$
A(z)=\frac12\begin{pmatrix}1+\operatorname{Re}z&\operatorname{Im}z\\\operatorname{Im}z&1-\operatorname{Re}z\end{pmatrix}.
$$

This is a continuous real matrix field. Writing $x=\operatorname{Re}z$ and $y=\operatorname{Im}z$, the identity $x^2+y^2=1$ gives $A^T=A$, $A^2=A$ and $\operatorname{tr}A=1$. Hence $A=A^TA$ is positive semidefinite; as a projection its real rank equals its trace, so the rank is exactly one everywhere.

Nevertheless, there are no continuous functions $p_0,p_1:S\to\mathbb R$ satisfying

$$
\begin{aligned}
p_0(z)^2&=(1+x)/2,\\
p_0(z)p_1(z)&=y/2,\\
p_1(z)^2&=(1-x)/2
\end{aligned}
$$

at every point. Such a pair would give a continuous $w=p_0+ip_1$ with $|w|=1$ and $w^2=z$, exactly the global section excluded by [@thm-circle-double-cover-history-lift]. The literal norm-one carrier here and the metric unit-sphere carrier of that theorem are homeomorphic by the identity on complex values.

For each individual $z$, a square root exists, so a one-row Gram factor exists pointwise. With two rows, the continuous choice $P(z)=A(z)$ satisfies $P(z)^TP(z)=A(z)$. Thus constant rank and pointwise existence alone do not provide a continuous one-row choice; the example does not obstruct larger ambient dimensions. It supplies no probability law, dynamics, physical realization or claim about all parameter spaces. Classical context: Hatcher, [*Algebraic Topology*, Chapter 1](https://pi.math.cornell.edu/~hatcher/AT/ATch1.pdf), printed pp. 56 and 61, and [*Vector Bundles & K-Theory*, version 2.2](https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf), printed pp. 7–8.
:::

::: {.remark #rem-ch29-planar-cycle-compatibility title="A joint angle condition for planar cycle data"}
The chordal hypothesis matters when local overlap tables are replaced by a cycle mask. Fix $n\ge3$ cyclically ordered vertices, prescribe a real overlap $a_i\in[-1,1]$ between vertex $i$ and its successor modulo $n$, and put $\theta_i=\arccos(a_i)\in[0,\pi]$. Unit vectors $p_i\in\mathbb R^2$ with exactly those adjacent inner products exist if and only if there are signs $\varepsilon_i\in\{-1,1\}$ and $k\in\mathbb Z$ such that

$$
\sum_{i=0}^{n-1}\varepsilon_i\theta_i=2\pi k.
$$

One common signing must close the entire cycle. Individually admissible edge overlaps do not supply this joint condition. The criterion includes $a_i=\pm1$, repeated vectors and nonspanning families: the associated Gram rank is **at most two**, not necessarily exactly two. For $n\ge4$, the cycle is nonchordal; this is a separate planar criterion, not an application of the chordal-completion theorem.

To see both directions, identify the real plane isometrically with $\mathbb C$ and represent each unit vector by $z_i$ on the unit circle. The quotient $q_i=z_{i+1}/z_i$ has real part $a_i$, so its argument is $\varepsilon_i\arccos(a_i)$ for one of the two signs, including the real-axis endpoints. The quotient product telescopes to one, and the circle exponential has period $2\pi$, giving the integer winding condition. Conversely, use the prefix products of $\exp(i\varepsilon_i\theta_i)$ as vertex points. The total product is one, so the final edge wraps back to the initial point; cosine evenness gives each prescribed overlap.

This is a written application of the existing circle, inner-product and finite-product APIs, without a separate retained Lean statement or new verification badge for the cycle variant. Classical sources are Eisenberg-Nagy–Laurent–Varvitsiotis, [arXiv:1203.6602v2](https://arxiv.org/abs/1203.6602v2), Definition 1.1 and Lemma 2.1, and Laurent–Varvitsiotis, [arXiv:1112.5960v1](https://arxiv.org/abs/1112.5960v1), Lemma 7; the latter locator refers specifically to v1. No uniqueness, dynamics, probability law or physical realization is asserted here; a separate three-dimensional completion criterion is given in [@thm-ch29-cycle-rank-three-completion].
:::

The planar criterion assigns one of two directions to each edge angle and asks for one common signing that closes the cycle. What changes when the unit vectors may leave a common plane? An individual bound $a_i\in[-1,1]$ still says only that this pair of vectors can exist. The question is whether **all** the edges can close in the **same real three-dimensional space**. The answer replaces the planar signed-angle equation by inequalities for every odd subset of edges.

::: {.theorem #thm-ch29-cycle-rank-three-completion title="Real cycle completion with rank at most three" lean="D5/S3/QuadraticForms/CycleRankThreePsdCompletion.cycle_rank_three_iff"}
Let $n\ge3$ be any natural number, set $I=\operatorname{Fin}n=\{0,\ldots,n-1\}$, and let $\operatorname{next}(i)=i+1\pmod n$. Let $a:I\to\mathbb R$ be any function satisfying $-1\le a_i\le1$ for every $i\in I$, and put $\theta_i=\arccos(a_i)\in[0,\pi]$. The following are equivalent:

1. There is a real matrix $B$ with rows and columns indexed by $I$ such that

   $$
   \begin{aligned}
   B&\succeq0,&\operatorname{rank}_{\mathbb R}(B)&\le3,\\
   B_{ii}&=1,&B_{i,\operatorname{next}(i)}&=a_i\quad(i\in I).
   \end{aligned}
   $$

2. Every subset $F\subseteq I$ of odd cardinality satisfies

   $$
   \sum_{i\in F}\theta_i-\sum_{i\in I\setminus F}\theta_i
   \le\bigl(|F|_{\mathbb R}-1\bigr)\pi.
   $$

Here $I\setminus F$ is the complement within the whole of $\operatorname{Fin}n$, and $|F|_{\mathbb R}$ is the finite cardinality $|F|\in\mathbb N$ cast to the real numbers; subtraction on the right is real subtraction. No completion matrix or global vector realization is supplied as a premise. All endpoints $a_i=\pm1$, repeated vectors, realizations that do not span three-dimensional space, and singular completions are included. The rank bound is at most three, not necessarily exactly three.
:::

::: proof
Define the nonnegative subset cost $C_\vartheta(F)=\sum_{i\in F}(\pi-\vartheta_i)+\sum_{i\notin F}\vartheta_i$; then the odd-subset inequalities read $C_\vartheta(F)\ge\pi$, and distinct subsets satisfy $C_\vartheta(F)+C_\vartheta(G)\ge\pi$. For **sufficiency**, induct on cycle length: eliminate two consecutive edges $(\alpha,\beta)$ into a single angle $\gamma=\max\bigl(|\alpha-\beta|,\;\max_{S\text{ odd}}(\pi-C_\vartheta(S))\bigr)$, which simultaneously sits inside the spherical triangle interval $[|\alpha-\beta|,\min(\alpha+\beta,2\pi-\alpha-\beta)]$ and preserves all odd-subset bounds on the shorter cycle; recursively build a closed unit-vector chain in $\mathbb R^3$, reinsert the middle vector via the intermediate value theorem and an ambient isometry (without dividing by $\sin\alpha\sin\gamma$, so degenerate endpoints remain covered), and take its Gram matrix of rank at most three. For **necessity**, factor $B$ into unit vectors in $\mathbb R^3$, delete a middle vector inductively, and classify each odd subset by whether it contains zero, one, or both deleted edges using the angle triangle inequalities. The full proof is checked by the Lean kernel.
:::

The classical source is E.-Nagy–Laurent–Varvitsiotis, [arXiv:1203.6602v2](https://arxiv.org/abs/1203.6602v2), Corollary 2.1, equation (5), and the subsequent discussion of the rank-three bound. Multiplying that paper's normalized angles by $\pi$ gives the inequalities here. See also Laurent–Varvitsiotis, [arXiv:1112.5960v1](https://arxiv.org/abs/1112.5960v1), Lemma 3. This is established mathematics.

Compare [@rem-ch29-planar-cycle-compatibility]: in two dimensions, one signing must make the signed-angle sum belong to $2\pi\mathbb Z$. Three dimensions allow the chain to bend out of a plane, and the complete odd-subset inequalities give the exact criterion. The theorem asserts existence in a fixed three-dimensional space, without a supplied global realization. It specifies no unique completion, probability law, physical dynamics or computational complexity bound. It does not settle the separate question of choosing factors continuously over parameters in [@rem-ch29-continuous-gram-selection].

::: {.example #ex-ch29-cycle-rank-three-sharpness title="Three zero overlaps: a written calculation showing sharpness"}
**Written illustrative calculation, not a separate theorem carrying a Lean citation.** Take $n=3$ and prescribe $a_0=a_1=a_2=0$ on the three cyclic edges. Then $\theta_0=\theta_1=\theta_2=\pi/2$. The odd subsets are singletons and the full set. Their inequalities read $-\pi/2\le0$ and $3\pi/2\le2\pi$, respectively, so the three-dimensional criterion holds.

Any real PSD completion is symmetric. The three cyclic edges already specify every pair of distinct indices; together with diagonal one they force

$$
B=I_3=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}.
$$

Since $\det I_3=1$, its rank is three, so no completion of rank at most two exists. On the other hand, $I_3$ itself is PSD and is the Gram matrix of the standard orthonormal basis $e_1,e_2,e_3\in\mathbb R^3$, so the three-dimensional bound is attained. The planar criterion gives the same obstruction: a sum of three terms $\pm\pi/2$ cannot be an integer multiple of $2\pi$. Thus the uniform bound three cannot be replaced by two for all cycle data. This does not say that every completable input must attain rank three.
:::

The single-cycle criterion answers when one ring of prescribed overlaps can close in the same real three-dimensional space. With several intersecting cycles, another issue remains: a filled edge must have the same value in every local block that uses it. Finding a realization for each block separately does not ensure agreement on shared fill values. We first construct one common angle table, then apply the preceding rank-bounded chordal completion theorem.

::: {.definition #def-ch29-graph-cycle-inequalities title="Simple cycles and angle inequalities on a graph"}
Let $V$ be any finite vertex set and $G$ a simple graph on $V$. A clique is a vertex subset whose distinct vertices are pairwise adjacent. A graph is chordal when it has no induced cycle of length at least four.

For every natural number $m\ge3$, put $I_m=\operatorname{Fin}m$ and

$$
\operatorname{next}_m(i)=i+1\pmod m.
$$

A simple cycle here is an injective map $c:I_m\to V$ satisfying

$$
G.\operatorname{Adj}\bigl(c(i),c(\operatorname{next}_m(i))\bigr)
\quad(i\in I_m).
$$

The cycle need not be induced: simple cycles with chords are included.

A real angle table $\theta:V\times V\to\mathbb R$ satisfies all cycle inequalities when, for every such $m,c$ and every odd-cardinality subset $F\subseteq I_m$,

$$
\begin{aligned}
&\sum_{i\in F}\theta_{c(i),c(\operatorname{next}_m(i))}
-\sum_{i\in I_m\setminus F}
 \theta_{c(i),c(\operatorname{next}_m(i))}\\
&\le (|F|_{\mathbb R}-1)\pi .
\end{aligned}
$$

The complement is taken within the whole of $I_m$. The notation $|F|_{\mathbb R}$ casts the natural-number cardinality to the reals, so subtraction on the right is real subtraction.

:::

::: {.lemma #lem-ch29-joint-angle-table title="One common angle table" lean="D5/S3/QuadraticForms/PartialTwoTreePsdCompletion.exists_joint_angle_table"}
Suppose $\theta$ is symmetric, has zero diagonal, and belongs to the closed interval $[0,\pi]$ on every $G$-edge. If it satisfies all cycle inequalities, there exists a table $\Gamma:V\times V\to\mathbb R$ such that

$$
\begin{gathered}
\Gamma_{ab}=\Gamma_{ba},\qquad \Gamma_{aa}=0,\qquad
0\le\Gamma_{ab}\le\pi,\\
G.\operatorname{Adj}(a,b)\Longrightarrow
\Gamma_{ab}=\theta_{ab},\\
\Gamma_{ab}\le\Gamma_{ac}+\Gamma_{cb},\\
\Gamma_{ab}+\Gamma_{bc}+\Gamma_{ca}\le2\pi .
\end{gathered}
$$

The last two statements hold for every ordered triple $a,b,c\in V$, including repeated vertices. This lemma requires no chordal supergraph and takes neither a global vector realization nor chosen fill values as a premise.

:::

::: proof
On the doubled signed graph $V\times\{0,1\}$ with edge costs $\theta_{ab}$ (same sign) and $\pi-\theta_{ab}$ (opposite sign), the cycle inequalities equate to requiring every opposite-sign closed walk to have cost at least $\pi$. Any missing pair $\{u,v\}$ can be inserted with angle $x=\sup\bigl(\{0\}\cup\{\pi-W(q):q:(u,0)\leadsto(v,1)\}\bigr)$ while preserving this $\pi$ lower bound; taking a maximal supergraph on finite $V$ (necessarily complete) yields $\Gamma$, whose three-edge opposite-sign closed walks give the triangle and $2\pi$-perimeter bounds. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch29-partial-two-tree-rank-three-completion title="Rank-at-most-three completion under the partial-two-tree hypothesis" lean="D5/S3/QuadraticForms/PartialTwoTreePsdCompletion.partial_two_tree_rank_three_iff"}
Let $V$ be any finite vertex set and $G$ a simple graph on $V$. Explicitly assume that there exists a simple graph $H$ **on the same vertex set $V$** such that

$$
G\le H,\qquad H\text{ is chordal},\qquad
\forall C\subseteq V,\quad
H.\operatorname{IsClique}(C)\Longrightarrow |C|\le3.
$$

Here $G\le H$ means that every $G$-edge is an $H$-edge; the clique quantifier includes the empty clique.

Let $A$ be a real symmetric matrix on $V$ satisfying

$$
A_{ii}=1,\qquad
G.\operatorname{Adj}(i,j)\Longrightarrow -1\le A_{ij}\le1,
$$

and put $\theta_{ij}=\arccos(A_{ij})$. The following are equivalent:

1. There exists a real matrix $B$ such that

   $$
   B\succeq0,\qquad \operatorname{rank}_{\mathbb R}B\le3,\qquad
   B_{ii}=1,\qquad
   G.\operatorname{Adj}(i,j)\Longrightarrow B_{ij}=A_{ij}.
   $$

2. The table $\theta$ satisfies all cycle inequalities defined above.

Nonedge entries of $A$ need not belong to $[-1,1]$ and need not be preserved by $B$. No fill values on $H\setminus G$ are prescribed. The vertex set may be empty and the graph disconnected. Closed endpoints $A_{ij}=\pm1$, repeated realization vectors, configurations that do not span three-dimensional space, and singular completions are included. The rank bound is at most three, not necessarily exactly three.

:::

::: proof
For **necessity**, restricting $B$ to any simple cycle yields its odd-subset inequalities via [@thm-ch29-cycle-rank-three-completion]. For **sufficiency**, build the common angle table $\Gamma$ from [@lem-ch29-joint-angle-table] and set $T_{ij}=\cos\Gamma_{ij}$; every $H$-clique has at most three vertices, so the triangle and perimeter bounds make each clique block PSD of rank at most $3$ with shared entries already agreeing, and [@thm-ch29-rank-bounded-chordal-psd-completion] with $d=3$ assembles the global rank-$\le 3$ PSD completion $B$ preserving all $G$-edges. The full proof is checked by the Lean kernel.
:::

The common table resolves agreement of fill values. Separate local clique realizations may assign different inner products to the same unspecified vertex pair, so those witnesses cannot directly supply the input to chordal assembly. Once common entries agree, the preceding rank-bounded assembly theorem aligns equal-Gram families by ambient isometries and assembles them in the same real three-dimensional space.

This is a formalization of established mathematics, with no claim of mathematical novelty. Laurent’s [CWI report BS-R9439 (1994)](https://ir.cwi.nl/pub/5067/5067D.pdf) supplies the relevant angle-polytope and correlation-matrix feasibility results: equation (2.2) on printed page 4, Theorem 4.2 and Proposition 4.3 on page 7, and Theorem 4.7 on page 10. The journal version appeared in 1997, DOI [10.1016/0024-3795(95)00741-5](https://doi.org/10.1016/0024-3795(95)00741-5). The uniform rank-three bound here is obtained separately through rank-bounded chordal assembly; see Laurent–Varvitsiotis, [arXiv:1204.0734v1](https://arxiv.org/abs/1204.0734v1), for background. This section uses the stated same-vertex chordal-supergraph hypothesis directly, without replacing it by a graph-minor criterion. The conclusion is static existence for fixed input; it supplies no uniqueness, algorithm, parameter-continuous fill or physical dynamics, and does not settle the preceding continuous Gram-factor selection question.

::: {.viz src="gram-causal-elliptope" preset="narrow" height="500"}
**One more step remembered, one ring narrower.** The rail adds history from $M = 1$ to $M = 5$: each older anchor adds a magenta ellipse to the slice, nested inside the last, and the cyan window through the amber $\mathbf{Q}$ narrows with it, from all of $[-1, 1]$ to about a quarter of that, with $\mathbf{Q}$ inside throughout. The events live in $\mathbb{R}^6$, so every depth keeps an inside; reading the compatible space as a finite observer's room for choice is this book's interpretation (`MODEL`).
:::

Conversely, if the new inner-product coordinates are forced outside the bubble, the Gram table stops being positive semidefinite and fits in no inner-product space:

::: {.viz src="gram-causal-elliptope" preset="violate" height="500"}
**Filled in outside the bubble: the fifth minor turns negative first.** Five steps are remembered, but $z$ is placed inside the third ring and outside the fourth, so the amber $\mathbf{Q}$ becomes a hollow ring. In the order $\mathbf{Q}, \mathbf{P}_0, \mathbf{P}_{-1}, \dots$ the first four leading principal minors are still nonnegative and $D_5$ turns negative first: the thickened fourth ring is the one that refuses it (Sylvester's criterion, a literature result not formalized in this book).
:::

3. **Omniscient Deadlock, Forgetting-as-Renewal, and the Golden Breath of $\theta^* \approx 0.739$**:
   The interplay between historical memory and orthogonal slack across three observer regimes is summarized below:

| Observer Regime | Historical Backbone $\cos\theta$ & Orthogonal Area $\sin\theta$ | Gram Determinant $\det G$ & Compatible Radius | Geometric & Epistemological Fate |
| :--- | :--- | :--- | :--- |
| **Infinite Omniscient Observer** | Orthogonal slack exhausted: $\sin\theta \to 0$, $M \to \infty$ | $\det G = 0$, compatible radius collapses to $0$ | **Omniscient Deadlock**: welded into the timeless static crystal (cf. [@rem-ch29-wheeler-dewitt-page-wootters-literature]) with zero room for choice or motion |
| **Zero-Memory Instantaneous Observer** | Historical backbone lost: $\cos\theta \to 0$, $M = 0$ | Compatible radius $\sin\theta = 1$ unconstrained | **Maximum Sphere Noise**: devoid of causal continuity, every step degenerates into memoryless random drift |
| **Finite Self-Referential Prototype** (`MODEL`) | Modeled by the 1D Dottie fixed point $\cos\theta^* = \theta^* \approx 0.7391$, $\sin\theta^* \approx 0.6736$ | $\det G > 0$, open corridor radius $(\sin\theta^*)^2 \approx 0.4538 > 0$ | **Golden Breath (`MODEL`)**: a geometric metaphor balancing a causal backbone $\cos\theta^* \approx 0.739$ with orthogonal slack $\sin\theta^* \approx 0.674$ for renewal |

At the other end of the table stands the zero-memory instantaneous observer, with the window wide open:

::: {.viz src="timeless-causal-crystal" preset="right" height="500"}
**Two right angles: the window is wide open.** With $\theta_1 = \theta_2 = 90^\circ$ the cyan and magenta cosines are both $0$ and put no constraint on the third: the window is all of $[-1, 1]$, $\mathbf{C}$ can travel anywhere along the equator, and the amber $c_{AC}$ runs from $-1$ to $1$. Reading this as the "Zero-Memory Instantaneous Observer" row of the table above is this book's interpretation (`MODEL`).
:::

   This seals the book's synthesis of time, causality, and agency in a single aphorism: ***"Globally timeless, hence eternal; finitely observed, hence new at every step."*** (In **[Chapter 35 §35.7](coda-s03-golden-cut-observers.md)** and **[Chapter 38 §38.10](coda-s02-spatial-attractors.md)**, we will pair the Lean-verified **`trureturing` Cut-and-Project Golden Model Set and Zeckendorf Observer Route theorems** with an explicit authorial geometric interpretation (`MODEL`): viewing cross-round invariant operator parameters as internal conjugate-window phase anchors and historical ruins as low-dissipation **spatial attractors**, to illuminate why a finite observer experiences déjà-vu resonance across Cassini's $(-1)^{n+1}$ norm seam and strange-attractor fractal sheets.)

::: {.theorem #thm-ch29-gram-rigidity-and-pell title="Golden-Integer Pell Norm Identity and Unit-Vector Gram Overlap Equivalence" lean="D5/S3/Arith/GoldenPell.pell_form_eq_four_mul_norm, D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization"}
Across arithmetic quadratic lattices and inner-product spaces, discrete seam norms and unit-vector overlap equivalence are established by two Lean-4-verified theorems:

1. **Pell-Type Norm Identity in the Golden-Integer Ring** ([`pell_form_eq_four_mul_norm`](lean:D5/S3/Arith/GoldenPell.pell_form_eq_four_mul_norm)): For every golden integer $g = a + b\varphi \in \mathbb{Z}[\varphi]$ (where $\varphi^2 = \varphi + 1$), its quadratic norm $\operatorname{norm}(g) = a^2 + ab - b^2$ satisfies the exact Pell difference-of-squares identity

   $$
   (2a + b)^2 - 5b^2 = 4\,\operatorname{norm}(g).
   $$

2. **Unit Gram Overlap Criterion and Equivalence Relation** ([`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)): Let $E$ be an inner-product space over $\mathbb{K}$ (`RCLike`) and $\operatorname{record} : \mathrm{Index} \to E$ a normalized family of vectors ($\forall i,\, \|\operatorname{record}(i)\| = 1$). Then for all indices $i, j \in \mathrm{Index}$, unit inner-product overlap characterizes exact vector equality:

   $$
   \forall i, j,\quad \langle \operatorname{record}(i),\, \operatorname{record}(j)\rangle_{\mathbb{K}} = 1 \iff \operatorname{record}(i) = \operatorname{record}(j),
   $$

   and unit-Gram indistinguishability $(i, j) \mapsto \bigl(\langle \operatorname{record}(i),\, \operatorname{record}(j)\rangle_{\mathbb{K}} = 1\bigr)$ forms an equivalence relation (`Equivalence`) on $\mathrm{Index}$.
:::

::: proof
Part 1 expands $(2a+b)^2-5b^2 = 4(a^2+ab-b^2) = 4\,\operatorname{norm}(g)$; Part 2 uses the unit-vector Cauchy–Schwarz equality criterion to characterize $\langle\operatorname{record}(i),\operatorname{record}(j)\rangle_{\mathbb K}=1 \iff \operatorname{record}(i)=\operatorname{record}(j)$ and lifts equality to an equivalence relation. The full proof is checked by the Lean kernel.
:::

---
