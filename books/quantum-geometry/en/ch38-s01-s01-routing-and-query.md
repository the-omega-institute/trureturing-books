# P.1 Reversible routing and clean queries {#sec-ch38-s01-s01-routing-and-query}

::: {.remark #rem-ch38-qram-page-wootters-literature title="Timeless Clock-System Entanglement and Bucket-Brigade QRAM Routing Trees (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** Two foundational theoretical-physics and quantum-computer-architecture models compared alongside our ontological memory-pointer interpretive model belong to external classical literature and are not formalized as standalone declarations in this book's frozen formal corpus:

1. **Timeless Clock–System Entanglement Formalism (D. N. Page & W. K. Wootters, *Phys. Rev. D* **27**, 2885–2892, 1983)**: Under a timeless global constraint $H\lvert\mathbf{\Psi}\rangle = 0$ with zero external coordinate time, a static global eigenstate $\lvert\mathbf{\Psi}\rangle = \sum_t \lvert t\rangle_C \otimes \lvert\psi(t)\rangle_S$ entangles a clock register $C$ with a system register $S$; apparent dynamical evolution arises relationally by conditioning on the clock pointer reading $\lvert t\rangle_C$ via $\lvert\psi(t)\rangle_S = \langle t\rvert_C \lvert\mathbf{\Psi}\rangle$;
2. **Bucket-Brigade Quantum Random Access Memory (V. Giovannetti, S. Lloyd & L. Maccone, *Phys. Rev. Lett.* **100**, 160501, 2008)**: For an array of $N = 2^n$ memory cells, conventional fanout decoders toggle $\Theta(N)$ transistor switches per query, a switch count exponential in address width $n$; bucket-brigade QRAM places three-state (`wait / left / right`) routing switches at the nodes of a depth-$n$ binary tree so that an $n$-qubit superposition address $\sum_{x \in \{0,1\}^n} \alpha_x \lvert x\rangle_{\mathrm{addr}} \otimes \lvert 0\rangle_{\mathrm{data}}$ activates only $O(n) = O(\log N)$ switches along each active root-to-leaf path to perform coherent superposition readout $\sum_{x \in \{0,1\}^n} \alpha_x \lvert x\rangle_{\mathrm{addr}} \otimes \lvert D_x\rangle_{\mathrm{data}}$. This counts active nodes per branch; the full tree still requires $O(N)$ hardware. Decoherence costs depend on noise and implementation as well as path length.
:::

Alongside that physical proposal with three-state routers, we can distinguish a Boolean reversible network defined gate by gate. S. Arunachalam, V. Gheorghiu, T. Jochym-O'Connor, M. Mosca, and P. V. Srinivasan (*New J. Phys.* **17**, 123010, 2015, [Section IV, Figure 9, and equation (11)](https://doi.org/10.1088/1367-2630/17/12/123010)) implement binary routing with Toffoli and CNOT gates, then read classical memory and reverse the routing. The formalization below follows that Boolean construction and extends readout to any additive commutative group. Its scope is distinct from the physical three-state bucket-brigade architecture above.

First specify the addresses, wires, and initialization. For every natural depth $n$, including $n=0$, write $A_n=\operatorname{Address}(n)$ and $W_n=\operatorname{Wires}(n)$, defined recursively by

$$
\begin{aligned}
A_0&=\operatorname{Unit}, & A_{n+1}&=\operatorname{Bool}\times A_n,\\
W_0&=\operatorname{Bool}, & W_{n+1}&=W_n\times W_n.
\end{aligned}
$$

$\operatorname{Unit}$ has one element $()$, the empty address; $\operatorname{Bool}=\{\mathrm{false},\mathrm{true}\}$. A leading address bit of $\mathrm{false}$ selects the left subregister and $\mathrm{true}$ the right. The map $\operatorname{root}$ reads the leftmost input wire; $\operatorname{clean}$ puts the enable value $e$ on that wire and $\mathrm{false}$ on every scratch wire:

$$
\begin{aligned}
\operatorname{root}(0,w)&=w,\\
\operatorname{root}(n+1,(l,t))&=\operatorname{root}(n,l),\\
\operatorname{clean}(0,e)&=e,\\
\operatorname{clean}(n+1,e)&=(\operatorname{clean}(n,e),\operatorname{clean}(n,\mathrm{false})).
\end{aligned}
$$

The parent enable is reused as the left output, without a separate register for every intermediate node. The map $\operatorname{leaf}(n,w,i)$ follows the bits of $i$ left or right to read one Boolean wire; at depth zero it simply reads $w$. In contrast, $\operatorname{route}(n,a)$ is the wire permutation on $W_n$ defined by the actual gate network. It is the identity at depth zero. At depth $n+1$, it first splits using the leading address bit $b$, then recursively routes both subregisters using the same remaining address. If the two root wires initially hold $x,y$, the split first applies a Toffoli to obtain $y'=y\oplus(b\land x)$, then a CNOT to obtain $(x\oplus y',y')$, where $\oplus$ denotes XOR; all other wires are untouched. Both steps have inverses on every wire configuration, without a clean-scratch precondition.

Fix a classical memory $D:A_n\to G$, where $G$ is any additive commutative group. The sum $\operatorname{readAmount}(n,D,w)$ recursively adds the contributions of the left subtree and then the right. Equivalently,

$$
\operatorname{readAmount}(n,D,w)=\sum_{i\in A_n}
\begin{cases}
D(i),&\operatorname{leaf}(n,w,i)=\mathrm{true},\\
0,&\operatorname{leaf}(n,w,i)=\mathrm{false}.
\end{cases}
$$

The corresponding reversible leaf-readout operation lets each leaf wire control the bus translation $r\mapsto r+D(i)$, adding nothing when the wire is false. At every fork it reads the entire left subtree before the right, serially using the same bus and preserving all wires. The permutation $\operatorname{query}(n,D)$ acts on $A_n\times(W_n\times G)$: it preserves the address $a$ and applies $\operatorname{route}(n,a)$, leaf readout, and $\operatorname{route}(n,a)^{-1}$ in that order. Thus it is defined on dirty scratch wires and arbitrary initial bus values as well. Boolean XOR readout is the choice $G=\mathbb Z/2\mathbb Z$; arbitrary additive commutative groups are the mathematical extension used here.

Only when introducing finite matrices do we additionally require $G$ to be finite. With $S_n=A_n\times(W_n\times G)$, the complex permutation matrix $Q_{n,D}:=\operatorname{queryMatrix}(n,D)$ indexed by $S_n$ sends a basis state $t$ forward to $\operatorname{query}(n,D)(t)$, so an amplitude function $f:S_n\to\mathbb C$ pulls back along the inverse permutation:

$$
\bigl(Q_{n,D}f\bigr)(s)
=f\bigl(\operatorname{query}(n,D)^{-1}(s)\bigr).
$$

Triples $(a,w,r)$ below abbreviate $(a,(w,r))$. For any complex amplitude function $\psi:A_n\times G\to\mathbb C$, the initialized embedding $\operatorname{initialized}(n,\psi)$ places it into the workspace with the root enabled and every scratch wire false:

$$
\operatorname{initialized}(n,\psi)(a,w,r)=
\begin{cases}
\psi(a,r),&w=\operatorname{clean}(n,\mathrm{true}),\\
0,&w\ne\operatorname{clean}(n,\mathrm{true}).
\end{cases}
$$

There is no normalization requirement on $\psi$ or requirement that the bus start at zero; the address and bus may have arbitrary joint complex amplitudes.

::: {.theorem #thm-ch38-reversible-qram-correctness title="Arbitrary-Depth Boolean Routing, Reversible Readout, and Full Complex-Amplitude Action" lean="D5/S3/Quantum/Routing/ReversibleQram.correctness"}
The following four properties hold simultaneously as a conjunction:

1. **Clean one-hot routing**: For every $n\in\mathbb N$, $a,i\in A_n$, and $e\in\operatorname{Bool}$,
   $$
   \operatorname{leaf}\bigl(n,\,\operatorname{route}(n,a,\operatorname{clean}(n,e)),\,i\bigr)
   =\begin{cases} e,&i=a,\\ \mathrm{false},&i\ne a. \end{cases}
   $$
   A true root enable produces exactly one true leaf; a false enable produces none.
2. **Query action on arbitrary wires**: For every $n\in\mathbb N$, any additive commutative group $G$, $D:A_n\to G$, $a\in A_n$, arbitrary wire state $w\in W_n$, and arbitrary $r\in G$,
   $$
   \operatorname{query}(n,D)(a,w,r)=\bigl(a,\,w,\,r+\operatorname{readAmount}(n,D,\operatorname{route}(n,a,w))\bigr),
   $$
   preserving $a,w$ and adding to the bus the sum of the data at all true leaves after routing.
3. **Lossless workspace restoration and exact readout**: For every $n\in\mathbb N$, any additive commutative group $G$, $D:A_n\to G$, $a\in A_n$, and arbitrary $r\in G$,
   $$
   \operatorname{query}(n,D)\bigl(a,\operatorname{clean}(n,\mathrm{true}),r\bigr)=\bigl(a,\operatorname{clean}(n,\mathrm{true}),r+D(a)\bigr),
   $$
   restoring both the true root enable and every scratch wire while shifting the bus to $r+D(a)$.
4. **Unitarity and full complex-amplitude pullback**: For every $n\in\mathbb N$, every finite additive commutative group $G$, and every $D:A_n\to G$, the permutation matrix $Q_{n,D}$ satisfies $Q_{n,D}^\dagger Q_{n,D}=I$ and $Q_{n,D}Q_{n,D}^\dagger=I$ on all of $S_n$; moreover, for every $\psi:A_n\times G\to\mathbb C$,
   $$
   Q_{n,D}\,\operatorname{initialized}(n,\psi)=\operatorname{initialized}\bigl(n,\,(a,r)\mapsto\psi(a,\,r-D(a))\bigr).
   $$
   Thus the output amplitude at address–bus coordinate $(a,r)$ comes from input $(a,r-D(a))$, and workspace support remains confined to $\operatorname{clean}(n,\mathrm{true})$.

The quantifiers include every natural depth, in particular $n=0$ with its unique empty address. The first three clauses do not require $G$ to be finite, and the fourth places no normalization hypothesis on $\psi$.
:::

::: proof
Start with a single split: for initial root wires $(e,\mathrm{false})$, the Toffoli followed by the CNOT yields $(e\land\neg b,e\land b)$. Induction on depth along the actual routing permutation establishes the one-hot specification—only the leaf selected by $a$ retains $e$—and recursive leaf reading proves clause 1 (at depth zero routing is the identity on the singleton address $()$, requiring no positive-depth hypothesis).

Next induct along serial leaf readout: each controlled translation shifts only the bus, so left-then-right traversal yields $r+\operatorname{readAmount}(n,D,w)$. Conjugating by routing and its inverse restores any original wire state $w$, proving clause 2; on $\operatorname{clean}(n,\mathrm{true})$, the one-hot property reduces the sum to $D(a)$ and restores both the true root enable and all false scratch wires, proving clause 3.

Finally, $\operatorname{query}(n,D)$ permutes all of $S_n$, so its inverse yields the adjoint matrix and both products equal the identity. Pulling amplitudes back along the inverse query sends clean output $(a,\operatorname{clean}(n,\mathrm{true}),r)$ to $(a,\operatorname{clean}(n,\mathrm{true}),r-D(a))$, while dirty output workspaces are preserved with zero initialized amplitude, establishing clause 4. The full proof is checked by the Lean kernel.
:::

[@thm-ch38-reversible-qram-correctness] concerns an **ideal reversible Boolean network on fixed classical data and its complex linear action**. Routing applies gates recursively to both subtrees, and leaf readout visits every leaf serially. The theorem supplies no $O(\log N)$ bound on total query circuit depth, gate count, or noise cost, and establishes neither physical bus locality, a three-state `wait / left / right` router implementation, nor copying of unknown quantum memory. Section IV of Arunachalam et al. itself warns that its bus interacts with all memory bits and may not be physically realistic. The literature's count of active nodes per branch, the Page–Wootters mechanism, and the observer–cosmic-memory interpretive model retain their separate evidential boundaries. The six-switch illustration in [§36.2](ch38-s01-static-qram.md) still depicts a path in the physical bucket-brigade proposal above; it is not a complete gate schedule for this theorem.

The Boolean network must also be distinguished from a three-state construction with actual spatial modes. Hann, Lee, Girvin and Jiang, [arXiv:2012.05340v2](https://arxiv.org/pdf/2012.05340v2), Section II.B and Figure 1(b), the sequential schedule in Appendix A, and Appendix B equation (B1), supply the ideal spatial qutrit construction used below. Addresses use the same $A_n$ as above; the remaining states and operations are separate from the Boolean network.

The basis labels are $Q=\{W,0,1\}$, encoding Boolean bits via $\operatorname{encode}(\mathrm{false})=0$ and $\operatorname{encode}(\mathrm{true})=1$. For a router $W$ means waiting; for a spatial mode it means vacuum. The first coordinate of $\operatorname{Tree}(n)=Q\times\operatorname{Interior}(n)$ is the incident mode, $\operatorname{Interior}(0)=\operatorname{Unit}$, and $\operatorname{Interior}(n+1)=Q\times\operatorname{Tree}(n)\times\operatorname{Tree}(n)$: the first factor is the router, and the two child incident modes are exactly the parent's left and right output modes, without additional copies. A full basis configuration is $S_n=\operatorname{State}(n)=Q^n\times Q\times\operatorname{Tree}(n)$, comprising $n$ distinct address slots, a separate external bus, and the spatial tree; the vacuum state sets every router and mode to $W$.

The absorption gate is a full three-state SWAP between incident mode and router; the local routing gate swaps incident and left output when the router is $0$, then incident and right output when it is $1$. These are literal permutations even on arbitrary dirty basis configurations. The fixed sequential schedule $\operatorname{load}(n,k)$ exchanges each of the first $k$ address slots with the root incident mode and passes it through the programmed levels to its waiting router; its schedule depends on depth and indices, never on address values. In the intermediate state $\operatorname{loading}(n,a,p,k)$, consumed address slots are $W$, the remaining slots retain their encoded address bits, the external bus retains any $p\in Q$, and the programmed tree $\operatorname{programmed}(n,a,k)$ stores the first $k$ bits only in the routers on the address prefix path, with all spatial modes and other routers in $W$.

The transport operation $\operatorname{transport}(n)$ applies local controlled SWAPs down the tree to carry a root incident payload (placed into a tree $\tau$ by $\operatorname{input}(n,\tau,p)$) to a spatial leaf. The arrived state $\operatorname{arrived}(n,a,p)$ retains the fully programmed routers, places $p$ only at leaf $a$, and leaves all other modes $W$; $\operatorname{leaf}$ observes an actual leaf mode. For fixed classical memory $D:A_n\to\operatorname{Bool}$, leaf readout applies equation (B1)'s $\widetilde X^{D(i)}$ at every leaf: a true datum exchanges $0$ and $1$, and $W$ is always fixed. The forward circuit fully loads the address, exchanges the external bus with the root incident mode, then transports it; the query permutation $\operatorname{query}(n,D)$ consists of this forward operation, leaf readout, and the exact inverse of the forward operation. Define the clean input $\operatorname{clean}(n,a,b):=\operatorname{loading}(n,a,\operatorname{encode}(b),0)$.

Write $Q_{n,D}$ for the complex permutation matrix of $\operatorname{query}(n,D)$ on all of $S_n$. For arbitrary $\psi:A_n\times\operatorname{Bool}\to\mathbb C$, its initialized embedding is

$$
\begin{aligned}
&\operatorname{initialized}(n,\psi)(s)\\
&\quad=\sum_{a\in A_n}\sum_{b\in\operatorname{Bool}}
\begin{cases}\psi(a,b),&s=\operatorname{clean}(n,a,b),\\0,&\text{otherwise}.\end{cases}
\end{aligned}
$$

::: {.theorem #thm-ch38-spatial-qutrit-qram-correctness title="All-Depth Sequential Spatial Qutrit QRAM: Loading, Transport, and Clean Lookup" lean="D5/S3/Quantum/Routing/HannSpatialQram.correctness"}
The following four conjuncts hold simultaneously:

1. **Sequential address loading**: For every $n\in\mathbb N$, $a\in A_n$, external bus label $p\in Q$, and $k\le n$,
   $$
   \operatorname{load}(n,k)\bigl(\operatorname{loading}(n,a,p,0)\bigr)=\operatorname{loading}(n,a,p,k).
   $$
2. **Spatial transport and leaf readout**: For every $n\in\mathbb N$, $a\in A_n$, and $p\in Q$,
   $$
   \operatorname{transport}(n)\bigl(\operatorname{input}(n,\operatorname{programmed}(n,a,n),p)\bigr)=\operatorname{arrived}(n,a,p),
   $$
   and for every $i\in A_n$, the transported leaf mode $\operatorname{leaf}$ equals $p$ if $i=a$ and $W$ otherwise.
3. **Clean basis lookup and workspace restoration**: For every $n\in\mathbb N$, $D:A_n\to\operatorname{Bool}$, $a\in A_n$, and Boolean input bus value $b\in\operatorname{Bool}$,
   $$
   \operatorname{query}(n,D)\bigl(\operatorname{clean}(n,a,b)\bigr)=\operatorname{clean}\bigl(n,a,b\mathbin{\oplus}D(a)\bigr).
   $$
4. **Full-space unitarity and arbitrary-amplitude lookup**: For every $n\in\mathbb N$ and $D:A_n\to\operatorname{Bool}$, both $Q_{n,D}^\dagger Q_{n,D}=I$ and $Q_{n,D}Q_{n,D}^\dagger=I$ hold on all of $S_n$; for every complex amplitude function $\psi:A_n\times\operatorname{Bool}\to\mathbb C$ (without a normalization assumption),
   $$
   Q_{n,D}\,\operatorname{initialized}(n,\psi)
   =\operatorname{initialized}\bigl(n,\,(a,b)\mapsto\psi(a,\,b\mathbin{\oplus}D(a))\bigr).
   $$

Every quantifier includes $n=0$: there are no address slots or routers, but there is one empty address and one spatial leaf, and the query still exchanges the bus, reads, and returns it. Clauses 1 and 2 allow payload $W$, in which case every transported leaf is vacuum; Clauses 3 and 4 use the two encoded Boolean bus labels.
:::

::: proof
Induct first over the injection count $k\le n$: local full SWAPs send the next address bit through the programmed prefix into its waiting router, extend that prefix, clear the incident and output modes traversed, and leave the unselected subtree in vacuum, establishing the full intermediate state $\operatorname{loading}(n,a,p,k)$. Induction over the spatial tree's controlled SWAPs then gives the full arrived state $\operatorname{arrived}(n,a,p)$ for every qutrit payload and the value at each leaf. Leaf readout fixes vacuum and flips the occupied label to $\operatorname{encode}(b\mathbin{\oplus}D(a))$; reversing the forward gate sequence restores the address slots, bus position, all waiting routers, and every vacuum spatial mode, with the unique depth-zero leaf supplying the base case of both inductions.

Finally, the complex permutation matrix of the query satisfies both adjoint identities on all of $S_n$; pulling arbitrary joint address–bus amplitudes back along the inverse permutation on initialized support gives Clause 4 by self-inverseness of XOR. The full proof is checked by the Lean kernel.
:::

The theorem [@thm-ch38-spatial-qutrit-qram-correctness] verifies this **ideal spatial qutrit circuit with fixed classical data and sequential loading**. It does not identify its dirty-configuration permutation with Appendix A's pipelined Figure 10 schedule, or the earlier architecture's fiducial qubit $f$ with $W$. It gives no microscopic Hamiltonian, hardware realization, noise, resource, depth, or global superposition activation bound, and does not copy unknown quantum states. The separate Boolean network with general additive-group readout, the Page–Wootters literature mechanism, the 2008 architecture's per-branch path count, and the observer–universe interpretive model retain their respective boundaries.
