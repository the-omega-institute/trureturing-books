# J.4 Mixed frames: after realignment, one beat on sixty-four slots {#sec-klein64-mixed-frames}

The frames of [J.3](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) are all pure amplitude tables: pure states on two registers whose marginal on the row-label side is the state of the current beat. If the frame source supplies a mixed state on the two registers instead, what does the same device produce? Does it still settle in a diagonal slot? And what role does the correlation between row and mirror play?

The answer fits in one paragraph. After a reshuffling of the frame's indices, a mixed frame on eight slots is a state on sixty-four row-label pairs, and one beat is the same beat there, with a product dephasing. Without dephasing, one beat squares the frame's operator-Schmidt coefficients one by one, and the frame ends as two identical, uncorrelated copies of a state on row and mirror, a state that is mixed in general. With dephasing, the conclusions of [the section of J.3 on general dephasing](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) carry over wholesale: every orbit converges, and under any dephasing matrix almost every mixed frame settles in an uncorrelated product $\rho\otimes\rho$, with $\rho$ supported in one class of slots that the dephasing cannot tell apart, and possibly mixed; under uniform dephasing these are the frames of the eight diagonal slots. A symmetric example shows this most clearly: the three-parameter family spanned by the Bell frame, white noise and the classical perfectly correlated table can be solved exactly; with dephasing on, as soon as any noise is mixed in, the ratio of the Bell frame's weight to the weight of the classical correlation at least halves at every beat after the first, the frame ends as a classical probability table, and which table it is depends only on the initial weight of the white noise.

The notation follows J.3: $c=1-\eta$, $f=cJ+\eta I$ ($f_{ii}=1$, $f_{ij}=c$), $D_\eta$, $T_\eta$, $\widetilde T_\eta$. A frame $\Omega$ is a $64\times64$ real symmetric positive semidefinite matrix of trace one on the row-label and mirror registers, with entries $\Omega_{(i,j),(k,l)}$, where $i,k$ are row labels and $j,l$ are mirror labels. A pure table $t$ corresponds to $\Omega=tt^{\!\top}$, with $t$ read as a $64$-dimensional vector. Write $u=\tfrac1{\sqrt8}\sum_ie_i\otimes e_i$ and $v=\sum_ie_{(i,i)}$. The Bell frame $uu^{\!\top}$ is the table of the horizon $I_8/8$.

