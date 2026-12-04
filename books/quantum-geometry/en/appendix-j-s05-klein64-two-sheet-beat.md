# J.5 The Beat behind the Two-Sheet Channel: Two Sheets, Twenty-Four Vertices and One Threshold {#sec-klein64-two-sheet-beat}

In [§39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) the two-sheet channel and the beat stand side by side. The beat of [J.3](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) and [J.4](appendix-j-s04-klein64-mixed-frames.md#sec-klein64-mixed-frames) uses only the dephasing $D_\eta$; run on its own with $\eta>0$, the channel drives the purity of the unconditional state to $\tfrac18+\tfrac12(a-\tfrac12)^2$, and the loop does not close. If $\Theta$ is applied after every step of the channel, where does the loop close?

The answer fits in one paragraph. It depends on whether the gate labels are kept. If they are discarded, the state after one beat is exactly the product of a $2\times2$ state on the two sheets with the completely mixed state inside the sheet; from then on it is the two-slot beat of J.3 with one extra sheet swap, and every orbit can be written down. When the two sheets carry unequal weight, the purity tends to $\tfrac14$, and for $\eta>0$ all the weight ends up on the heavier sheet and swaps sheets at every beat; when the sheets carry equal weight, the state ends on one of a pair of closed frames carrying cross-sheet coherence if the trace of the cross-sheet block is nonzero and $\eta<\tfrac12$, and returns to the horizon $I_8/8$ otherwise. After the gate average nothing is left inside a sheet, so the eight-slot problem reduces to two effective slots, and the strength up to which a coherent closed frame survives is the two-slot value $\tfrac12$. If the labels are kept, the sixty-four gates permute the twenty-four vertices of the 24-cell, and they also permute a three-by-three square of nine traceless real symmetric matrices that square to the identity, rows to rows and columns to columns; the three rows belong to the three vertex frames and the three columns to the three root frames. In coordinates that turn with the gates, a beat does just one thing: the three coefficients in the row of the current beat escape the dephasing, the six coefficients in the other two rows are multiplied by $1-\eta$, and the result is squared and normalized; which row is current follows a Markov chain on the three rows. As a consequence the threshold $1-\eta=2^{-3/2}$ holds for every state with all its weight on one sheet: below it, the state almost surely ends on a sheet with flat spectrum, the same end point as with the labels discarded; above it, a state without flat spectrum almost surely does not tend to the flat spectrum. A state that starts from a single-sheet basis vector stays a mixture of the flat spectrum on a sheet with a pure vertex state, with a single polarization parameter: above the threshold it almost surely comes close to one infinitely often; for $\eta\le\eta_c(4)$ it eventually never drops below the polarization of the four-slot closed frame without gates, while at the strengths in between it also comes close to zero infinitely often. A state diagonal in a root frame whose largest and smallest eigenvalues add up to more than the middle two does not tend to the flat spectrum along any gate sequence, at the threshold and above it. When both sheets carry weight but there is no cross-sheet coherence, the logarithm of the ratio of the sheet weights doubles at every beat, up to a correction of absolute value at most $\ln4$, so a sheet that leads by a factor of four wins along every gate sequence. Linearized at a sheet with flat spectrum, all nine Lyapunov exponents equal exactly $\ln2+\tfrac23\ln(1-\eta)$, and this fixes the threshold.

The two readings themselves are a `MODEL`. Every conclusion on this page is a manual derivation from them: the gate-average step has a frozen theorem, and the derivations use the convergence result of J.3 and three literature results (the strong law of large numbers for finite Markov chains, Lévy's zero-one law, and the strong law of large numbers for martingale differences with bounded increments); the square is the Mermin–Peres square of the literature, and this identification is a literature result. What rests only on floating-point evidence (`NUM`) or is not proved is listed in the last two sections.

The notation follows J.3: $c=1-\eta$ is the retention rate, $D_\eta$ multiplies every off-diagonal entry in the computational basis by $c$, $\Theta(R)=R^2/\operatorname{Tr}R^2$, $T_\eta=\Theta\circ D_\eta$, and $\Phi_m$ and $\eta_c(m)$ are as in [the section of J.3 on the critical strength](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames). The eight coordinates split into two sheets, each with the four quaternion coordinates $1,i,j,k$; the diagonal blocks of an $8\times8$ density matrix are $A,D$ and the cross-sheet block is $B$. The main text writes $a=\operatorname{Tr}A$ and $c=\operatorname{Tr}B$; on this page $c$ is reserved for $1-\eta$, so the trace of the cross-sheet block is written $g=\operatorname{Tr}B$. The $2\times2$ state $M=\bigl(\begin{smallmatrix}a&g\\g&1-a\end{smallmatrix}\bigr)$ on the two sheets is the partial trace over the four coordinates inside a sheet; write also $s=2a-1$ (the difference of the sheet weights) and $x=2g$ (the cross-sheet coherence), so that positivity gives $s^2+x^2\le1$. $X$ is the $2\times2$ permutation matrix that swaps the sheets.

The gates follow the main text: $S=\{(1\pm i\pm j\pm k)/2\}$, $T_{u,v}(q)=uq\bar v$, $J(q)=\bar q\,i$. One step with label $(u,v)\in S\times S$ applies $T_{u,v}$ to both sheets, swaps the sheets, applies $J$ on each sheet, and then applies $D_\eta$. Write $G_{u,v}=J\circ T_{u,v}$ (a $4\times4$ orthogonal matrix) and $O_{u,v}=X\otimes G_{u,v}$ for the orthogonal part of the whole step; one step is $\rho\mapsto D_\eta\bigl(O_{u,v}\rho O_{u,v}^{\!\top}\bigr)$.

**Two readings (`MODEL`).** The beat of the main text dephases first and then applies $\Theta$. Replacing the dephasing by one full step of the two-sheet channel can be read in two ways.

- Discarding the gate label: $\bar{\mathcal T}(\rho)=\Theta\Bigl(\tfrac1{64}\sum_{u,v}D_\eta\bigl(O_{u,v}\rho O_{u,v}^{\!\top}\bigr)\Bigr)$.
- Keeping the gate label: at every beat one gate is drawn independently and uniformly, $\mathcal T_{u,v}(\rho)=\Theta\bigl(D_\eta(O_{u,v}\rho O_{u,v}^{\!\top})\bigr)$.

## Discarding the labels: only two slots remain

**Result 1 (manual derivation).** For every $\rho$,

$$
\bar{\mathcal T}(\rho)=M'\otimes\frac{I_4}{4},\qquad M'=\Theta\bigl(X\,D_\eta(M)\,X\bigr),
$$

where $D_\eta$ and $\Theta$ on the right act on two slots. In terms of $(s,x)$:

$$
(s',x')=\frac{(-2s,\;2cx)}{1+s^2+c^2x^2}.
$$

The eight-dimensional purity of $M\otimes I_4/4$ is $(1+s^2+x^2)/8$. The channel alone gives $(s,x)\mapsto(-s,cx)$, which is the $\mathcal P_n$ of the main text; what $\Theta$ adds is the common factor $2/(1+s^2+c^2x^2)$.

Proof. The gate average of §39.11.3 in the main text replaces each block $Y$ of order four by $\operatorname{Tr}(Y)I_4/4$, the cross-sheet block included (for rational matrices this is the frozen theorem [`uniform_gate_twirl`](lean:D5/S3/Quantum/AURICOmega/Klein64TwoSheetPurity.uniform_gate_twirl)); the swap exchanges $a$ and $1-a$, and $J$ preserves scalar blocks. The entries of the cross-sheet block are all off-diagonal entries of the eight-dimensional matrix, so $D_\eta$ multiplies them by $c$; the blocks inside the sheets are already scalar and are not affected by $D_\eta$. The averaged state is therefore $\widetilde M\otimes I_4/4$ with $\widetilde M=X\,D_\eta(M)\,X$. Since $(\widetilde M\otimes I_4/4)^2=\widetilde M^2\otimes I_4/16$, normalizing gives the first formula. In terms of the entries of $M$: the difference of the diagonal entries of $\widetilde M^2$ is $-s$, its off-diagonal entry is $cx/2$, and its trace is $(1+s^2+c^2x^2)/2$.

**From the second beat on, the gate label plays no role.** For the family $M\otimes I_4/4$ one has $G\,I_4\,G^{\!\top}=I_4$, so each single gate gives the same result as the average: this family is also invariant under the beat with labels kept, and the two readings agree on it.

**Result 2 (manual derivation): all orbits.** Items 1 to 3 assume $0<\eta\le1$.

1. $s_0\ne0$ (unequal sheet weights): $\lvert s_n\rvert$ increases to $1$ (strictly if $\lvert s_0\rvert<1$; if $\lvert s_0\rvert=1$ the state is already on the two-cycle), $x_n\to0$, and $s_n$ changes sign at every beat; if $x_0\ne0$ and $c>0$, then $s_n/x_n=(-1/c)^n\,s_0/x_0$. The end point is a two-cycle: all the weight on one sheet with flat spectrum inside it ($E_{11}\otimes I_4/4$ alternating with $E_{22}\otimes I_4/4$), purity $\tfrac14$; at even beats the weight sits on the sheet that was heavier initially. For $x_0=0$ there is a closed form $\dfrac{1-\lvert s_n\rvert}{1+\lvert s_n\rvert}=\Bigl(\dfrac{1-\lvert s_0\rvert}{1+\lvert s_0\rvert}\Bigr)^{2^n}$.
2. $s_0=0$ (equal sheet weights): $s_n=0$ and $x_{n+1}=2cx_n/(1+c^2x_n^2)$. For $\eta<\tfrac12$ and $x_0\ne0$, $x_n\to\pm x_*$ (with the sign of $x_0$), where $x_*=\sqrt{2c-1}/c=\sqrt{1-2\eta}/(1-\eta)$, and the purity tends to $\tfrac18+\tfrac{1-2\eta}{8(1-\eta)^2}$; this is the two-slot closing condition $c^2x^2=2c-1$ of J.3. For $\eta\ge\tfrac12$, $x_n\to0$ and the state returns to the horizon $I_8/8$: for $\eta>\tfrac12$ the decay is eventually geometric with ratio $2c$; for $\eta=\tfrac12$, $1/x_{n+1}^2=1/x_n^2+\tfrac12+x_n^2/16$ and $x_n^2\sim2/n$.
3. The only periodic orbits are the horizon $(0,0)$; for $\eta<\tfrac12$ the two closed frames $(0,\pm x_*)$ carrying cross-sheet coherence; and the two-cycle $(\pm1,0)$. Multipliers: at the horizon, $-2$ in the $s$ direction and $2c$ in the $x$ direction; at $(0,\pm x_*)$, $-1/c$ in the $s$ direction and $(1-c)/c$ in the $x$ direction; on the two-cycle the $x$ direction is multiplied by $c$ at every beat, and the $s$ direction is of second order: $1-\lvert s'\rvert=\bigl((1-\lvert s\rvert)^2+c^2x^2\bigr)/(1+s^2+c^2x^2)$.
4. For $\eta=0$ there is no dephasing: $r=\sqrt{s^2+x^2}$ satisfies $r'=2r/(1+r^2)$ and the direction only has $s$ flipped; every pure $M$ ($r=1$) lies on the two-cycle $(s,x)\leftrightarrow(-s,x)$, which is a fixed point when $s=0$.

Proof. $\lvert s'\rvert/\lvert s\rvert=2/(1+s^2+c^2x^2)\ge1$, because $s^2+c^2x^2\le s^2+x^2\le1$; for $c<1$ equality holds only at $\lvert s\rvert=1$, $x=0$. The sequence $\lvert s_n\rvert$ is monotone and bounded, so the ratio of consecutive terms tends to one and $s_n^2+c^2x_n^2\to1$; with $s_n^2\le1-x_n^2$ this gives $(1-c^2)x_n^2\to0$, hence $x_n\to0$ and $\lvert s_n\rvert\to1$. The relation $s'/x'=-(s/x)/c$ gives the ratio formula. For $x=0$, $\lvert s'\rvert=2\lvert s\rvert/(1+s^2)$; with $\lvert s\rvert=\tanh t$ this is $t\mapsto2t$, and $(1-\tanh t)/(1+\tanh t)=e^{-2t}$. For $s=0$ the map is the one-dimensional map $x\mapsto2cx/(1+c^2x^2)$. It is odd and increasing on $[0,1]$; for $2c>1$ it exceeds $x$ on $(0,x_*)$ and is below $x$ on $(x_*,1]$, and for $2c\le1$ it is below $x$ on $(0,1]$, so orbits tend monotonically to $x_*$ or to $0$. For $\eta=\tfrac12$, $1/x'=1/x+x/4$, and squaring gives the recursion. Periodic orbits: for $s\ne0$, $\lvert s_n\rvert$ increases strictly unless the point is already $(\pm1,0)$; for $s=0$ the one-dimensional map is increasing and has no two-cycles. The multipliers follow by differentiating at each point; at $(0,\pm x_*)$ the denominator equals $2c$.

**Reading.** After the gate average nothing is left inside a sheet, and the eight-slot problem reduces to two effective slots, namely the two sheets; so the strength up to which a coherent closed frame survives is $\eta_c(2)=\tfrac12$, not the eight-slot $\eta_c(8)\approx0.602$. Between the two sheets the heavier one always wins, with no threshold; this is the statement of J.3 that "between two slots, the larger diagonal entry always wins". The coherent closed frames exist only when the sheets carry equal weight, and an imbalance between the sheet weights makes them unstable with multiplier $-1/c$: the closing is still held by the symmetry that swaps the sheets, in line with [the section of J.3 on symmetry protection](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames). The main text says that for the channel alone "tending to $\tfrac18$ requires $a=\tfrac12$"; once $\Theta$ is attached, $a=\tfrac12$ is exactly the invariant line on which the closed frames lie.

**Example (rational, checkable by hand).** $\eta=\tfrac38$ ($c=\tfrac58$): $x_*=\tfrac45$, and the purity of the closed frame is $\tfrac{41}{200}$. Starting from the in-phase superposition of the first coordinate on each sheet in the main text ($a=g=\tfrac12$, that is $s=0$, $x=1$), $x$ runs through $1,\ \tfrac{80}{89},\ \tfrac{8900}{10421},\dots\to\tfrac45$; under the channel alone the same state has purity $(1+c^{2n})/8\to\tfrac18$. An unbalanced example: for any $\eta$, with $x_0=0$ and $s_0=\tfrac15$, $\lvert s\rvert$ runs through $\tfrac15,\ \tfrac5{13},\ \tfrac{65}{97},\ \tfrac{6305}{6817},\dots$, and the corresponding values of $(1-\lvert s\rvert)/(1+\lvert s\rvert)$ are $\tfrac23,\ \tfrac49,\ \tfrac{16}{81},\ \tfrac{256}{6561}$.

## Keeping the labels: twenty-four vertices and a square of nine matrices {#keeping-the-labels-twenty-four-vertices-and-a-beat-on-eigenvalues}

**The gates permute the vertices of the 24-cell (manual derivation).** The twenty-four unit quaternions $\pm1,\pm i,\pm j,\pm k,(\pm1\pm i\pm j\pm k)/2$ are closed under multiplication and conjugation and are the vertices of the 24-cell; $G_{u,v}$ maps them to themselves. Up to sign they form twelve lines: four axis lines ($1,i,j,k$) and eight half-integer lines. The $64$ maps $G_{u,v}$ are pairwise distinct; $32$ of them are signed permutation matrices ($u\bar v\in\{\pm1,\pm i,\pm j,\pm k\}$: the $8$ with $u=v$, plus $8$ each with $u=\pm iv,\pm jv,\pm kv$), and the remaining $32$ have all entries equal to $\pm\tfrac12$. From an axis vertex, the image is an axis vertex with probability $\tfrac12$; from a half-integer vertex, with probability $\tfrac14$. So the type of the vertex (axis or half-integer) is itself a two-state Markov chain, with stationary distribution $(\tfrac13,\tfrac23)$.

Proof. $T_{u,v}(e_t)=(ue_t\bar u)(u\bar v)$, and $ue_t\bar u$ is a signed basis unit; so the whole gate is a signed permutation when $u\bar v$ is a basis unit, and has entries $\pm\tfrac12$ otherwise. $J$ is a signed permutation and changes neither of these, nor the type of a vertex. For a fixed vertex $h$ and a fixed $u$, $z=uh$ is one of the twenty-four units, and $z\bar v$ lies on an axis exactly when $v\in\{\pm e_tz\}$. If $z$ is a basis unit, none of these eight elements lies in $S$; if $z$ is a half-integer unit, the real part of $e_tz$ is a signed coordinate $\pm\tfrac12$ of $z$, and exactly four of the eight elements have real part $+\tfrac12$ and lie in $S$. If $h$ is an axis vertex, $uh$ is always half-integer, and the probability is $\tfrac48$. If $h$ is a half-integer vertex, $uh=\pm e_t$ is equivalent to $u=\pm e_t\bar h$, and exactly four of these eight candidates lie in $S$, so exactly four of the eight $u$ make $uh$ a basis unit, and the probability is $\tfrac12\cdot\tfrac48=\tfrac14$. The stationary distribution solves $\pi=\tfrac12\pi+\tfrac14(1-\pi)$.

**A square of nine matrices (manual derivation).** Write the four coordinates $1,i,j,k$ as $e_1,\dots,e_4$ and read them as products of two two-dimensional factors: $e_1=e_0\otimes e_0$, $e_2=e_0\otimes e_1$, $e_3=e_1\otimes e_0$, $e_4=e_1\otimes e_1$. Let $Z=\operatorname{diag}(1,-1)$, let $X$ be, as above, the matrix that swaps two coordinates, and let $W=XZ$ (a real antisymmetric matrix). Nine real symmetric matrices $P_{b,k}$ are arranged in three rows and three columns:

| | Column 1 $\{13\mid24\}$ | Column 2 $\{12\mid34\}$ | Column 3 $\{14\mid23\}$ |
| --- | --- | --- | --- |
| Row 1: axis frame | $I\otimes Z$ | $Z\otimes I$ | $Z\otimes Z$ |
| Row 2: even half-integer frame | $X\otimes I$ | $I\otimes X$ | $X\otimes X$ |
| Row 3: odd half-integer frame | $X\otimes Z$ | $Z\otimes X$ | $-W\otimes W$ |

1. Each $P_{b,k}$ squares to $I$ and is traceless; the nine are pairwise orthogonal in the trace inner product and, together with $I$, span all $4\times4$ real symmetric matrices ($1+9=10$ dimensions). So a state inside a sheet can be written $\tau=\tfrac14\bigl(I+\sum_{b,k}\zeta_{b,k}P_{b,k}\bigr)$ with $\zeta_{b,k}=\operatorname{Tr}(\tau P_{b,k})$; its purity is $(1+\lvert\zeta\rvert^2)/4$, and flat spectrum means $\zeta=0$.
2. The three matrices in a row commute pairwise, their product is $I$, and their common eigenbasis is exactly the vertex frame named in the row label (the twelve vertex lines form three orthonormal frames: the axis frame $\{1,i,j,k\}$, the four half-integer lines with an even number of minus signs, and the four with an odd number; two half-integer lines are orthogonal exactly when they differ in two signs). The three matrices in a column commute pairwise, and their common eigenbasis is a root frame: the twelve root lines $(\pm e_a\pm e_b)/\sqrt2$, the vertices of the dual 24-cell, form three orthonormal frames, one for each way of splitting the four coordinates into two pairs, and the column label names that splitting, as in $\{(e_1\pm e_2)/\sqrt2,\ (e_3\pm e_4)/\sqrt2\}$ for column 2. The product is $I$ in the first two columns and $-I$ in the third. Two matrices in different rows and different columns anticommute.
3. So the six frames are the six lines of the square: a state is diagonal in one of the frames exactly when its coefficients lie on that line only. Each vertex frame shares exactly one matrix with each root frame, and that matrix is $+1$ on one pair of coordinates of the root frame and $-1$ on the other.

Proof. $X^2=Z^2=I$, $W^2=-I$ and $XZ=-ZX$; whether two tensor products commute or anticommute depends on how many of the two factor pairs anticommute (an even number gives commuting, an odd number anticommuting), and checking the entries one by one gives the commutation relations of item 2. The products are, for instance, $(X\otimes Z)(Z\otimes X)(-W\otimes W)=-(XZW)\otimes(ZXW)=-(-I)\otimes I=I$ and $(Z\otimes Z)(X\otimes X)(-W\otimes W)=-(ZXW)\otimes(ZXW)=-I$. The product of two anticommuting matrices is traceless; the product of two matrices on one line is the third matrix on that line, which is traceless too: this is the orthogonality. Each of three commuting matrices has eigenvalues $+1$ twice and $-1$ twice, and their product is $\pm I$; this fixes the three eigenvalues on each vector of the common eigenbasis, and writing them out gives the frames in the labels.

This square is the Mermin–Peres square (a literature result, not formalized in this book): N. D. Mermin, *Simple unified form for the major no-hidden-variables theorems* (1990), [10.1103/PhysRevLett.65.3373](https://doi.org/10.1103/PhysRevLett.65.3373), where it is usually written as nine products of Pauli matrices on two qubits, with $Y\otimes Y=-W\otimes W$, so that all nine are real; the twelve vertex lines and the twelve root lines together are the twenty-four rays in $\mathbb R^4$ of A. Peres, *Two simple proofs of the Kochen-Specker theorem* (1991), [10.1088/0305-4470/24/4/003](https://doi.org/10.1088/0305-4470/24/4/003). Only the identity of the objects is used here, not the results of those two papers.

**How the gates act on the square (manual derivation, by enumeration).** Each gate $G$ sends each of the nine matrices to another one up to sign, $GP_{b,k}G^{\!\top}=\pm P_{\hat b,\hat k}$, rows to rows and columns to columns. The $32$ gates of half-integer type fix all three columns, swap the axis row with one half-integer row and fix the other half-integer row ($16$ for each of the two swaps). The $32$ signed permutation gates fix the axis row, swap the two half-integer rows, and permute the three columns cyclically ($16$ for each direction). So the gates map vertex frames to vertex frames and root frames to root frames; the gates of half-integer type map every root frame to itself, and the signed permutation gates change it to one of the other two root frames, $16$ each.

**The beat in co-moving coordinates (manual derivation).** Suppose all the weight is on one sheet. Let $\Gamma_n=G_n\cdots G_1$ be the product of the gates of the first $n$ beats and $\tilde\tau_n=\Gamma_n^{\!\top}\tau_n\Gamma_n$; it has the same eigenvalues, purity and distance from the flat spectrum as $\tau_n$. Then

$$
\tilde\tau_n=\Theta\bigl(E_{a_n}(\tilde\tau_{n-1})\bigr),
$$

where $E_a$ is the dephasing in the vertex frame of row $a$ (off-diagonal entries in that frame multiplied by $c$), and $a_n$ is the row to which $\Gamma_n^{-1}$ sends the axis frame.

- $a_n$ is a Markov chain on the three rows: it stays in its row with probability $\tfrac12$ and moves to each of the other two with probability $\tfrac14$; the stationary distribution is uniform.
- $E_a$ keeps the three coefficients of row $a$ and multiplies the six coefficients of the other two rows by $c$.
- With $d_a=1$, $d_{b}=c$ ($b\ne a$) and $\mu_{b,k}=d_b\zeta_{b,k}$, one beat is

  $$
  \zeta'_{b,k}=\frac{2\bigl(\mu_{b,k}+\mu_{b,k'}\mu_{b,k''}+\epsilon_k\,\mu_{b',k}\mu_{b'',k}\bigr)}{1+\lvert\mu\rvert^2},\qquad \epsilon=(1,1,-1),
  $$

  where $\{k,k',k''\}$ are the three columns and $\{b,b',b''\}$ the three rows.

Proof. $\tau_n=\Theta\bigl(D_\eta(G_n\tau_{n-1}G_n^{\!\top})\bigr)$ and $\Theta$ commutes with orthogonal conjugation, so $\tilde\tau_n=\Theta\bigl(\Gamma_n^{\!\top}D_\eta(\Gamma_n\tilde\tau_{n-1}\Gamma_n^{\!\top})\Gamma_n\bigr)$, and $\Gamma_n^{\!\top}D_\eta(\Gamma_n Y\Gamma_n^{\!\top})\Gamma_n$ is the dephasing in the frame $\Gamma_n^{-1}\{e_t\}$. Now $\Gamma_n^{-1}=\Gamma_{n-1}^{-1}G_n^{-1}$; among the $64$ gates, $G^{-1}$ sends the axis frame to the axis frame for $32$ and to each half-integer frame for $16$; $\Gamma_{n-1}^{-1}$ then sends the axis frame to $a_{n-1}$ and the two half-integer frames one-to-one to the other two rows; and $G_n$ is independent of the past: this is the chain. Taking the diagonal part in a frame is the orthogonal projection onto the four-dimensional space of matrices diagonal in that frame; this space is spanned by $I$ and row $a$, and the other six matrices are orthogonal to it, so $D_\eta=c\,\mathrm{id}+(1-c)\operatorname{diag}$ keeps row $a$ and multiplies the rest by $c$. Finally $E_a(\tilde\tau)=\tfrac14(I+\sum\mu_{b,k}P_{b,k})$; on squaring, $\sum\mu^2$ gives the coefficient of $I$, anticommuting pairs cancel, and a commuting pair lies on one line, so its product is the third matrix on that line with the sign of that line; moreover $\operatorname{Tr}\bigl(I+\sum\mu P\bigr)^2=4(1+\lvert\mu\rvert^2)$, and normalizing gives the formula.

Seen from a single vertex, its frame is a row $b$, and it is sent to an axis vertex exactly when $a_n=b$; the projection of this chain onto "row $b$ or not" is the two-state chain of vertex types above.

**Eigenvalues on the six frames (manual derivation).** A state whose coefficients lie on a single line still has them on that line after a beat: supported on row $b$ (diagonal in that vertex frame), only the terms within the row appear; supported on column $k$ (diagonal in that root frame), only the terms within the column appear. In terms of eigenvalues, take one vector of the frame as label $0$ and label the other three $l=1,2,3$ by the rule "same sign as vector $0$ only under the $l$-th matrix" ($l$ runs along the line), and define three modes

$$
m_l=\lambda_0+\lambda_l-\lambda_{l'}-\lambda_{l''};
$$

these are the three coefficients on the line, each multiplied by its eigenvalue on vector $0$. One beat is $m'=Q(D\,m)$ with

$$
Q_l(\mu)=\frac{2\bigl(\mu_l+\mu_{l'}\mu_{l''}\bigr)}{1+\lvert\mu\rvert^2},
$$

where $D$ depends on the frame and the current row: in a vertex frame, $D=I$ when its row is the current row and $D=cI$ otherwise; in a root frame, $D$ leaves exactly the mode of the current row unshrunk and multiplies the other two by $c$. The sign $\epsilon=-1$ of column 3 is absorbed by the product $-1$ of the three eigenvalues on vector $0$, so $Q$ is the same formula on all six lines; choosing another vector as label $0$ only flips the signs of two modes, which leaves $Q$ unchanged. An equivalent form is

$$
\lambda_i'\propto\bigl(c\lambda_i+(1-c)\,\bar\lambda_{[i]}\bigr)^2,
$$

where $\bar\lambda_{[i]}$ is the average of $\lambda$ over the block containing $i$: in a vertex frame whose row is current, each eigenvalue is its own block (no averaging), and otherwise the four form one block (shrinking toward $\tfrac14$); in a root frame, the two vectors on which the matrix of the current row takes the same eigenvalue form a block. In the original coordinates these are the blocks by the kind of image frame: an axis frame, a half-integer frame or a root frame. The two forms say the same thing: after dephasing the eigenvalues are $c\lambda_i+(1-c)\bar\lambda_{[i]}$, whose Walsh transform is $D\,m$, and $\Theta$ squares and normalizes the eigenvalues, which in terms of the modes is $Q$.

**The vertex family: a single polarization (manual derivation).** Take $\tau=(1-p)\,I_4/4+p\,qq^{\!\top}$ with $q$ a vertex and $0\le p\le1$; its purity is $(1+3p^2)/4$. With $q$ as label $0$, all three modes equal $p$, and $Q(p,p,p)=\Psi(p)$. So after one beat the state has the same form, with vertex $q'=G_{u,v}q$ and polarization

$$
p'=\Psi(p)\ \ (q'\ \text{an axis vertex}),\qquad p'=\Psi(cp)\ \ (q'\ \text{a half-integer vertex}),\qquad \Psi(y)=\frac{2y(1+y)}{1+3y^2}.
$$

$\Psi$ is the $\Phi_4$ of J.3 at $c=1$, and $\Psi(cp)=\Phi_4(p)$. $\Psi$ is increasing on $[0,1]$ (the numerator of its derivative is $2(1-y)(1+3y)$), $\Psi(y)>y$ for $0<y<1$, and $1-\Psi(y)=(1-y)^2/(1+3y^2)$. The initial state of the two-sheet model in the main text, the unit basis vector of the first sheet, belongs to this family: an axis vertex with $p=1$. Another family that reduces to a one-dimensional map is the "plane family": a single nonzero mode $y$ on a line, for which $Q$ gives $\chi(y)$ or $\chi(cy)$ with $\chi(y)=2y/(1+y^2)$; it is invariant in vertex frames and in root frames alike.

Example ($c=\tfrac12$, checkable by hand): from the axis vertex with $p=1$, if the next vertex is an axis vertex (probability $\tfrac12$) then $p$ stays $1$, and if it is a half-integer vertex then $p=\Psi(\tfrac12)=\tfrac67$; one more beat from $p=\tfrac67$ gives $\Psi(\tfrac67)=\tfrac{156}{157}$ at an axis vertex and $\Psi(\tfrac37)=\tfrac{15}{19}$ at a half-integer vertex.

## The threshold $1-\eta=2^{-3/2}$

Where the threshold comes from: near the flat spectrum one beat is approximately $\zeta'\approx2D_a\zeta$, where $D_a$ multiplies the coefficients outside the current row by $c$: the coefficients of the current row are multiplied by $2$ and those of the other two rows by $2c$. Let $\Pi_b(n)$ be the product of the multipliers of row $b$ over the first $n$ beats; the product of the multipliers of the three rows is exactly $8c^2$ at every beat, so $\Pi_1\Pi_2\Pi_3(n)=(8c^2)^n$ whatever the gate sequence. The stationary distribution of the chain is uniform, and each row is the current row a fraction $\tfrac13$ of the time, so the mean drift of $\ln\Pi_b(n)$ is

$$
\Lambda=\tfrac13\ln2+\tfrac23\ln(2c)=\ln2+\tfrac23\ln c,
$$

and $\Lambda<0$ exactly when $8c^2<1$. Several arguments below use the strong law of large numbers for finite Markov chains (a literature result): $\tfrac1n\ln\Pi_b(n)\to\Lambda$ almost surely, for $0<c\le1$.

**Result 3 (manual derivation): which perturbations a flat sheet withstands.** Linearize the beat with labels kept at a sheet with flat spectrum $I_4/4$, with $0<c\le1$. On the nine directions inside a sheet (traceless symmetric matrices), all nine Lyapunov exponents of the random product equal $\Lambda=\ln2+\tfrac23\ln c$. The cross-sheet coherence is multiplied by exactly $c$ at every beat (to first order); the weight on the other sheet is of second order. So the end point with labels discarded (the two-cycle) has all exponents of its linearization with labels kept negative exactly when $c<2^{-3/2}$; at $c=2^{-3/2}$ the nine inside the sheet are exactly zero.

Proof. By the formula for one beat, $\zeta'=2D_a\zeta+O(\lvert\zeta\rvert^2)$; in co-moving coordinates the linearization is diagonal, and after $n$ beats the coefficient $(b,k)$ is multiplied by $\Pi_b(n)$. The co-moving coordinates come from an orthogonal conjugation, which preserves norms, so the exponent in every coefficient direction is $\lim\tfrac1n\ln\Pi_b(n)=\Lambda$. Across the sheets: if the cross-sheet block $B$ of $\rho$ is small of first order, the swap and the gate turn it into a block $B'$ of the same norm, and $D_\eta$ multiplies it by $c$; to first order the cross-sheet block of the square of the mid-beat state is $\tfrac14cB'$ and its trace is $\tfrac14$, so one beat turns it into $cB'$. The block on the other sheet vanishes to first order.

**Result 4 (manual derivation): both sides of the threshold, for every single-sheet state.** Suppose all the weight is on one sheet. Under the beat with labels kept:

1. For $c<2^{-3/2}$ ($\eta>1-\tfrac{\sqrt2}4\approx0.6464$), every state almost surely ends on a sheet with flat spectrum: almost every gate sequence reaches the same end point as with the labels discarded.
2. For $2^{-3/2}<c\le1$, every state without flat spectrum almost surely does not tend to the flat spectrum.

For $c=0$, only the coefficients of the current row survive the first beat, and the spectrum is flat at the first change of row ($E_{a'}$ wipes out the other two rows entirely). At $c=2^{-3/2}$ only one class of states in root frames is decided (Result 6).

Proof. Item 1, with $0<c<2^{-3/2}$, in three steps.

(i) Locally: started near the flat spectrum, the state settles with probability at least $\tfrac12$. Let $v_{b,k}=\lvert\zeta_{b,k}\rvert$, $h_{b,k}(n)=v_{b,k}(n)/\Pi_b(n)$ and $H_n=\max_{b,k}h_{b,k}(n)$. The denominator in the formula for one beat is at least $1$, so

$$
v'_{b,k}\le2\bigl(d_bv_{b,k}+d_b^2v_{b,k'}v_{b,k''}+d_{b'}d_{b''}v_{b',k}v_{b'',k}\bigr).
$$

Dividing by $\Pi_b(n+1)=2d_b\Pi_b(n)$ and using $d_b\le1$, $d_{b'}d_{b''}\le d_b$ and $\Pi_{b'}\Pi_{b''}=(8c^2)^n/\Pi_b$ gives

$$
h_{b,k}(n+1)\le h_{b,k}(n)+H_n^2\,\beta_n,\qquad \beta_n=\max_b\Bigl(\Pi_b(n)+\frac{(8c^2)^n}{\Pi_b(n)^2}\Bigr).
$$

By the strong law, $\tfrac1n\ln\beta_n\to\Lambda<0$, so $\bar\beta=\sum_n\beta_n<\infty$ almost surely. If $4H_0\bar\beta\le1$, induction gives $H_n\le2H_0$ for all $n$: $H_{n+1}\le H_0+\sum_{j\le n}H_j^2\beta_j\le H_0+4H_0^2\bar\beta$. Hence $v_{b,k}(n)\le2H_0\Pi_b(n)\to0$. The three rows play symmetric roles in the chain, so the distribution of $\bar\beta$ does not depend on the starting row; choosing $\beta_*$ with $\Pr(\bar\beta\le\beta_*)\ge\tfrac12$, every state with $\max\lvert\zeta\rvert\le1/(4\beta_*)$ settles with probability at least $\tfrac12$.

(ii) Globally: from any state, some finite sequence of rows takes it into this small ball. First let one row $a$ be current for $N$ consecutive beats: in the vertex frame of row $a$ this is the J.3 beat $T_\eta$ on four slots (padding with zeros embeds it in eight slots), and by [the convergence section of J.3](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) every orbit converges to a single closed frame. For $c<2\sqrt3-3$ (that is, $\eta>\eta_c(4)$) there is no closed frame with coherence on four slots: in "What closed frames look like" in J.3, a block of size $m$ in which $\lambda_+$ has multiplicity $k$ is fixed by the quadratic $k\mu^2-m\mu+(m-k)\eta^2/c^2=0$, which has real roots exactly when

$$
c^2\ge4\eta^2\,\frac km\Bigl(1-\frac km\Bigr);
$$

for $m\le4$ and $1\le k<m$ the right side is at least $\tfrac34\eta^2$ (attained at $m=4$, $k=1$), so it requires $c\ge\tfrac{\sqrt3}2(1-c)$, that is $c\ge2\sqrt3-3$. So the limit has only flat blocks: it is diagonal in that frame with equal weights on some of the slots. Then let another row $a'$ be current for $K$ consecutive beats: a state diagonal in frame $a$ has coefficients in row $a$ only, and each beat is $Q(c\,m)$, that is, the eigenvalues follow $\lambda_i'\propto\bigl(c\lambda_i+\tfrac{1-c}4\bigr)^2$. Let $f(t)=\bigl(ct+\tfrac{1-c}4\bigr)^2$ and $p=(4\lambda_{\max}-1)/3$. Since $f$ is increasing, the image of the largest eigenvalue is still the largest; since $f$ is convex, Jensen's inequality gives $\sum_{j\ne\max}f(\lambda_j)\ge3f\bigl(\tfrac{1-\lambda_{\max}}3\bigr)$, so $p'\le\Psi(cp)=\Phi_4(p)$, with equality exactly on the vertex family. As $\Phi_4$ is increasing, $p\le\Phi_4^K(1)$ after $K$ beats, and for $\eta>\eta_c(4)$ we have $\Phi_4(y)<y$ on $(0,1]$, so $\Phi_4^K(1)\to0$ (the section of J.3 on the critical strength). The map of $K$ beats is continuous, so a neighbourhood of that limit is sent into the small ball; then choose $N$ so that after $N$ beats the state lies in this neighbourhood, and the same holds on a neighbourhood of the initial state. The state space is compact, so finitely many such sequences suffice; at any time, given the history so far, the conditional probability of following the applicable one next is at least $4^{-(N+K)}$, and these have a common positive lower bound $\gamma$.

(iii) At any time, given the history so far, the conditional probability of settling is at least $\gamma/2$; by Lévy's zero-one law (a literature result), the state settles with probability one.

Item 2, with $2^{-3/2}<c\le1$. For $c>0$ a state without flat spectrum still lacks it after one beat ($E_a(\tau)=I/4$ implies $\tau=I/4$, and $\Theta(R)=I/4$ implies $R\propto I$). One beat is $\zeta'=2D_a\zeta+O(\lvert\zeta\rvert^2)$, and $N$ beats are $A^{(N)}\zeta+O(\lvert\zeta\rvert^2)$, where $A^{(N)}$ multiplies row $b$ by $\Pi_b(N)$ and the constant in the remainder is uniform over the finitely many row sequences of length $N$. Let $\varphi_b=\lvert\zeta_b\rvert^2/\lvert\zeta\rvert^2$ be the share of row $b$; since the logarithm is concave,

$$
\ln\frac{\lvert A^{(N)}\zeta\rvert}{\lvert\zeta\rvert}=\tfrac12\ln\sum_b\varphi_b\,\Pi_b(N)^2\ \ge\ \sum_b\varphi_b\ln\Pi_b(N).
$$

The transition matrix of the chain is $\tfrac14(I+J_3)$, with second eigenvalue $\tfrac14$; from any row, the probability that row $b$ is current at beat $j$ is $\tfrac13+\tfrac23\cdot4^{-j}$ (if $b$ is the starting row) or $\tfrac13-\tfrac13\cdot4^{-j}$ (otherwise), at least $\tfrac13(1-4^{-j})$, so the expected number of beats among $N$ at which row $b$ is current is at least $\tfrac N3-\tfrac19$, and

$$
\mathbb E\ln\Pi_b(N)\ \ge\ N\Lambda-\tfrac19\ln\tfrac1c ,
$$

whatever the starting row. Choose $N$ with $\delta_0=N\Lambda-\tfrac19\ln\tfrac1c>0$. Also $\lvert A^{(N)}\zeta\rvert\ge(2c)^N\lvert\zeta\rvert$, and the remainder is $O(\lvert\zeta\rvert)$ relative to it, so there is $r_0>0$ such that, whenever $\lvert\zeta(n)\rvert\le r_0$, the conditional expectation of $\ln\lvert\zeta(n+N)\rvert-\ln\lvert\zeta(n)\rvert$ given the history is at least $\tfrac12\delta_0$, and this increment is bounded in absolute value by a constant. Fix $n_0$ and look every $N$ beats: let $Y_j=\ln\lvert\zeta(n_0+jN)\rvert$ until the first time $\lvert\zeta\rvert>r_0$, and $Y_{j+1}=Y_j+\tfrac12\delta_0$ from then on. The increments of $Y_j$ are bounded with conditional expectation at least $\tfrac12\delta_0$; minus their conditional expectations they form martingale differences with bounded increments, and by the strong law for these (a literature result) the lower limit of $Y_j/j$ is at least $\tfrac12\delta_0$, so $Y_j\to+\infty$ almost surely. On the event "$\lvert\zeta\rvert\le r_0$ from $n_0$ on" we have $Y_j\le\ln r_0$, so this event has probability zero. An orbit tending to the flat spectrum stays in $\lvert\zeta\rvert\le r_0$ from some $n_0$ on, and the countable union over $n_0$ has probability zero.

**Result 5 (manual derivation): where the polarization of the vertex family goes.** Let $\tau_0$ belong to the vertex family, with $0<p_0\le1$ and $0<c<1$. Write

$$
x_\pm=\frac{c\pm\sqrt{c^2+6c-3}}{3c}\qquad(c\ge2\sqrt3-3);
$$

these are the positive fixed points of $\Phi_4$, and $x_+$ is the polarization of the equal-amplitude closed frame on four slots in J.3. Almost surely:

1. $c<2^{-3/2}$: $p_n\to0$.
2. $2^{-3/2}<c<2\sqrt3-3$: $\liminf p_n=0$ and $\limsup p_n=1$; the polarization comes arbitrarily close to zero infinitely often, and arbitrarily close to one infinitely often.
3. $2\sqrt3-3\le c<1$: $p_n\ge x_+$ from some beat on, with $\liminf p_n=x_+$ and $\limsup p_n=1$. If $p_0\ge x_+$ (for instance the initial state $p_0=1$ of the main text), then $p_n\ge x_+$ at every beat, along every gate sequence.
4. $c=2^{-3/2}$: $\liminf p_n=0$; whether $\limsup p_n$ is positive is not decided.

For $c=1$, $\Psi(y)>y$, and $p_n$ increases monotonically to $1$ (or stays at $1$). Example: for $c=\tfrac12$, $x_+=\tfrac23$, so from $p=1$ the polarization never drops below $\tfrac23$; then an axis beat gives $p\ge\Psi(\tfrac23)=\tfrac{20}{21}$ and a half-integer beat gives $p\le\Psi(\tfrac12)=\tfrac67$, so no value in $(\tfrac67,\tfrac{20}{21})$ occurs from the first beat on.

Proof. Item 1 is a special case of item 1 of Result 4. $\Phi_4(y)<y$ exactly when $3c^2y^2-2c^2y+(1-2c)>0$, whose roots are $x_\pm$; for $c<2\sqrt3-3$ the discriminant is negative and $\Phi_4(y)<y$ on all of $(0,1]$; for $c=2\sqrt3-3$, $x_\pm=\tfrac13$ and the quadratic is $3c^2(y-\tfrac13)^2$. Since $\Phi_4(1)<1=\Psi(1)$ and both maps are increasing, $N$ consecutive half-integer beats give $p\le\Phi_4^N(1)$, which decreases monotonically to the largest fixed point of $\Phi_4$ in $[0,1]$ ($0$ for $c<2\sqrt3-3$, $x_+$ otherwise); $N$ consecutive axis beats give $p\ge\Psi^N(\varepsilon)$, which tends to $1$ when $p\ge\varepsilon>0$. Given the history so far, the conditional probabilities that the next $N$ beats are all axis or all half-integer are at least $\tfrac14(\tfrac12)^{N-1}$ and $\tfrac12(\tfrac34)^{N-1}$; by Lévy's zero-one law both happen infinitely often for every $N$; and when $p_n>\varepsilon$ infinitely often, "$p_n>\varepsilon$ followed by $N$ consecutive axis beats" also happens infinitely often (apply the zero-one law to the event "this happens at some $n\ge n_0$": at every beat with $p_n>\varepsilon$ its conditional probability is at least the bound above). This bounds the lower limits in each item from above by the stated values. For $c>2^{-3/2}$, $p_n$ does not tend to zero (item 2 of Result 4), so $p_n>\varepsilon$ infinitely often for some rational $\varepsilon>0$; following such times with $N$ axis beats gives $\limsup p_n=1$. At $c=2^{-3/2}$ the largest fixed point of $\Phi_4$ is also $0$, which gives $\liminf p_n=0$. The lower bound: for $p\ge x_+$, $\Phi_4(p)\ge\Phi_4(x_+)=x_+$ and $\Psi(p)\ge p$, so $[x_+,1]$ is invariant; and $\Psi^N(\varepsilon)\ge x_+$ for $N$ large enough, so following some time with $p_n>\varepsilon$ by $N$ axis beats enters this interval.

**Result 6 (manual derivation): the positive region of a root frame.** For a state diagonal in a root frame, with modes $m_1,m_2,m_3$ as above, one beat is $m'=Q(D\,m)$, where $D$ leaves exactly the mode of the current row unshrunk. Say that a state lies in the "positive region" when its largest and smallest eigenvalues add up to more than the middle two; equivalently, all three modes are positive when the vector of the largest eigenvalue is taken as label $0$.

- The positive region is invariant under a beat: $\mu>0$ implies $Q(\mu)>0$. A state with exactly two nonzero modes has all three modes nonzero with positive product after one beat, and so enters the positive region; a state with a single nonzero mode belongs to the plane family.
- In the positive region, at every beat and for every current row,

  $$
  \sum_l\ln m_l'\ \ge\ \sum_l\ln m_l+3\Lambda+\ln(1+\mu_{\max})-3\ln\bigl(1+\lvert\mu\rvert^2\bigr),\qquad \mu=D\,m.
  $$

**Statement.** Let $2^{-3/2}\le c\le1$. A state diagonal in a root frame and lying in the positive region does not tend to the flat spectrum along any gate sequence. For $c>2^{-3/2}$, moreover, $\lvert m\rvert^2\ge\Lambda/2$ at infinitely many beats, that is, the purity is at least $\tfrac14(1+\tfrac12\Lambda)$ infinitely often.

Proof. $m_l'=2\mu_l\bigl(1+\mu_{l'}\mu_{l''}/\mu_l\bigr)/(1+\lvert\mu\rvert^2)$. Here $\sum_l\ln\mu_l=\sum_l\ln m_l+2\ln c$ whatever the current row, and $3\ln2+2\ln c=3\Lambda$; each $\ln(1+\mu_{l'}\mu_{l''}/\mu_l)\ge0$, and for the smallest mode $\mu_{l'}\mu_{l''}/\mu_l\ge\mu_{\max}$. This is the inequality. If $m(n)\to0$, then $\mu_{\max}\le\tfrac1{36}$ from some beat on, and then $\ln(1+\mu_{\max})-3\ln(1+\lvert\mu\rvert^2)\ge\tfrac12\mu_{\max}-9\mu_{\max}^2>0$, while $3\Lambda\ge0$; so $\sum_l\ln m_l$ is nondecreasing from some beat on and bounded below, but it tends to $-\infty$ as $m\to0$, a contradiction. If $\lvert m\rvert^2<\Lambda/2$ from some beat on, then $\lvert\mu\rvert^2<\Lambda/2$ and $\sum_l\ln m_l$ increases by at least $\tfrac32\Lambda$ at every beat, contradicting $m_l\le\lvert\zeta\rvert\le1$.

This differs from the vertex frames: there the three modes are all multiplied by $2$ or all by $2c$, and the linear part of the sum of their logarithms is random; in a root frame exactly one mode is multiplied by $2$ and two by $2c$ at every beat, so the linear part of the sum of the logarithms increases by exactly $3\Lambda$ per beat, deterministically. That is why, at the threshold, the positive region of a root frame is decided while the vertex family is not. Below the threshold these states almost surely settle (Result 4), and the inequality above shows why slowly: in the positive region the sum of the logarithms increases as long as $12\lvert\Lambda\rvert<\mu_{\max}\le\tfrac1{36}$; to settle, the three modes must become small together, below the scale of $\lvert\Lambda\rvert$, and stay there. Among the second-order terms, the product of two modes re-excites the third. This is an explanation, not a theorem; the settling times in the next section are numerical evidence for it.

**Result 7 (manual derivation): how the two sheets compete without cross-sheet coherence.** Let $\rho=w_1\,E_{11}\otimes\tau_1+w_2\,E_{22}\otimes\tau_2$ with $w_1+w_2=1$, both sheets carrying weight and no cross-sheet block. Under the beat with labels kept:

1. The cross-sheet block stays zero; the states $\tau_1,\tau_2$ of the two shares inside their sheets each follow the single-sheet beat (along the same gate sequence), independently of each other.
2. Following the sheet swaps, let $L_n$ be the logarithm of the ratio of the weight of the share that started on the first sheet to the weight of the other share. Then

   $$
   L_{n+1}=2L_n+\kappa_n,\qquad \kappa_n=\ln\frac{\operatorname{Tr}\sigma_1^2}{\operatorname{Tr}\sigma_2^2},\qquad \sigma_s=D_\eta\bigl(G\tau_sG^{\!\top}\bigr),
   $$

   where $\tau_s$ are the normalized states of the two shares before the beat. Since $\tfrac14\le\operatorname{Tr}\sigma_s^2\le1$, $\lvert\kappa_n\rvert\le\ln4$.
3. Along every gate sequence, $L_n/2^n$ converges to $L_\infty=L_0+\sum_{j\ge0}\kappa_j/2^{j+1}$. If $L_\infty\ne0$, the share whose sign agrees with $L_\infty$ takes all the weight, and the weight of the other decays like $e^{-\lvert L_\infty\rvert2^n}$.
4. A lead by a factor of four always wins: if the ratio of the weights exceeds $4$, the heavier share wins along every gate sequence. The $4$ cannot be lowered: if the lighter share is the pure state of an axis vertex, the heavier one has flat spectrum inside its sheet, and the ratio is exactly $4$, then with signed permutation gates only the ratio stays $4$ forever (following the gates and the swaps, this is the closed frame of J.3 with equal weights on five slots); with a ratio below $4$, the lighter share wins along the same gate sequence.
5. Together with Result 4: for $c<2^{-3/2}$, almost surely either $L_\infty\ne0$ and the state ends on a sheet with flat spectrum, with the weight in the winning share, or $L_\infty=0$. The case $L_\infty=0$ does occur: for two shares of equal weight, each in the vertex family with the same polarization and with the two vertices in the same vertex frame, the same gate sends both vertices into the same frame, the images have the same type, the polarizations stay in step, and $\kappa_n\equiv0$, $L_n\equiv0$; the two weights then stay equal forever, and for $c<2^{-3/2}$ the state almost surely returns to the horizon $I_8/8$ rather than ending on one sheet. If the two vertices lie in different vertex frames, the types of their images sometimes differ, the ratio of the weights changes accordingly, and this exception does not hold.

Proof. $\rho$ is block diagonal; $O=X\otimes G$ swaps the two blocks and conjugates each of them, $D_\eta$ creates no cross-sheet block, and neither does squaring. After squaring the traces of the two blocks are proportional to $w_s^2\operatorname{Tr}\sigma_s^2$, and the logarithm of their ratio gives the recursion; $\operatorname{Tr}\sigma_s=1$ gives $\operatorname{Tr}\sigma_s^2\ge\tfrac14$. $L_n/2^n=L_0+\sum_{j<n}\kappa_j/2^{j+1}$, and the series converges absolutely; if $L_\infty\ne0$, then $L_n=2^n\bigl(L_\infty-\sum_{j\ge n}\kappa_j/2^{j+1}\bigr)$, with a tail at most $2^{-n}\ln4$. Item 4: $\lvert L_0\rvert>\ln4\ge\bigl\lvert\sum_j\kappa_j/2^{j+1}\bigr\rvert$. In the example of equality, the pure share stays the pure state of an axis vertex under signed permutation gates and is untouched by the dephasing, so $\operatorname{Tr}\sigma^2=1$, while the flat share has $\tfrac14$; with the lighter share as the first, $\kappa_j\equiv\ln4$, so $L_{n+1}+\ln4=2(L_n+\ln4)$: with a ratio of exactly $4$, $L_n\equiv-\ln4$, and with a ratio below $4$, $L_n\to+\infty$.

**Several strengths side by side.** $\eta=\tfrac12$: cross-sheet coherence between the two sheets (labels discarded); $\eta_c(4)\approx0.536$: the equal-amplitude block on the four slots of a sheet without gates; $\eta_c(8)\approx0.602$: eight slots without sheets; $1-2^{-3/2}\approx0.646$: the threshold inside a sheet with labels kept. With labels kept, the polarization of the vertex family has three ranges: for $\eta\le\eta_c(4)$ it has a positive lower bound, exactly the polarization of the four-slot closed frame without gates; for $\eta_c(4)<\eta<1-2^{-3/2}$ the lower bound is gone, but the polarization does not die out and swings between zero and one; for $\eta>1-2^{-3/2}$ every single-sheet state ends on a sheet with flat spectrum. The threshold is the largest: the current row keeps changing, the coefficients of each row are multiplied by $2$ only while it is current and by $2c$ otherwise, and on average only one beat in three escapes the dephasing.

## General initial states (`NUM`)

What follows are floating-point checks. "Settled" means $\max_i\lvert\lambda_i-\tfrac14\rvert<10^{-10}$; the iteration is done in terms of $\delta=\lambda-\tfrac14$ or of the nine coefficients, so that rounding errors do not get stuck near $10^{-16}$ and rounding errors in the direction of the current row are not doubled at every beat.

- How long general states diagonal in a root frame take to settle (eigenvalues drawn from a Dirichlet distribution, all four distinct), iterating only the eigenvalues and the pairing of their labels: the closer to the threshold, the slower. At $c=0.30$ the $8$ samples settled between $270$ and $490$ beats; at $c=0.32$ the $16$ samples settled between $964$ and $22348$ beats; at $c=0.33$, $4$ of $5$ samples settled between $6.0\times10^4$ and $1.6\times10^6$ beats and $1$ did not settle within three million beats; at $c=0.345$ none of $5$ samples settled within three million beats. They settle almost surely (Result 4); for why it is slow, see the explanation after Result 6.
- Random $4\times4$ initial states inside a sheet (weight on one sheet): at $c=0.4$ and $0.5$, $12$ samples each, after four thousand beats the nearest frame to every sample is a root frame, that is, the coefficients concentrate on one column of the square; the ratio of the off-diagonal part in that frame to the deviation from flat spectrum is at the level of rounding error at most beats, and is intermittently amplified to about $10^{-3}$ before falling back (for $4$ further samples at $c=0.4$ iterated for twenty thousand beats, this ratio is below $10^{-6}$ at $93\%$ to $98\%$ of the beats). At $c=0.8$ and $0.9$, $12$ samples each, no sample stays close to any of the six frames throughout the last thousand beats. For $c<2^{-3/2}$ these states eventually settle (Result 4), so this observation is meaningful only for $c\ge2^{-3/2}$.
- Random eight-dimensional initial states (weight on both sheets, with cross-sheet coherence): at $c=0.3,\ 0.5,\ 0.625,\ 0.8,\ 0.95$, $8$ samples each, after three thousand beats the weight of the lighter sheet is below $10^{-64}$ in every case, so the weight has gone to a single sheet.
- The exponent of Result 3: for the nine-dimensional random product (with the trace projected out at every beat, since otherwise the trace component in the rounding errors grows like $2^n$), the estimate over two hundred thousand beats at $c=0.2,\ 0.5,\ 0.8$ is $-0.3766,\ 0.2311,\ 0.5447$, against $\ln2+\tfrac23\ln c=-0.3798,\ 0.2310,\ 0.5444$.

## What is not yet proved

- Whether single-sheet states outside the positive region of a root frame tend to the flat spectrum at $c=2^{-3/2}$; among them, whether $\limsup p_n$ is positive for the vertex family ($\liminf p_n=0$ is proved).
- The long-run distribution for $c>2^{-3/2}$: the stationary distribution of the polarization of the vertex family has no closed form; that random single-sheet states come close to a root frame for $c\le0.5$ rests only on the floating-point checks of the previous section.
- The end point, with labels kept, of states with cross-sheet coherence and weight on both sheets rests only on floating-point checks; without cross-sheet coherence, whether $L_\infty=0$ has probability zero for general initial states is not proved.
- Readings other than the two above, for instance discarding only part of the gate label, are not discussed.

[Derivation and review record](https://github.com/the-omega-institute/trureturing-books/issues/7381)