**The device (`MODEL`, as in J.3).** Take two independent copies of the frame, project the two mirror registers onto $u$, and apply the label filter to the two row-label registers; the two row-label registers form the new frame. The dephasing matrix $C$ follows the setting of the section of J.3 on general dephasing: real symmetric, positive semidefinite, unit diagonal, nonnegative entries. The label filter is the operator that is diagonal in the label basis and multiplies the amplitude of the labels $(i,i')$ by $C_{ii'}$; since $0\le C_{ii'}\le1$, it is a filter that can be carried out. The uniform case is $C=f$.

## Realignment: a mixed frame is a state on sixty-four slots

One beat contracts the mirror registers of two frames. In the original arrangement of $\Omega$ this is not a matrix product; in another arrangement it is: let the pair of row labels index the rows and the pair of mirror labels index the columns. This reshuffling of indices is known in the literature as realignment.

**Result (manual derivation).** Write $K_{(i,k),(j,l)}=\Omega_{(i,j),(k,l)}$. One beat is

$$
K'\propto(C\otimes C)\circ\bigl(KK^{\!\top}\bigr),\qquad(C\otimes C)_{(i,k),(i',k')}=C_{ii'}C_{kk'} .
$$

This is the recursion $\sigma\mapsto C\circ\sigma^2$ of the mid-beat states in the section of J.3 on general dephasing, with the slots replaced by the $64$ row-label pairs and the dephasing matrix replaced by $C\otimes C$. $C\otimes C$ still satisfies the setting of that section; $(C\otimes C)_{(i,k),(i',k')}=1$ if and only if $C_{ii'}=C_{kk'}=1$, so its classes are the products $A\times A'$ of two classes of $C$.

Proof. After the contraction the entry at $(i,i'),(k,k')$ is $\tfrac18\sum_{j,l}\Omega_{(i,j),(k,l)}\Omega_{(i',j),(k',l)}=\tfrac18(KK^{\!\top})_{(i,k),(i',k')}$, and the filter multiplies it by $C_{ii'}C_{kk'}$; reshuffling the new frame in the same way gives the formula. The Kronecker product preserves real symmetry and positive semidefiniteness, the diagonal stays one, and the entries stay nonnegative.

Several facts can be read off directly after the realignment; the later sections all use them.

- Valid frames. Let $P$ be the permutation matrix that exchanges the row-label pair $(i,k)$ with $(k,i)$. $\Omega$ is symmetric if and only if $PKP=K$. $K_0$ itself need not be symmetric; after the first beat $K$ is symmetric positive semidefinite (Schur product theorem) and commutes with $P$.
- Normalization. $\operatorname{Tr}\Omega=v^{\!\top}Kv$ and $\operatorname{Tr}K=8\,u^{\!\top}\Omega u\le8\operatorname{Tr}\Omega$. Hence $v^{\!\top}Kv\ge\tfrac18\operatorname{Tr}K$ along frame orbits, and so in the limit.
- Weights. Let $A_{ik}$ be the $8\times8$ block of $\Omega$ whose row labels are $(i,k)$, and $\lVert A_{ik}\rVert^2$ the sum of the squares of its entries. The diagonal entry of $K_0K_0^{\!\top}$ at $(i,k)$ is $\lVert A_{ik}\rVert^2$, and its trace is $\operatorname{Tr}\Omega^2$.
- Diagonal entries. The diagonal entry of $K$ at the row-label pair $(i,k)$ is $\Omega_{(i,i),(k,k)}$: for $i=k$ it is the probability $q_{ii}$ that the row label and the mirror label both equal $i$, and for $i\ne k$ it is the coherence between $\lvert ii\rangle$ and $\lvert kk\rangle$. Positive semidefiniteness of $\Omega$ gives $\Omega_{(i,i),(k,k)}^2\le q_{ii}\,q_{kk}$: the diagonal entry on an off-diagonal row-label pair is at most the geometric mean of the diagonal entries on two diagonal row-label pairs, so it never leads on its own. This holds for the valid frame at every beat.
- Pure tables. $\Omega=tt^{\!\top}$ gives $K=t\otimes t$ (here $t$ is read as an $8\times8$ matrix, not necessarily symmetric), and one beat later this is $(C\circ tt^{\!\top})\otimes(C\circ tt^{\!\top})$: back to the iteration of J.3.
- Operator-Schmidt decomposition. The singular value decomposition $K_0=\sum_ks_k\,a_kb_k^{\!\top}$ is the same as $\Omega=\sum_ks_k\,A_k\otimes B_k$, where $A_k$ and $B_k$ are the $8\times8$ matrices obtained by arranging $a_k$ and $b_k$, and $(A\otimes B)_{(i,j),(k,l)}=A_{ik}B_{jl}$; the $A_k$ among themselves, and the $B_k$ among themselves, are orthonormal for the inner product given by the sum of entrywise products. The $s_k$ are called the operator-Schmidt coefficients of the frame. A pure table $t=\sum_a\tau_a\,x_ay_a^{\!\top}$ (Schmidt coefficients $\tau_a$) gives $tt^{\!\top}=\sum_{a,b}\tau_a\tau_b\,(x_ax_b^{\!\top})\otimes(y_ay_b^{\!\top})$, so its operator-Schmidt coefficients are the $64$ products $\tau_a\tau_b$.

## Without dephasing: the operator-Schmidt coefficients square at every beat

With dephasing switched off (all entries of $C$ equal to one), the beat of J.3 is $\rho\mapsto\rho^2/\operatorname{Tr}\rho^2$: the eigenvalues square at every beat, and a pure table becomes purer at every beat. Mixed frames have an equally simple solution here, except that what squares are the operator-Schmidt coefficients, and the frame ends as two identical, uncorrelated copies of a state that need not be pure.

**Result (manual derivation).** When all entries of $C$ equal one, after $n\ge1$ beats

$$
\Omega_n\propto\sum_ks_k^{2^n}A_k\otimes A_k .
$$

When the largest coefficient $s_1$ is unique, the frame converges to $\rho\otimes\rho$, where $\rho=A_1/\operatorname{Tr}A_1$ is a density matrix, mixed in general. For a pure table the largest coefficient is $\tau_1^2$, $A_1=x_1x_1^{\!\top}$ is the projection onto the top eigenvector of $tt^{\!\top}$, and $\rho$ is pure: this is the beat-by-beat purification of J.3.

Proof. $K_1\propto K_0K_0^{\!\top}=\sum_ks_k^2\,a_ka_k^{\!\top}$, and from then on each beat squares it: the eigenvectors stay put and the eigenvalues square at every beat; reshuffling $a_ka_k^{\!\top}$ back gives $A_k\otimes A_k$. When $s_1$ is unique, $K_n$ normalized by its trace converges to $a_1a_1^{\!\top}$. By the normalization in the first section, $(\operatorname{Tr}A_1)^2=v^{\!\top}a_1a_1^{\!\top}v\ge\tfrac18$, so the frame converges too, to $A_1\otimes A_1/(\operatorname{Tr}A_1)^2$. As a limit of valid frames it is symmetric positive semidefinite. If $W\otimes W$ is symmetric then $W^{\!\top}=\pm W$; an antisymmetric matrix has trace zero, while $\operatorname{Tr}A_1\ne0$, so $A_1$ is symmetric. The eigenvalues of $A_1\otimes A_1$ are the pairwise products of the eigenvalues of $A_1$, and they are all nonnegative if and only if the eigenvalues of $A_1$ share one sign. Hence $\rho$ is positive semidefinite with trace one.

So the beat-by-beat purification of J.3 rests on the perfect correlation between row and mirror in a pure table. A general frame ends as two identical copies of a state, uncorrelated between row and mirror; whether that state is pure is decided by the operator belonging to the largest operator-Schmidt coefficient.

**Example (manual derivation): isotropic frames.** Take $\Omega=\lambda\,uu^{\!\top}+(1-\lambda)I_{64}/64$ with $-\tfrac1{63}\le\lambda\le1$. The realignment of $uu^{\!\top}$ is $I_{64}/8$ and that of $I_{64}/64$ is $vv^{\!\top}/64$, so $K=\tfrac18\bigl(\lambda I_{64}+(1-\lambda)\hat v\hat v^{\!\top}\bigr)$ with $\hat v=v/\sqrt8$. The operator-Schmidt coefficients are $\tfrac18$ (once, with operator $I_8/\sqrt8$) and the absolute value of $\tfrac\lambda8$ ($63$ times). A beat without dephasing replaces $\lambda$ by $\lambda^2$. For $\lambda<1$, however close to one, the frame converges to the completely mixed $(I_8/8)\otimes(I_8/8)$, and for $\lambda\ne0$ the purity of the frame, $\lambda^2+(1-\lambda^2)/64$, drops at every beat: the Bell frame is unstable in this direction. At $\lambda=1$ all coefficients are equal and the Bell frame stays put.

## Uniform dephasing: almost every mixed frame settles in the frame of a diagonal slot

When the dephasing treats all off-diagonal entries alike, where do mixed frames end up? Just as pure tables do: every orbit converges, and almost every mixed frame settles in the frame of one of the eight diagonal slots. Frames with no coherence at all have closed frames and critical strengths of the same shape, only with the strength changed from $\eta$ to $1-c^2$. Pure tables return to the iteration of $T_\eta$ in J.3 (first section).

For $C=f$, the dephasing matrix of the first section is $F=f\otimes f$: for each position in which two row-label pairs differ, the retention rate picks up a factor $c$. $f=cJ+\eta I$ is positive semidefinite, so $F$ satisfies the setting of [the section of J.3 on general dephasing](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames), and the proofs of that section do not depend on the number of slots. Hence:

1. For mixed frames, too, every orbit converges to a single closed frame.
2. For $0<\eta<1$ each class of $F$ contains a single row-label pair. The eight frames $e_i\otimes e_i$ of diagonal slots (row-label pair $(i,i)$) attract, and among all mixed frames their multipliers are $c$ ($7$ times) and $c^2$ ($28$ times), the rest zero. Every other closed frame reachable by frame orbits has a multiplier greater than $1$, and its unstable direction does not leave the subspace of valid frames.
3. The more-than-half test carries over. The weight of the row-label pair $(i,k)$ is $\lVert A_{ik}\rVert^2/\operatorname{Tr}\Omega^2$ (first section). As soon as $\lVert A_{ii}\rVert^2>\tfrac12\operatorname{Tr}\Omega^2$, the orbit settles in the frame of slot $i$.
4. A frame with no coherence at all is a probability table $q_{ij}$ on pairs of slots; $K$ is then supported on the diagonal row-label pairs, where the retention rate is $c^2$: $q'\propto D_{\eta'}(qq^{\!\top})$ with $\eta'=1-c^2$, and after one beat $q_n\propto D_{\eta'}\rho_n$, where $\rho_n$ is the orbit of $T_{\eta'}$ with $\rho_1=qq^{\!\top}/\operatorname{Tr}(qq^{\!\top})$. In this case the contraction amounts to "keep the pair only if the mirror labels of the two copies agree", the filter amounts to "keep with probability $c^2$ when the row labels differ", and the whole beat is classical.
5. For $0<\eta<1$, almost every mixed frame, in the sense of Lebesgue measure, settles in one of the eight frames of diagonal slots. The measure is taken on the $2079$-dimensional affine space of trace-one $64\times64$ symmetric matrices, and the mixed frames are its positive semidefinite part. At $\eta=1$ the rule is complete: after the first beat $K$ is diagonal, its diagonal entries being the weights of the row-label pairs, and from then on it is squared and normalized at every beat; positive semidefiniteness gives $\lVert A_{ik}\rVert^2\le\lVert A_{ii}\rVert\,\lVert A_{kk}\rVert$, so the slot with the largest $\lVert A_{ii}\rVert$ wins whenever it is unique.

Example: at $\eta=\tfrac13$, $\eta'=\tfrac59$, and the probability table $q_{ii}=\tfrac3{80}$, $q_{ij}=\tfrac1{80}$ ($i\ne j$) is a closed frame: the diagonal entries of $qq^{\!\top}$ are $\tfrac1{400}$ and the off-diagonal entries are $\tfrac3{1600}$, which multiplied by $c^2=\tfrac49$ give $\tfrac1{1200}$, so the ratio of the two is still $\tfrac13$. It corresponds to the root $x=\tfrac34$ of the equal-amplitude block on eight slots at strength $\tfrac59$. So what the closed frames carrying coherence with all entries nonnegative (and those that diagonal $\pm1$ sign changes make nonnegative) and their critical strengths need is not quantum coherence but the correlation on the mirror side when two copies meet: correlated probability tables already suffice, with the strength changed from $\eta$ to $1-c^2$. Only closed frames whose signs cannot be removed need coherence, for example the equal-amplitude block with the negative root on three or more slots: all its off-diagonal entries are negative, and no sign change removes that.

Proof. $f$ is positive semidefinite, so $F$ is too. Item 1 is item 1 of that section; the frame converges together with $K$, see (i) below. Item 2: item 3 of that section gives the multipliers as the retention rates $F_{(0,0),(i,k)}=f_{0i}f_{0k}$ and $0$; from the first beat on, a valid frame is invariant under exchanging the two registers, so among the perturbations $(0,i)$ and $(i,0)$ merge into one direction, and so do $(i,k)$ and $(k,i)$. The other closed frames are treated in (ii) below. Item 3 is item 4 of that section; for the weights see the first section. Item 4 follows by substituting $K$: the block of $K$ on the diagonal row-label pairs is $q$, and after one beat $q_1\propto D_{\eta'}\rho_1$, $q_2\propto D_{\eta'}\bigl((D_{\eta'}\rho_1)^2\bigr)\propto D_{\eta'}(T_{\eta'}\rho_1)$, and so on.

Item 5 cannot be read off directly from item 5 of that section. By the first section, every $K$ after the first beat lies in $V_P$: the set of trace-one symmetric matrices that commute with $P$, of dimension $1071$, whereas the state space on sixty-four slots has dimension $2079$. The null set of that section need not be null in $V_P$, and $V_P$ does contain other attracting closed frames: for $c<1/\sqrt2$ the only multiplier of $\tfrac12(E_{aa}+E_{a'a'})$ ($a=(i,k)$, $a'=(k,i)$, $i\ne k$) greater than $1$ is $2$, along $E_{aa}-E_{a'a'}$, which is not in $V_P$; the other multipliers are $2c^2$, $c$, $c^2$ and $0$. Redoing the four steps of the section on convergence inside $V_P$ therefore needs three additions.

- (i) Frame orbits cannot reach such closed frames. The recursion of that section normalizes $K$ by its own trace, and the frame is normalized by $\operatorname{Tr}\Omega=v^{\!\top}Kv$; by the first section, $v^{\!\top}Kv\ge\tfrac18\operatorname{Tr}K$ along frame orbits, and so in the limit. Hence the frame converges when $K$ does, and in the limit at least one diagonal row-label pair carries weight: if a positive semidefinite $K$ has all its diagonal entries on the diagonal row-label pairs equal to zero, then $v^{\!\top}Kv$ is zero; by the item on diagonal entries in the first section, all diagonal entries of $K$ then vanish, and $K$ can only be zero.
- (ii) Apart from the eight frames of diagonal slots, every such closed frame has a multiplier greater than $1$ whose eigenvector points in a direction of $V_P$. Write the closed frame as $\rho$ on sixty-four slots and $\sigma=F\circ\rho$. The criterion of the section on linearization still holds when restricted to the symmetric matrices that commute with $P$, because both operators there commute with conjugation by $P$ and $\sigma$ lies in this space; the direction $Z=\operatorname{diag}(z)\,\sigma+\sigma\operatorname{diag}(z)$ of item 2 of that section lies in it too when $z$ is invariant under $P$. If two diagonal row-label pairs $o$ and $o'$ carry weight, take $z=e_o/b_o-e_{o'}/b_{o'}$; the two lie in different classes. If only one diagonal row-label pair $o$ carries weight and some $a=(j,k)$ with $j\ne k$ also carries weight, then $a'=(k,j)$ carries weight as well; take $z=s\,e_o-t\,(e_a+e_{a'})$ with $s,t>0$ and $s\,b_o=2t\,b_a$. Write $d=\rho_{aa}=\rho_{a'a'}$, $g=\rho_{aa'}$ and $r=\rho_{oa}=\rho_{oa'}$; positive semidefiniteness applied to the vector $xe_o+e_a+e_{a'}$ gives $r^2\le\rho_{oo}(d+g)/2$, and moreover $F_{oa}\le c$ and $F_{aa'}=c^2$, so $z^{\!\top}Bz=s^2\rho_{oo}^2-4st\,F_{oa}r^2+2t^2(d^2+c^2g^2)\ge s^2\rho_{oo}^2-2st\,c\,\rho_{oo}(d+g)+2t^2(d^2+c^2g^2)>0$, the last step because $c^2(d+g)^2\le2c^2(d^2+g^2)<2(d^2+c^2g^2)$.
- (iii) The first beat does not squeeze a set of frames of positive measure into a null set. $\Omega\mapsto K_1$ is a rational map; at $\Omega=uu^{\!\top}$, $K_0$ is a multiple of the identity matrix, and the derivative is $X\mapsto F\circ(X+X^{\!\top})$ followed by normalization, with $X$ ranging over the matrices, not necessarily symmetric, that satisfy $PXP=X$ and $v^{\!\top}Xv=0$. All entries of $F$ are positive, normalization removes only the direction of the identity matrix, and $X+X^{\!\top}$ is not a nonzero multiple of the identity when $v^{\!\top}Xv=0$, so the derivative is onto the tangent space of $V_P$. Hence this derivative is onto everywhere outside a null set, and the preimage of a null set in $V_P$ is null.

The rest carries over: $V_P$ is invariant under the map $S$ of that section; $I_{64}/64\in V_P$, so the singular $K$ are null in $V_P$; $S$ is a local diffeomorphism on the positive definite part of $V_P$, since the computation of that section holds just as well for tangent vectors of $V_P$; and the covering is needed only for the unstable closed frames with $v^{\!\top}Kv\ge\tfrac18\operatorname{Tr}K$, which form a compact set. Numerical check (`NUM`): $120$ randomly chosen mixed frames on eight slots (ranks from $1$ to $64$, $30$ each at $c=0.2,\ 0.5,\ 0.8,\ 0.95$) all settled in frames of diagonal slots; on $93$ of these orbits the purity of the frame drops at some beat.

## Bell frame plus noise: a three-parameter family that can be solved

The previous section says "almost every"; symmetric frames fall into the exceptional null set and need a separate look. In [the section of J.3 on symmetry protection](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames), among translation-invariant pure tables the horizon $I_8/8$ attracts exactly when $\eta>\tfrac12$, and its table is the Bell frame. When the frame is not pure, can symmetry still protect the Bell frame? It cannot. As soon as a little white noise or classical correlation is mixed in, the ratio of the Bell frame's weight to the weight of the classical correlation at least halves at every beat after the first (for $c=1$, read its ratio to the weight of the white noise instead), and the frame ends as a classical probability table; which table depends only on the initial weight of the white noise, with thresholds converted from the critical strength of $T_{\eta'}$ at strength $\eta'=1-c^2$.

**Setting.** Three frames: the Bell frame $uu^{\!\top}$; white noise $I_{64}/64=(I_8/8)\otimes(I_8/8)$; and the classical perfectly correlated table $\Gamma=\tfrac18\sum_iE_{ii}\otimes E_{ii}$ (row label equal to mirror label, eight equally likely cases). All three are invariant under any permutation applied simultaneously on the row and mirror sides, and all three have row marginal $I_8/8$; they differ only in the correlation between row and mirror: coherent, none, classical. Take $\Omega=a\,uu^{\!\top}+b\,I_{64}/64+g\,\Gamma$ with $a,b,g\ge0$ and $a+b+g=1$; write $k=c^2$ and $s=b(2-b)$.

**Result (manual derivation).** The family is invariant under one beat (uniform dephasing),

$$
a'\propto a^2,\qquad b'\propto k\,s,\qquad g'\propto g(2a+g)+\frac{(1-k)\,s}8 ,
$$

normalized so that the three sum to one. The three right-hand sides add up to $1-\tfrac78(1-k)s$, which depends on $b$ alone. So the weight of the white noise evolves on its own, whatever the split between $a$ and $g$:

$$
b'=\varphi(b)=\frac{k\,s}{1-\tfrac78(1-k)\,s},
$$

and $\varphi$ maps $[0,1]$ into itself and is increasing. Consequently:

1. $g'/a'\ge(g/a)(2+g/a)$: as soon as $g>0$, the ratio of the weight of the classical correlation to that of the Bell frame at least doubles at every beat. For $b>0$ and $c<1$, $g>0$ after one beat; for $c=1$, $b'/a'=(b/a)(2-b)/a\ge2b/a$. So unless $a=1$, the weight of the Bell frame tends to zero. At the Bell frame the linearization is $(\delta b,\delta g)\mapsto\bigl(2k\,\delta b,\ 2\,\delta g+\tfrac{1-k}4\,\delta b\bigr)$: along the direction of $\Gamma$ ($\delta b=0$) the multiplier is $2$; the direction of the multiplier $2k$ is $\delta g=-\delta b/8$, which moves weight from the Bell frame to the part of the white noise whose row and mirror labels differ, $I_{64}/64-\Gamma/8$.
2. The face $a=0$ consists of classical frames: $q_{ij}=\tfrac b{64}$ ($i\ne j$) and $q_{ii}=\tfrac b{64}+\tfrac g8$. Apart from the Bell frame, the fixed points of one beat all lie on this face: $b=0$ (that is, $\Gamma$, corresponding to the horizon $I_8/8$ of $T_{\eta'}$), and the roots in $(0,1]$ of
   $$
   Q(b)=7(1-k)\,b^2-(14-22k)\,b+(8-16k)=0 .
   $$
   The root $b=1$ occurs only at $c=1$, where it is white noise. The discriminant of $Q$ is $4(9k^2+14k-7)$. This is exactly the equation, in [the section of J.3 on the critical strength](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames), of the equal-amplitude block on eight slots at retention rate $k$, with roots matched by $b=8kx/(1+7kx)$.
3. Let $0<c<1$. Then $b_n$ converges monotonically to a fixed point of $\varphi$, so the frame converges to $b_\infty I_{64}/64+(1-b_\infty)\Gamma$ (when $a_0<1$). The limit $b_\infty$ is decided by $b_0$ alone:
   - For $k<k_c=(4\sqrt7-7)/9\approx0.398$ ($c<0.631$, $\eta>0.369$), $Q$ has no real root, $b_n$ decreases to zero, and the frame ends at $\Gamma$.
   - For $k_c\le k<\tfrac12$, both roots $b_-\le b_+$ of $Q$ lie in $(0,1)$: for $b_0<b_-$ the frame ends at $\Gamma$, for $b_0=b_-$ it stays at $b_-$, and for $b_0>b_-$ it goes to $b_+$. This is the bistable window.
   - For $k\ge\tfrac12$ ($c\ge1/\sqrt2\approx0.707$, $\eta\le0.293$), $Q$ has a single root $b_+$ in $(0,1)$ ($\tfrac67$ at $k=\tfrac12$); for $b_0>0$ the frame goes to $b_+$, and for $b_0=0$ it ends at $\Gamma$.

   In terms of $\eta'=1-k$, the two thresholds $k_c$ and $\tfrac12$ are J.3's $\eta_c(8)=(16-4\sqrt7)/9$ and $\tfrac12$. How much weight the Bell frame starts with affects only how fast the frame gets there, not where it lands. For $c=1$, $\varphi(b)=b(2-b)$, so $b_0>0$ gives $b_n\to1$ and the frame ends as white noise, in agreement with the isotropic example of the second section.
4. Example: $\eta=\tfrac13$, $k=\tfrac49$, inside the bistable window; the roots of $Q$ are $b_-=\tfrac27$ and $b_+=\tfrac45$, matching the roots $x=\tfrac3{28}$ and $x=\tfrac34$ of the equal-amplitude block. The point $b=\tfrac45$, $g=\tfrac15$ is the probability table $q_{ii}=\tfrac3{80}$, $q_{ij}=\tfrac1{80}$ of the previous section. Starting from $a=b=\tfrac12$, the first three beats give $(\tfrac{24}{61},\tfrac{32}{61},\tfrac5{61})$, $(\tfrac{576}{2321},\tfrac{1280}{2321},\tfrac{465}{2321})$ and $(\tfrac{2985984}{29656169},\tfrac{17213440}{29656169},\tfrac{9456745}{29656169})$; since $\tfrac12>\tfrac27$, the limit is $(0,\tfrac45,\tfrac15)$. Starting from $a=\tfrac9{10}$, $b=\tfrac1{10}$, since $\tfrac1{10}<\tfrac27$, the limit is $\Gamma$.

Proof. The realignments of the three frames are $uu^{\!\top}\mapsto I_{64}/8$, $I_{64}/64\mapsto vv^{\!\top}/64$ and $\Gamma\mapsto\Delta/8$, where $\Delta=\sum_ie_{(i,i)}e_{(i,i)}^{\!\top}$ is the projection onto the diagonal row-label pairs. Write $K=\alpha I+\beta vv^{\!\top}+\gamma\Delta$ ($\alpha=\tfrac a8$, $\beta=\tfrac b{64}$, $\gamma=\tfrac g8$). Using $v^{\!\top}v=8$, $\Delta v=v$ and $\Delta^2=\Delta$:

$$
K^2=\alpha^2I+(2\alpha\beta+8\beta^2+2\beta\gamma)\,vv^{\!\top}+(2\alpha\gamma+\gamma^2)\Delta .
$$

Multiplying entrywise by $f\otimes f$ sends $I\mapsto I$, $\Delta\mapsto\Delta$ and $vv^{\!\top}\mapsto k\,vv^{\!\top}+(1-k)\Delta$, since the entry of $vv^{\!\top}$ at $(i,i),(i',i')$ is one and its retention rate is $f_{ii'}^2$. Substituting back $a,b,g$ and using $a+b+g=1$ ($2a+b+2g=2-b$) gives the three formulas. In their sum, $a^2+g(2a+g)=(a+g)^2=(1-b)^2$, so the sum is $(1-b)^2+ks+\tfrac{1-k}8s=1-\tfrac78(1-k)s$. On $[0,1]$, $s$ increases with $b$; the numerator of $\varphi$ increases with $s$ and its denominator decreases with $s$ and is at least $\tfrac18$, so $\varphi$ is increasing; and $\varphi(1)=k/\bigl(1-\tfrac78(1-k)\bigr)\le1$.

Item 1: $g'/a'=\bigl(g(2a+g)+\tfrac{1-k}8s\bigr)/a^2\ge(g/a)(2+g/a)$. For $c=1$, $2-b=1+a+g\ge1+a\ge2a$. If $a<1$ then $b+g>0$, so from some beat on $g/a$ or $b/a$ at least doubles at every beat, while $g,b\le1$; hence $a\to0$. Near the Bell frame, the normalizing denominator is $1-\tfrac74(1-k)b$ plus second-order terms, $g'\approx2g+\tfrac{1-k}4b$ and $b'\approx2kb$; the eigenvector of the matrix $\bigl(\begin{smallmatrix}2k&0\\(1-k)/4&2\end{smallmatrix}\bigr)$ for the eigenvalue $2k$ is $(8,-1)$. Writing the white-noise frame as $b\,I_{64}/64=b\,(I_{64}/64-\Gamma/8)+\tfrac b8\Gamma$, a perturbation with $\delta g=-\delta b/8$ is $\delta b\,(I_{64}/64-\Gamma/8)$ minus the same weight of the Bell frame.

Item 2: by item 1, a fixed point with $a>0$ must have $a=1$. For $a=0$ and $b\ne0$ the fixed-point equation $\varphi(b)=b$ reads $k(2-b)=1-\tfrac78(1-k)b(2-b)$; multiplying by $8$ and rearranging gives $Q(b)=0$. The correspondence: by item 4 of the previous section, a classical frame satisfies $q\propto D_{\eta'}\rho$; $\rho=(1-x)I_8/8+xJ/8$ gives $q_{ii}=1/\bigl(8(1+7kx)\bigr)$ and $q_{ij}=kx/\bigl(8(1+7kx)\bigr)$, and comparing with $q_{ij}=\tfrac b{64}$ gives $b=8kx/(1+7kx)$; substituting turns $Q$ into $8(7k^2x^2-6k^2x+1-2k)/(1+7kx)^2$, and the bracket is exactly the $m=8$ equation of that section of J.3 with $c$ replaced by $k$.

Item 3: for $b>0$, $\varphi(b)-b=-b\,Q(b)/\bigl(8-7(1-k)s\bigr)$, so $\varphi(b)>b$ exactly where $Q(b)<0$. $Q(0)=8-16k$, $Q(1)=1-k>0$, and for $k<\tfrac12$ the vertex $(14-22k)/\bigl(14(1-k)\bigr)$ of $Q$ lies in $(0,1)$. Since $\varphi$ is increasing, $b_n$ is monotone and converges to a fixed point of $\varphi$: if $\varphi(b_0)>b_0$ it rises to the nearest fixed point above $b_0$, and if $\varphi(b_0)<b_0$ it falls to the nearest fixed point below $b_0$. For $k<k_c$, $Q>0$; for $k_c\le k<\tfrac12$, $Q(0)>0$, both roots lie in $(0,1)$, and $Q$ is negative between them; for $k\ge\tfrac12$, $Q(0)\le0<Q(1)$, and $Q$ has exactly one root in $(0,1)$. The three cases follow. That $a\to0$ is item 1.

Numerical check (`NUM`): at $c=0.3,\ \tfrac23,\ 0.9$, the three-parameter formulas agree with the beat of the frame on eight slots, entry by entry, to within $2\times10^{-15}$ over six beats.

The row marginal stays $I_8/8$ throughout, so nothing changes as seen from the row side; what changes is only the correlation between row and mirror, which turns from coherent into classical.

## General dephasing matrices: the stable end points are uncorrelated products

The three-parameter family ends in classical tables because under uniform dephasing every class contains a single slot. [The section of J.3 on general dephasing](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) says that coherence survives between slots the dephasing cannot tell apart, and that the end point is a pure state inside such a class. What is the end point when the frame is not pure? Almost always two identical copies of a state, uncorrelated between row and mirror, supported in one class, and possibly mixed.

**Result (manual derivation).** Among the closed frames with no multiplier greater than $1$ on the sixty-four row-label pairs, the valid frames are exactly

$$
\Omega=\rho\otimes\rho,\qquad\rho\ \text{a density matrix supported in a single class (possibly mixed)} .
$$

Call this class $A$. Their multipliers are $1$, $C_{ij}C_{kl}$ (for row-label pairs $(j,l)$ outside $A\times A$, with $i,k\in A$) and $0$. With one slot per class (uniform dephasing, $0<\eta<1$) these are the frames $E_{ii}\otimes E_{ii}$ of the eight diagonal slots.

Proof. By item 3 of that section of J.3, the closed frames under $C\otimes C$ with no multiplier greater than $1$ are exactly the pure states $K=ww^{\!\top}$ inside a class, with $w$ supported on a class $A\times A'$, and the multipliers are given by the same item. Arranging $w$ as a matrix $W$ and reshuffling back gives $\Omega=W\otimes W$. As in the second section, this is a valid frame if and only if $W$ is symmetric with eigenvalues of one sign. The rows of $W$ are supported in $A$ and its columns in $A'$, so symmetry forces $A=A'$, and then $\rho=W/\operatorname{Tr}W$. Conversely, $\rho\otimes\rho$ is plainly a closed frame: row and mirror are uncorrelated, contracting the mirrors only produces a factor $\tfrac18\operatorname{Tr}\rho^2$ and leaves $\rho\otimes\rho$ on the two row-label registers, and the filter does nothing inside a class.

**Result (manual derivation): almost every mixed frame settles in an uncorrelated product.** For any $C$ in the setting of the section of J.3 on general dephasing, almost every mixed frame, in the sense of Lebesgue measure, has an orbit converging to some $\rho\otimes\rho$, where $\rho$ is a density matrix supported in a single class. With one slot per class this is item 5 of the third section.

Proof. Item 1 of that section of J.3 shows that every orbit converges to a single closed frame; the null-set argument of its item 5 has to be redone inside the subspace of valid frames, for the same reason as in the third section: after one beat every valid frame commutes with $P$, and such matrices form a null set in the whole space. Of the three steps that need redoing, (i) and (iii) are the same as (i) and (iii) of the third section; only (ii) needs an argument that works for a general $C$.

First choose a basis. Write $\widetilde C=C\otimes C$; its classes are the $A\times A'$, and $P$ exchanges $A\times A'$ with $A'\times A$ and preserves $\widetilde C$. Write $C_{XY}$ for the retention rate between the classes $X$ and $Y$. By the covariance in that section of J.3, the basis inside each class can be rotated freely. Take a basis compatible with $P$: inside a diagonal class $A\times A$, eigenvectors of $P$ ($Pe=\pm e$); for $A\ne A'$, any orthonormal basis of $A\times A'$, together with its image under $P$ in $A'\times A$. From here on a "slot" means one of these basis vectors, and $k'$ denotes the image of slot $k$ under $P$ (so $k'=k$ in a diagonal class). In this basis the criterion and identities of the section of J.3 on linearization are unchanged: $B_{kl}=\widetilde C_{kl}\rho_{kl}^2$, $b_k=\sum_lB_{kl}$, $Z=W\sigma+\sigma W$, $W=\operatorname{diag}(z)$. A state that commutes with $P$ satisfies $\rho_{k'l'}=\pm\rho_{kl}$, so $B$ and $b$ are invariant under $k\mapsto k'$; and $Z$ commutes with $P$ when $z_{k'}=z_k$. The linearization commutes with conjugation by $P$, so the proof of the criterion goes through word for word on the matrices that commute with $P$: as soon as there is a $z$ with $z_{k'}=z_k$, $\sum_kz_kb_k=0$ and $z^{\!\top}Bz>0$, there is a multiplier greater than $1$ that does not leave this subspace.

(i) A reachable closed frame carries weight in some diagonal class: by (i) of the third section, some diagonal row-label pair carries weight, and every diagonal row-label pair lies in a diagonal class.

(ii) A reachable closed frame that is not a pure state inside a class has such a $z$. By (i), there are three cases.

(a) All the weight lies in one class. By (i), it is a diagonal class $A\times A$. There is no dephasing inside a class, so the closed-frame equation $\tau\rho=\sigma^2=\rho^2$ gives $\rho=\Pi/r$, where $\Pi$ is a projection of rank $r$ that commutes with $P$; not being a pure state inside the class means $r\ge2$. Inside this class take a basis that diagonalizes $\Pi$ and $P$ together, let two basis vectors in the range of $\Pi$ be slots $1$ and $2$, and set $z=e_1-e_2$: then $b_1=b_2=r^{-2}$ and $z^{\!\top}Bz=2r^{-2}>0$.

(b) Two diagonal classes $A\times A$ and $A_1\times A_1$ ($A\ne A_1$) both carry weight. Take a weighted slot $o$ in one and $a$ in the other, and set $z=e_o/b_o-e_a/b_a$. The computation in item 2 of that section of J.3 gives $z^{\!\top}Bz\ge2\bigl(\rho_{oo}\rho_{aa}-\widetilde C_{oa}\rho_{oa}^2\bigr)/(b_ob_a)>0$, because $\widetilde C_{oa}=C_{AA_1}^2<1$ and $\rho_{oa}^2\le\rho_{oo}\rho_{aa}$.

(c) A diagonal class $A\times A$ and an off-diagonal class $A_1\times A_2$ ($A_1\ne A_2$) both carry weight. Take weighted slots $o\in A\times A$ and $a\in A_1\times A_2$, and set $z=s\,e_o-t\,(e_a+e_{a'})$ with $s,t>0$ and $s\,b_o=2t\,b_a$. Write $d=\rho_{aa}=\rho_{a'a'}$, $g=\rho_{aa'}$, $r=\rho_{oa}$ (so $\rho_{oa'}=\pm r$), $x=C_{AA_1}$, $y=C_{AA_2}$ and $w=C_{A_1A_2}$; then $\widetilde C_{oa}=\widetilde C_{oa'}=xy$ and $\widetilde C_{aa'}=w^2$, and

$$
z^{\!\top}Bz=s^2\rho_{oo}^2-4st\,xy\,r^2+2t^2\bigl(d^2+w^2g^2\bigr).
$$

Positive semidefiniteness gives $\lvert g\rvert\le d$ and $2r^2\le\rho_{oo}\,(d+\lvert g\rvert)$. The latter is the $2\times2$ principal minor of $\rho$ on $e_o$ and $(e_a\pm e_{a'})/\sqrt2$: with the sign chosen so that the entry between the two vectors is $\sqrt2\,r$, the diagonal entry on the second vector is $d\pm g\le d+\lvert g\rvert$. Therefore

$$
z^{\!\top}Bz\ge s^2\rho_{oo}^2-2st\,xy\,\rho_{oo}\,(d+\lvert g\rvert)+2t^2\bigl(d^2+w^2g^2\bigr),
$$

and the right-hand side is a positive definite quadratic form in $(s,t)$ provided $x^2y^2(1+\kappa)^2<2(1+w^2\kappa^2)$, where $\kappa=\lvert g\rvert/d\in[0,1]$. This always holds. Note first that $xy<1$: since $A_1\ne A_2$, $A$ cannot equal both.

- If $x^2y^2\le w^2$, then $(1+\kappa)^2\le2(1+\kappa^2)$ bounds the left-hand side by $2x^2y^2(1+\kappa^2)\le2x^2y^2+2w^2\kappa^2<2+2w^2\kappa^2$.
- If $x^2y^2>w^2$, let $h(\kappa)$ be the right-hand side minus the left-hand side. Using $1+\kappa\ge2\kappa$, $h'(\kappa)=4w^2\kappa-2x^2y^2(1+\kappa)\le4\kappa\,(w^2-x^2y^2)\le0$, so $h$ is smallest at $\kappa=1$, where $h(1)=2\bigl(1+w^2-2x^2y^2\bigr)$. In this case $A$, $A_1$, $A_2$ are pairwise distinct ($A=A_1$ gives $x=1$ and $y=w$, likewise for $A=A_2$, and both fall under the previous case), so the $3\times3$ principal minor of $C$ on these three classes is nonnegative: $(w-xy)^2\le(1-x^2)(1-y^2)\le(1-xy)^2$, hence $w\ge2xy-1$. For $xy\ge\tfrac12$, $1+w^2-2x^2y^2\ge1+(2xy-1)^2-2x^2y^2=2(1-xy)^2>0$; for $xy<\tfrac12$, $2x^2y^2<\tfrac12$.

In the uniform case, $xy=w=c$ when $A$ equals $A_1$ or $A_2$, and otherwise $xy=c^2$ and $w=c$; both fall under the first case, and the second case of (ii) in the third section is exactly this.

(iii) As (iii) of the third section, except that $V_P$ is replaced by the matrices that are symmetric, commute with $P$ and vanish where $\widetilde C$ vanishes: at the Bell frame the derivative of the first beat is $X\mapsto\widetilde C\circ(X+X^{\!\top})$ followed by normalization, which is onto the tangent space of this space: for $Y$ in the tangent space, let $Y'$ equal $Y$ divided entrywise by $\widetilde C$ where $\widetilde C\ne0$ and zero elsewhere, and take $X=\tfrac12(Y'+\lambda I)$ with $\lambda=-\tfrac18v^{\!\top}Y'v$; then $PXP=X$, $v^{\!\top}Xv=0$ and $\widetilde C\circ(X+X^{\!\top})=Y+\lambda I$, and the normalization removes the multiple of the identity. When $\widetilde C$ has zero entries the reason given in (iii) of the third section does not apply; this construction works for every $C$.

The rest carries over from item 5 of that section of J.3: the reachable closed frames that are not pure states inside a class form a compact set (item 4 of that section), and each has an unstable direction that stays in the subspace; the determinant of $K_0$ does not vanish identically ($K_0=I_{64}/8$ at the Bell frame), so for almost every initial frame $K_0$ is invertible, $K_0K_0^{\!\top}$ is positive definite, the Schur product theorem keeps it so, and after the first beat the frame lies in the positive definite part, where one beat is a local diffeomorphism. Hence the limit is almost surely a reachable pure state $K=ww^{\!\top}$ inside a class, and by the previous result it is $\rho\otimes\rho$.

This has two consequences.

- J.3 says that the part that is not read out stays coherent and becomes purer at every beat. That is a result about pure tables. When the frame is not pure, the end point inside a class that is not read out is two uncorrelated copies of $\rho$, and $\rho$ is mixed in general: purification rests on the correlation between row and mirror, and without perfect correlation there is no purification.
- If the frame source supplies only copies of a density state $\rho$, and $\rho\otimes\rho$ is used as the first frame with the mirror kept from then on, the row marginal after the first beat is $\widetilde T_\eta\rho$ (J.3): after the contraction the two row-label registers carry $\rho\otimes\rho$, and filtering and then discarding the second register is exactly the step by which J.3 obtains $\widetilde T_\eta$. From then on the frame evolves by the beat of this page. Product frames form a null set among all mixed frames, so the "almost every" of the third section does not reach them, and neither does the new result of this section; numerical check (`NUM`): for random $\rho$ on eight slots (ranks from $1$ to $8$), $30$ each at $c=0.2,\ 0.5,\ 0.8,\ 0.95$, the frames $\rho\otimes\rho$ all settled in frames of diagonal slots.

Numerical check of these results (`NUM`): on four slots, with the two classes $\{0,1\},\{2,3\}$ and inter-class retention $\tfrac12$, $300$ random mixed frames ($100$ each of rank one, rank two to four, and rank sixteen) all converged to some $\rho\otimes\rho$ with $\rho$ supported in one class; rank-one frames give pure states, and full-rank frames give $\rho$ with purity between $0.500$ and $0.594$. With the classes $\{0,1,2\},\{3\}$ and inter-class retention $0.7$ they all converged as well; in this sample the $100$ full-rank frames all landed in the three-slot class, with purity of $\rho$ between $0.336$ and $0.411$, and $9$ of the frames of rank two to four landed in the single-slot class, where $\rho$ is necessarily pure. Over $300$ randomly chosen dephasing matrices on three and four slots (some with zero entries, some with a class of size two), each paired with a random mixed frame, $294$ converged within sixty thousand beats to some $\rho\otimes\rho$ with $\rho$ supported in one class; the other $6$ converge slowly, their distance from $\rho\otimes\rho$ after sixty thousand beats lies between $10^{-11}$ and $2\times10^{-6}$ and is smaller than after four thousand beats, and there is no counterexample.

## When retention rates can be negative: comparing states two beats apart {#sec-appendix-j-two-beat-comparison}

The filter may also multiply a pair of labels by a negative factor. The example in [the section of J.3 on general dephasing](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) shows that an orbit can then alternate between two states without converging. Can there be longer periods, or orbits that never settle? No: if states two beats apart are compared, instead of consecutive ones, there is still a rational quantity that never goes down.

**Setting.** In this section $C$ is an $m\times m$ real symmetric positive semidefinite matrix with unit diagonal whose entries may have either sign; positive semidefiniteness gives $\lvert C_{ij}\rvert\le1$. A state $\rho$ is real symmetric, positive semidefinite, of trace one; $\sigma=C\circ\rho$, and one beat is $T\rho=\sigma^2/\operatorname{Tr}\sigma^2$. Since $\operatorname{Tr}\sigma=1$ and the Schur product theorem makes $\sigma$ positive semidefinite, no denominator below vanishes and every beat is defined. Pure tables have $m=8$; mixed frames, from the first beat on, have $m=64$ with $C\otimes C$ in place of $C$. Put

$$
\ell(\rho)=\frac{\operatorname{Tr}\bigl((C\circ\sigma^2)^3\bigr)}{(\operatorname{Tr}\sigma^3)^2}.
$$

**Result (manual derivation; item 2 uses the Łojasiewicz gradient inequality cited in the section of J.3 on convergence).**

1. $\ell(\rho)\le\ell(T\rho)\le1$. The first inequality is an equality if and only if $C\circ T^2\rho=C\circ\rho$, and then $T^3\rho=T\rho$.
2. The states at even beats and the states at odd beats each converge, and one beat exchanges the two limits. So every orbit converges to a closed frame or to a cycle of two states that alternate from beat to beat; the only possible periods are one and two.
3. If all entries of $C$ are nonnegative, then $\Lambda(\rho)\le\ell(\rho)\le\Lambda(T\rho)$, where $\Lambda$ is the monotone quantity of J.3, and the two limits coincide. A single entry $C_{ij}=-a<0$ is enough to spoil $\Lambda$: for $\rho=\tfrac12(e_i+e_j)(e_i+e_j)^{\!\top}$, $\Lambda$ drops strictly at this beat when $a<1$, and its denominator $\operatorname{Tr}\rho\sigma$ is zero when $a=1$.

That the period is one or two is also a special case of Theorem 1.1 (p. 600) of S. Poljak and D. Turzík, *On systems, periods and semipositive mappings* (1984), [dml.cz/dmlcz/106328](http://dml.cz/dmlcz/106328); convergence is not discussed there.

Proof. Write $\lVert A\rVert$ for the square root of the sum of squared entries, and $\lVert A\rVert_3=(\operatorname{Tr}A^3)^{1/3}$ for positive semidefinite $A$.

We first need one inequality. Let $X,Y$ be positive semidefinite with $\lVert X\rVert_3=\lVert Y\rVert_3=1$. The identity in the section of J.3 on the monotone quantity gives $3\bigl(1-\operatorname{Tr}X^2Y\bigr)=\operatorname{Tr}\bigl[(Y-X)(Y+2X)(Y-X)\bigr]$. Moreover $Y^2-X^2$ is the symmetric part of $(Y-X)(X+Y)$, the eigenvalues of $X+Y$ are at most $2$, and $X+Y\preceq Y+2X$, so

$$
1-\operatorname{Tr}X^2Y\ \ge\ \tfrac16\lVert Y^2-X^2\rVert^2 .
$$

Item 1. Let $\rho_n$ be the state at beat $n$, $\sigma_n=C\circ\rho_n$, $X_n=\sigma_n/\lVert\sigma_n\rVert_3$, $G_n=X_n^2$ and $\mu_n=\lVert C\circ G_n\rVert_3$. Then $C\circ G_n=\mu_nX_{n+1}$, $\rho_{n+1}=G_n/\operatorname{Tr}G_n$ and $\ell(\rho_n)=\mu_n^3$. Entrywise multiplication by a real symmetric $C$ is self-adjoint, so

$$
\mu_{n-1}=\operatorname{Tr}\bigl((C\circ G_{n-1})\,G_n\bigr)=\operatorname{Tr}\bigl(G_{n-1}\,(C\circ G_n)\bigr)=\mu_n\operatorname{Tr}\bigl(X_{n-1}^2X_{n+1}\bigr),
$$

$$
\mu_n-\mu_{n-1}=\mu_n\bigl(1-\operatorname{Tr}X_{n-1}^2X_{n+1}\bigr)\ \ge\ \tfrac{\mu_n}6\,d_n^2,\qquad d_n=\lVert G_{n+1}-G_{n-1}\rVert .
$$

There is no rise if and only if $X_{n+1}=X_{n-1}$; since $\sigma_{n+1}$ and $\sigma_{n-1}$ both have trace one, this means $\sigma_{n+1}=\sigma_{n-1}$, and then $\rho_{n+2}=\rho_n$. For the upper bound, $\lvert C_{ij}\rvert\le1$ gives $\mu_n\le\lVert C\circ G_n\rVert\le\lVert G_n\rVert=(\operatorname{Tr}X_n^4)^{1/2}\le1$.

Item 2. If some $d_n=0$, the orbit has period two from there on. Otherwise $\mu_n$ rises strictly to some $\mu^*$ and $d_n\to0$. On pairs of symmetric matrices with $\operatorname{Tr}X^3,\operatorname{Tr}Y^3>0$ take the real analytic function

$$
F(X,Y)=\frac{\operatorname{Tr}\bigl(X^2\,(C\circ Y^2)\bigr)}{(\operatorname{Tr}X^3)^{2/3}(\operatorname{Tr}Y^3)^{2/3}},\qquad F(X,Y)=F(Y,X),\qquad F(X_{n+1},X_n)=\mu_n .
$$

At $(X_{n+1},X_n)$ the gradient in $X$ is $2\mu_nX_{n+1}^2-2\mu_nX_{n+1}^2=0$, and the gradient in $Y$ is $X_nE+EX_n$ with $E=C\circ G_{n+1}-\mu_nX_n=C\circ(G_{n+1}-G_{n-1})-(\mu_n-\mu_{n-1})X_n$. Since $\mu_n-\mu_{n-1}=\operatorname{Tr}\bigl((G_{n+1}-G_{n-1})(C\circ G_n)\bigr)\le d_n$, the gradient has norm at most $Kd_n$ with $K=2(1+\sqrt m)$.

Let $z_n$ be the pair formed by $X_{n+1}$ and $X_n$, with the even index first, and $y_n$ the corresponding pair of $G$'s. Passing from $y_{n-1}$ to $y_n$ replaces one component only, so $\lVert y_n-y_{n-1}\rVert=d_n$. The $z_n$ lie in a compact set; take an accumulation point $z^*$ and the corresponding $y^*$, so that $F(z^*)=\mu^*$. The Łojasiewicz gradient inequality gives a neighborhood of $z^*$ and constants $L>0$, $\vartheta\in(0,1)$ with $\lvert F-\mu^*\rvert^{1-\vartheta}\le L\lVert\nabla F\rVert$ there. Put $r_n=\mu^*-\mu_n>0$, $\kappa=\mu_0/6$ and $b=LK/(\vartheta\kappa)$. While $z_n$ is in the neighborhood, concavity of $t\mapsto t^\vartheta$ gives

$$
r_n^\vartheta-r_{n+1}^\vartheta\ \ge\ \vartheta r_n^{\vartheta-1}\,\kappa d_{n+1}^2\ \ge\ \frac{d_{n+1}^2}{b\,d_n},\qquad\text{so}\qquad d_{n+1}\le\tfrac12d_n+\tfrac b2\bigl(r_n^\vartheta-r_{n+1}^\vartheta\bigr).
$$

Summing from $n=N$ gives $\sum_{n>N}d_n\le d_N+b\,r_N^\vartheta$. The positive semidefinite square root is continuous, so $z_n$ is in the neighborhood as soon as $y_n$ is close enough to $y^*$; choose $N$ with $\lVert y_N-y^*\rVert+d_N+b\,r_N^\vartheta$ small enough. By induction the orbit never leaves the neighborhood and the summation covers all later beats. Hence $\sum d_n<\infty$, $G_{2k}$ and $G_{2k+1}$ each converge, the limits are nonzero because $\operatorname{Tr}G_n\ge\operatorname{Tr}X_n^3=1$, and $\rho_{n+1}=G_n/\operatorname{Tr}G_n$ converges along each parity. One beat is continuous, so it exchanges the two limits.

Item 3. If all entries of $C$ are nonnegative, $\langle A,B\rangle=\operatorname{Tr}\bigl(A\,(C\circ B)\bigr)$ is a positive semidefinite bilinear form. Put $q=\operatorname{Tr}\rho\sigma$, $q'=\operatorname{Tr}\bigl(\sigma^2(C\circ\sigma^2)\bigr)$, $t=\operatorname{Tr}\sigma^3$ and $t'=\operatorname{Tr}\bigl((C\circ\sigma^2)^3\bigr)$. The Cauchy–Schwarz inequality gives $t^2\le q\,q'$, and the inequality prepared above gives $q'^3\le t^2t'$. So $\Lambda(\rho)=t^2/q^3\le q'^3/t^4\le t'/t^2=\ell(\rho)$ and $\Lambda(T\rho)=t'^2/q'^3\ge t'/t^2$. The two limits have period two, so $\Lambda$ is constant on them, and by J.3 they are one closed frame. If $C_{ij}=-a$, the state on slots $i$ and $j$ with diagonal entries $\tfrac12$ and off-diagonal entry $\tfrac x2$ has $\Lambda=\tfrac12(1+3a^2x^2)^2/(1-ax^2)^3$, and one beat replaces $x$ by $-2ax/(1+a^2x^2)$; starting from $x=1$ with $a<1$, $\lvert x\rvert$ shrinks, and $\Lambda$ increases with $x^2$, so it drops.

**When two-beat cycles occur (manual derivation).** As soon as some $C_{ij}=-a<-\tfrac12$, the state above with $x^2=(2a-1)/a^2$ alternates with the state for $-x$. With only two slots this condition is also necessary. With more slots it is not: for eight slots, $s=(-1,1,\dots,1)$ and $C_{ij}=\tfrac25s_is_j$ ($i\ne j$), the state with diagonal entries $\tfrac18$ and off-diagonal entries $\tfrac1{16}$ alternates with its sign-changed copy under $s$. Nor can $C$ be allowed to be complex: for the Hermitian matrix $C=uu^*$ with $\lvert u_i\rvert=1$ the phases of a pure state turn at every beat, every period occurs, and for $u_2/u_1=\tfrac{3+4i}5$ there is no convergence.

## What is not yet proved

- Whether, under uniform dephasing, almost every product frame $\rho\otimes\rho$ settles in the frame of a diagonal slot rests only on the floating-point check in the section on general dephasing matrices.
- Which slot (or which $\rho$) a frame lands on is known only through the more-than-half test of the third section and the complete rule at $\eta=1$; there is no general rule.
- Outside the three-parameter family of the fourth section, the end points of symmetric mixed frames (for example frames invariant under translations applied separately on the row and mirror sides) have not been classified.
