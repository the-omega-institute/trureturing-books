# J.3 Closed frames of the throat beat: classification, instability, and symmetry protection {#sec-klein64-closed-frames}

[§39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) defines one beat as dephasing followed by passage through the throat. Which states return to themselves after one beat? And once a state returns, is a small deviation smoothed out or amplified? These two questions decide whether the balanced closed frame $\rho^*$ found there can serve as a stable resting point of the loop.

The answer fits in one sentence. There are many closed frames, but apart from the eight diagonal slots none survives every small perturbation; a quantity built from rational operations alone rises strictly at every beat, so orbits cannot cycle and all their accumulation points are closed frames; the balanced closed frames are stable only under the protection of the translation symmetry of the three-bit addresses; and once the dephasing exceeds a critical strength, the closed frames carrying coherence disappear altogether. The one-beat map itself is a `MODEL`; every conclusion on this page is a manual derivation from it. The last section lists what rests only on floating-point evidence (`NUM`) or is not proved.

Notation for the whole page. $\rho$ is an $8\times8$ rational real symmetric positive semidefinite matrix of trace one. $D_\eta$ multiplies every off-diagonal entry in the computational basis by $c=1-\eta$, the retention rate. $\Theta(R)=R^2/\operatorname{Tr}(R^2)$, and one beat is $T_\eta=\Theta\circ D_\eta$. The mid-beat state is $\sigma=D_\eta\rho$ and $\tau=\operatorname{Tr}\sigma^2$, so one beat sends $\rho$ to $\sigma^2/\tau$. A closed frame is a fixed point of $T_\eta$. $J$ is the all-ones matrix; a diagonal slot $E_{ii}$ is a state with a single diagonal entry equal to $1$; the horizon state is $I_8/8$.

## What closed frames look like

A closed frame satisfies the single matrix equation $\tau\rho=\sigma^2$. The equation looks loose, but it pins closed frames down tightly: the diagonal fixes a block structure, each block carries at most two eigenvalues, and a quadratic equation fixes their ratio. Throughout, $0<\eta<1$, $\rho$ is a closed frame, and $\Delta$ is the diagonal part of $\rho$.

**The diagonal fixes the blocks.** Dephasing only shrinks off-diagonal entries, so $\sigma=c\rho+\eta\Delta$. Substituting $\rho=(\sigma-\eta\Delta)/c$ into $\tau\rho=\sigma^2$ and solving gives

$$
\Delta=\frac{\sigma(\tau-c\sigma)}{\tau\eta}.
$$

So $\Delta$ is a polynomial in $\sigma$. It commutes with $\sigma$, and hence with $\rho=(\sigma-\eta\Delta)/c$. Written entry by entry, $\rho\Delta=\Delta\rho$ reads $\rho_{ij}(\rho_{ii}-\rho_{jj})=0$: there is no coherence between two indices with different diagonal entries. A closed frame therefore splits into blocks along the level sets of its diagonal.

**Each block has at most two eigenvalues.** On a block whose diagonal entries all equal $\delta$, the matrices $\sigma=c\rho+\eta\delta I$ and $\rho$ are diagonalized together, and every eigenvalue $\lambda$ of $\rho$ satisfies

$$
\tau\lambda=(c\lambda+\eta\delta)^2 .
$$

This is a quadratic equation in $\lambda$, so it has at most two roots. When there are two, the product of the roots is $\lambda_+\lambda_-=\bigl(\tfrac{\eta}{c}\bigr)^2\delta^2$, hence $\lambda_->0$. When there is only one, it equals the diagonal value and the block has a flat spectrum, $\rho=\delta I$.

**A quadratic fixes the ratio.** Let the block have size $m$, let $\lambda_+$ have multiplicity $k$, and put $\mu=\lambda_+/\delta$; then $\lambda_-/\delta=\eta^2/(c^2\mu)$. The trace of the block is $k\lambda_++(m-k)\lambda_-=m\delta$, which becomes

$$
k\mu^2-m\mu+(m-k)\frac{\eta^2}{c^2}=0 .
$$

**Conversely, these conditions suffice.** Choose disjoint blocks of indices and set every entry outside them to zero. On each block choose an orthogonal projection $\Pi$ of rank $k$ whose diagonal entries all equal $k/m$, and a root $\mu$ of the equation above, and set $\rho=\delta\bigl[\mu\Pi+\tfrac{\eta^2}{c^2\mu}(I-\Pi)\bigr]$ on the block, with $\delta=\tau\mu/(c\mu+\eta)^2$. Flat blocks and one-point blocks take $\delta=\tau$. Finally, total trace one determines $\tau$. Every state assembled this way is a closed frame. The check has two steps. The diagonal entries of the block are $\delta\bigl[\mu\tfrac km+\tfrac{\eta^2}{c^2\mu}\tfrac{m-k}{m}\bigr]$, which equal $\delta$ by the quadratic above. The two eigenvalues of $\sigma$ on the block are $\delta(c\mu+\eta)$ and $\eta\delta(c\mu+\eta)/(c\mu)$; by the choice of $\delta$, their squares are $\tau\lambda_+$ and $\tau\lambda_-$.

**At half strength, dimension and weight trade places.** At $\eta=\tfrac12$ we have $\eta/c=1$, and the quadratic factors as $(\mu-1)\bigl(k\mu-(m-k)\bigr)$: the two eigenvalues are inverse to each other about the diagonal value, $\lambda_+\lambda_-=\delta^2$. For the full block, $m=8$ and $\delta=\tfrac18$,

$$
\lambda_+=\frac{8-k}{8k},\qquad \lambda_-=\frac{k}{8(8-k)},\qquad k=1,2,3 .
$$

The $k$-dimensional subspace carries total weight $(8-k)/8$ and its complement carries $k/8$: dimension and weight trade places. The three cases are $\tfrac78,\ \tfrac1{56}$ for $k=1$; $\tfrac38,\ \tfrac1{24}$ for $k=2$; and $\tfrac5{24},\ \tfrac3{40}$ for $k=3$. A projection with constant diagonal $k/8$ can be taken to be the sum of the projections onto $k$ Walsh characters (see the section on the translation-invariant sector below). With $k=1$ and the trivial character this is the state $\rho^*=(I_8+6J_8)/56$ of the main text.

**Equal-amplitude blocks.** On $m$ slots take $\rho=(1-x)I_m/m+xJ_m/m$, with all other entries zero. One beat preserves this shape:

$$
x\mapsto\Phi_m(x)=\frac{2cx+(m-2)c^2x^2}{1+(m-1)c^2x^2} .
$$

The closed frames other than the flat state ($x=0$) satisfy

$$
(m-1)c^2x^2-(m-2)c^2x+(1-2c)=0 .
$$

For $m=8$ this is $7c^2x^2-6c^2x+(2\eta-1)=0$. Every one-block closed frame with a simple $\lambda_+$ has this shape up to conjugation by a diagonal sign matrix: a rank-one projection with constant diagonal $1/m$ is spanned by a vector whose entries are all $\pm1/\sqrt m$.

## Linearization and an instability criterion

A closed frame returns to itself exactly. But if the initial state is off by a little, by what factor does the deviation grow per beat? Differentiating at a closed frame along a traceless symmetric perturbation $Y$ gives

$$
DT(Y)=L(Y)-\operatorname{Tr}\bigl(L(Y)\bigr)\rho,\qquad L(Y)=\frac{\sigma\,D_\eta Y+D_\eta Y\,\sigma}{\tau}.
$$

The eigenvalues of $DT$ are called multipliers; traceless symmetric $8\times8$ matrices form a $35$-dimensional space, so there are $35$ multipliers counted with multiplicity. Since $L(\rho)=2\sigma^2/\tau=2\rho$, the operator $L$ is block triangular with respect to the splitting into multiples of $\rho$ plus traceless matrices, so the spectrum of $L$ on all symmetric matrices is the spectrum of $DT$ with one extra $2$. Moreover $L$ is a product of two self-adjoint operators: $A(Z)=(\sigma Z+Z\sigma)/\tau$ is positive semidefinite, and $D_\eta$ is positive definite, equal to $1$ on diagonal matrices and to $c$ on matrices with zero diagonal. Hence $L=A\circ D_\eta$ is similar to the symmetric positive semidefinite operator $D_\eta^{1/2}AD_\eta^{1/2}$, and all multipliers are nonnegative real numbers.

First, three closed frames.

| Closed frame | Multipliers (multiplicity) | Conclusion |
|---|---|---|
| Diagonal slot $E_{ii}$ | $c$ (7), $0$ (28) | attracting for $\eta>0$ |
| Horizon $I_8/8$ | $2$ (7, diagonal directions), $2c$ (28, coherent directions) | never attracting |
| $\rho^*$ ($\eta=\tfrac12$) | $\tfrac7{16}$ (1), $\tfrac{27\pm\sqrt{217}}{32}$ (7 each), $\tfrac14$ (20) | saddle, $\tfrac{27+\sqrt{217}}{32}\approx1.304$ |

A general closed frame does not require its full spectrum. The following criterion only needs one direction of perturbation.

**Criterion.** If a symmetric matrix $Z$ satisfies $\operatorname{Tr}(Z\rho)=0$ and

$$
2\operatorname{Tr}(Z\sigma Z)>\tau\Bigl(\lVert Z_{\rm diag}\rVert^2+\tfrac1c\lVert Z_{\rm off}\rVert^2\Bigr),
$$

then $DT$ has a multiplier greater than $1$. Here $Z_{\rm diag}$ and $Z_{\rm off}$ are the diagonal and off-diagonal parts of $Z$, and the norm is the square root of the sum of squared entries.

Here is the proof. Let $q(Z)=\langle Z,AZ\rangle-\langle Z,D_\eta^{-1}Z\rangle$; this is the difference of the two sides of the criterion divided by $\tau$. Using $\sigma^3=\tau\rho\sigma$ we get $q(\sigma)=2\operatorname{Tr}(\rho\sigma)-\operatorname{Tr}(\rho\sigma)=\operatorname{Tr}(\rho\sigma)>0$, and the cross term between $\sigma$ and $Z$ is $\langle A\sigma,Z\rangle-\langle\rho,Z\rangle=\operatorname{Tr}(\rho Z)=0$. So $q$ is positive definite on the plane spanned by $\sigma$ and $Z$. After the substitution $Z=D_\eta^{1/2}V$, this says that the symmetric operator $D_\eta^{1/2}AD_\eta^{1/2}$ has Rayleigh quotient greater than $1$ on a two-dimensional subspace, so by the min-max principle it has at least two eigenvalues greater than $1$. $L$ is similar to it; removing one eigenvalue $2$ leaves a multiplier of $DT$ greater than $1$.

**Conclusion (manual derivation).** For $0<\eta<1$, every closed frame other than the eight diagonal slots has at least one multiplier greater than $1$. Following the structure of the first section, there are four cases.

- The diagonal takes two or more values on the support. Each block $\rho_B$ satisfies $L(\rho_B)=2\rho_B$, so the eigenvalue $2$ of $L$ has multiplicity at least two and $DT$ has the multiplier $2$.
- The diagonal is constant, $\delta=1/m$ with $m\ge2$, and the spectrum is flat, $\rho=I_m/m$. Take $Z$ diagonal and traceless on the support. The left side of the criterion is $(2/m)\lVert Z\rVert^2$ and the right side is $(1/m)\lVert Z\rVert^2$.
- Two eigenvalues, with $\lambda_+$ of multiplicity at least two. Let $\Pi$ be the eigenprojection of $\lambda_+$ and take a traceless $Z=\Pi Z\Pi\ne0$. Then $\operatorname{Tr}(Z\rho)=\lambda_+\operatorname{Tr}Z=0$; the left side is $2(c\lambda_++\eta\delta)\lVert Z\rVert^2$ and the right side is at most $\tau\lVert Z\rVert^2/c$. Since $\tau\lambda_+=(c\lambda_++\eta\delta)^2$, the criterion reduces to $c\lambda_+>\eta\delta$, which follows from $\lambda_+\lambda_-=(\eta\delta/c)^2$ and $\lambda_+>\lambda_-$. The multiplier is at least $2c\lambda_+/(c\lambda_++\eta\delta)$.
- Two eigenvalues, with $\lambda_+$ simple. This is an equal-amplitude block with $x>0$; put $y=cx$. For $m=2$ the multiplier is $2/(1+y^2)=1/c$. For $m\ge3$, take a vector $v$ whose entries sum to zero. On the span of $Y_1=\operatorname{diag}(v)$ and $Y_2=v\mathbf 1^{\!\top}+\mathbf 1v^{\!\top}-2\operatorname{diag}(v)$,
  $$
  L=\frac{1}{1+(m-1)y^2}\begin{pmatrix}2&2c(m-2)y\\ y&c\bigl(2+(m-4)y\bigr)\end{pmatrix}.
  $$
  The closure condition is equivalent to $1+(m-1)y^2=c\bigl(2+(m-2)y\bigr)$. Substituting it, the characteristic polynomial takes the value
  $$
  -\frac{2y(1-c)}{c\bigl(2+(m-2)y\bigr)}<0
  $$
  at $1$. Both eigenvalues are real, so one of them exceeds $1$. For $m=8$, $\eta=\tfrac12$, $y=\tfrac37$ the matrix is $\bigl(\begin{smallmatrix}7/8&9/8\\3/16&13/16\end{smallmatrix}\bigr)$ with characteristic equation $16\lambda^2-27\lambda+8=0$; these are the sevenfold saddle directions of $\rho^*$ in the table.

For the equal-amplitude frames with the negative root $x<0$, the large eigenvalue sits on the $(m-1)$-dimensional complement: for $m\ge3$ they fall under the third case, and for $m=2$ they differ from the positive root only by a sign conjugation. Closure can hold exactly, but in the full space only the eight diagonal slots hold firm.

## Where pure states end up

The diagonal slots are the only stable closed frames. Starting from a pure state, into which slot does the orbit fall? The largest amplitude decides: if the largest $\lvert\psi_i\rvert$ is unique, the orbit converges geometrically to slot $i$.

**Reduction to a recursion on a positive matrix.** A diagonal sign matrix $S$ satisfies $D_\eta(SXS)=SD_\eta(X)S$, so changing the signs of $\psi$ changes no diagonal entry and we may assume $\psi\ge0$. Rows and columns with $\psi_i=0$ stay zero and can be deleted; let $d\le8$ coordinates remain. $D_\eta$ commutes with congruence by a diagonal matrix, and $\Theta$ ignores positive multiples. Put $w_i=\psi_i^2$, $W=\operatorname{diag}(w)$, and

$$
K_0=J,\qquad A_n=D_\eta K_n,\qquad K_{n+1}=A_nWA_n .
$$

Induction on $n$ gives $\rho_n\propto\operatorname{diag}(\psi)\,K_n\,\operatorname{diag}(\psi)$. With $a_l=w_lK_n(l,l)$ we have $\rho_n(l,l)=a_l/\sum_k a_k$. Each $K_n$ is positive semidefinite with strictly positive entries, so $K(a,b)^2\le K(a,a)K(b,b)$. We repeatedly use the entries of $K'=AWA$: $K'(a,b)=\sum_lw_lA(a,l)A(l,b)$, where $A(l,l)=K(l,l)$ and $A(a,l)=cK(a,l)$ for $a\ne l$.

**Pairwise cone.** Let $w_i\ge w_j$. If $K$ is positive semidefinite with nonnegative entries, $K(i,i)\ge K(j,j)$, and $K(i,k)\ge K(j,k)$ for every $k\notin\{i,j\}$, then $K'=(D_\eta K)W(D_\eta K)$ satisfies the same conditions, with margins

$$
K'(i,i)-K'(j,j)\ge(1-c^2)(w_i-w_j)K(i,i)^2,\qquad K'(i,k)-K'(j,k)\ge c(1-c)(w_i-w_j)K(i,k)K(i,i).
$$

For the proof, positive semidefiniteness and $K(i,i)\ge K(j,j)$ first give $0\le K(i,j)\le K(i,i)$. Diagonal margin: the terms with $l\notin\{i,j\}$ are $c^2w_l\bigl(K(i,l)^2-K(j,l)^2\bigr)\ge0$; the terms $l=i,j$ add up to $w_iK(i,i)^2-w_jK(j,j)^2-c^2(w_i-w_j)K(i,j)^2$, and replacing $K(j,j)$ and $K(i,j)$ by the larger $K(i,i)$ yields $(1-c^2)(w_i-w_j)K(i,i)^2$. Off-diagonal margin: in $K'(i,k)-K'(j,k)=\sum_lw_lA(l,k)\bigl(A(i,l)-A(j,l)\bigr)$ the terms with $l\notin\{i,j\}$ are nonnegative; the term $l=i$ is $w_icK(i,k)\bigl(K(i,i)-cK(i,j)\bigr)$ and the term $l=j$ is $w_jcK(j,k)\bigl(cK(i,j)-K(j,j)\bigr)$. Split according to the sign of $K(j,j)-cK(i,j)$. If $cK(i,j)\ge K(j,j)$, the term $l=j$ is nonnegative and the term $l=i$ is at least $c(1-c)w_iK(i,k)K(i,i)$. If $cK(i,j)<K(j,j)$, use $K(j,k)\le K(i,k)$ in the term $l=j$; the two terms then add up to at least $cK(i,k)\bigl[w_iK(i,i)-w_jK(j,j)-c(w_i-w_j)K(i,j)\bigr]\ge c(1-c)(w_i-w_j)K(i,k)K(i,i)$. The margins are nonnegative, so the conditions persist.

$K_0=J$ satisfies the conditions for every pair $(1,l)$. If $\lvert\psi_1\rvert$ is largest, then for all $n$ and all $l\ne1$

$$
K_n(1,1)\ge K_n(l,l),\qquad K_n(1,k)\ge K_n(l,k)\ (k\notin\{1,l\}),\qquad a_1\ge a_l .
$$

The ordering property stated in the main text follows at once: $\rho_n(i,i)/\rho_n(j,j)=(w_i/w_j)\,K_n(i,i)/K_n(j,j)\ge w_i/w_j$. In particular $\rho_n(1,1)$ is the largest diagonal entry, so $\rho_n(1,1)\ge1/d$.

**Conclusion (manual derivation).** Let $\lvert\psi_1\rvert$ be strictly largest, put $q_j=1-w_j/w_1$ and

$$
\varepsilon_j=\min\Bigl\{\sqrt{1+\tfrac{(1-c^2)q_j}{8}}-1,\ \frac{(1-c)q_j}{2+6c}\Bigr\}.
$$

Then for every $j\ne1$ and every $n$,

$$
\rho_n(j,j)\le\frac{w_j}{w_1}(1+\varepsilon_j)^{-2n},
$$

so $\rho_n\to E_{11}$ geometrically. The proof below gives the constants with $8$ replaced by the support size $d$ and $2+6c$ by $2+(d-2)c$; both terms decrease in $d$, so the bound above holds.

The idea of the proof is to track the proportion between one pair of coordinates $(1,j)$. For $t>0$, the scaled cone requires $K(1,1)\ge t^2K(j,j)$ and $K(1,k)\ge tK(j,k)$ for $k\notin\{1,j\}$. Let $\theta_n$ be the largest $t$ with $K_n$ in this cone; then $\theta_0=1$, and $\theta_n\ge1$ by the ordering above. It suffices to show $\theta_{n+1}\ge\theta_n(1+\varepsilon_j)$, because $\rho_n(j,j)/\rho_n(1,1)=(w_j/w_1)K_n(j,j)/K_n(1,1)\le(w_j/w_1)\theta_n^{-2}$. All estimates are made in the original coordinates. Write $K=K_n$, $t=\theta_n$, $K'=K_{n+1}$, and $q_j(t)=1-w_j/(t^2w_1)\ge q_j$. The cone and positive semidefiniteness give

$$
K(j,j)\le K(1,1)/t^2,\qquad K(1,j)\le K(1,1)/t,\qquad K(j,k)\le K(1,k)/t .
$$

**Diagonal ratio.** $K'(1,1)=w_1K(1,1)^2+c^2\sum_{l\ne1}w_lK(1,l)^2$ and $K'(j,j)=w_jK(j,j)^2+c^2w_1K(1,j)^2+c^2\sum_{k\notin\{1,j\}}w_kK(j,k)^2$. Because $t^2K(j,k)^2\le K(1,k)^2$, the last sum is absorbed by the corresponding terms of $K'(1,1)$, and the three inequalities above give

$$
K'(1,1)-t^2K'(j,j)\ge w_1K(1,1)^2-w_jt^2K(j,j)^2-c^2K(1,j)^2(t^2w_1-w_j)\ge(1-c^2)\,q_j(t)\,a_1K(1,1).
$$

On the other hand, positive semidefiniteness gives $w_lK(1,l)^2\le K(1,1)a_l$, so $K'(1,1)\le K(1,1)\sum_la_l$, that is, $a_1K(1,1)\ge\rho_n(1,1)K'(1,1)$. Together, $K'(1,1)-t^2K'(j,j)\ge\delta K'(1,1)$ with $\delta=(1-c^2)q_j(t)\rho_n(1,1)\ge(1-c^2)q_j/d$. Hence $K'(1,1)/K'(j,j)\ge t^2/(1-\delta)\ge t^2(1+\delta)$.

**Off-diagonal ratio.** Take $k\notin\{1,j\}$. In $K'(1,k)-tK'(j,k)=\sum_lw_lA(l,k)\bigl(A(1,l)-tA(j,l)\bigr)$ the terms with $l\notin\{1,j\}$ are nonnegative. The term $l=1$ is $w_1cK(1,k)\bigl(K(1,1)-tcK(1,j)\bigr)$, and the bracket is at least $(1-c)K(1,1)$; the term $l=j$ is $w_jcK(j,k)\bigl(cK(1,j)-tK(j,j)\bigr)$. If $cK(1,j)\ge tK(j,j)$, simply drop the term $l=j$. Otherwise use $K(j,k)\le K(1,k)/t$; the two terms add up to at least $cK(1,k)\bigl[w_1K(1,1)-w_jK(j,j)-cK(1,j)(tw_1-w_j/t)\bigr]$, and the bracket is at least $(1-c)(w_1-w_j/t^2)K(1,1)$. Both cases give

$$
K'(1,k)-tK'(j,k)\ge c(1-c)\,q_j(t)\,a_1K(1,k).
$$

Next, $K'(1,k)=c\,a_1K(1,k)+c\,a_kK(1,k)+c^2\sum_{m\notin\{1,k\}}w_mK(1,m)K(m,k)$. Here $a_k\le a_1$; the unscaled cone for each pair $(1,m)$ gives $K(m,k)\le K(1,k)$; and positive semidefiniteness with $w_m\le w_1$ gives $w_mK(1,m)\le\sqrt{a_m\,w_1K(1,1)}\le a_1$. The sum has $d-2$ terms, so $K'(1,k)\le c\bigl(2+(d-2)c\bigr)a_1K(1,k)$. Together, $K'(1,k)/K'(j,k)\ge t/(1-\varepsilon')\ge t(1+\varepsilon')$ with $\varepsilon'=(1-c)q_j(t)/\bigl(2+(d-2)c\bigr)\ge(1-c)q_j/\bigl(2+(d-2)c\bigr)$.

Combining the two ratios, $K_{n+1}$ lies in the cone with scale $t\min\{\sqrt{1+\delta},\,1+\varepsilon'\}\ge\theta_n(1+\varepsilon_j)$, which is the required gain. Finally, positive semidefiniteness gives $\lvert\rho_n(k,l)\rvert\le\sqrt{\rho_n(k,k)\rho_n(l,l)}$, so every entry other than $(1,1)$ tends to zero geometrically.

**An example.** For $\psi=(2,1,1,1,1,1,1,1)$ and $\eta=\tfrac12$, the weight of the first slot runs $\tfrac4{11},\ \tfrac{46}{95},\ \tfrac{20512}{30389},\dots\to1$. Here $q_j=\tfrac34$ and $\varepsilon_j=\sqrt{137/128}-1\approx0.0346$.

When the largest amplitude is tied, the orbit does not pick a side: swapping the tied coordinates commutes with the beat, so their diagonal entries stay equal and the gain above no longer applies. A pure state with equal amplitudes on $m$ slots and zeros elsewhere stays on the equal-amplitude line of the first section; its fate is described in the section on the critical strength below.

## Symmetry protection: the translation-invariant sector

In the full space $\rho^*$ is a saddle. What do its seven unstable directions have in common? They all break the translation symmetry of the three-bit addresses; as long as that symmetry is kept, $\rho^*$ is attracting.

**Covariance.** One beat commutes with conjugation by signed permutation matrices. A permutation moves diagonal entries to diagonal entries, and a sign matrix multiplies entry $(i,j)$ by $s_is_j$ while fixing the diagonal, so both commute with $D_\eta$; and $\Theta$ commutes with every orthogonal conjugation. Hence the states invariant under any subgroup of signed permutations form an invariant set of the beat. A closed frame that attracts within the invariant set is stable against perturbations preserving that symmetry.

**Walsh diagonalization.** Take the translation group $\mathbb Z_2^3$ of three-bit addresses, $x\mapsto x\oplus a$. The invariant symmetric matrices have the form $\rho_{xy}=f(x\oplus y)$ and are diagonalized by the Walsh characters $\chi_a(x)=(-1)^{a\cdot x}$:

$$
\rho=\frac18\sum_a\lambda_a\,\chi_a\chi_a^{\!\top},\qquad\sum_a\lambda_a=1,\quad\lambda_a\ge0 ,
$$

with constant diagonal $\tfrac18$. The equal-amplitude line is the line in which the trivial character forms one level and the other seven characters another.

**One beat in the sector.** In this section write the mid-beat spectrum as $\mu_a=c\lambda_a+\tfrac{\eta}{8}$, which sums to one. One beat becomes a map on spectra:

$$
\mu_a'=c\,\frac{\mu_a^2}{\sum_b\mu_b^2}+\frac{\eta}{8},\qquad \mu_a'-\mu_b'=\frac{c(\mu_a+\mu_b)}{\sum_d\mu_d^2}\,(\mu_a-\mu_b).
$$

The second formula is a gap law: order and ties are preserved, and the ratio of two gaps is multiplied each beat by the ratio of the corresponding sums, so the gap of the pair with the larger sum grows faster in relative terms.

**Closed frames in the sector.** The spectrum of a closed frame has two levels (with $k$ characters in the upper level) or is flat (the horizon). Those with $k\ge2$ are unstable even within the sector: a perturbation that splits the upper level has multiplier $2c\lambda_+/(c\lambda_++\eta/8)>1$. The one with a single upper character and the larger root of the equal-amplitude line is attracting within the sector: its multiplier along the equal-amplitude line is less than $1$, and a perturbation that splits the lower level has multiplier $2c\lambda_-/(c\lambda_-+\eta/8)<1$. Within the sector the horizon has multiplier $2c$ (the seven diagonal directions lie outside the sector), so it is attracting exactly when $\eta>\tfrac12$.

At $\eta=\tfrac12$, the multipliers of $\rho^*$ within the sector are $\tfrac7{16}$ (once) and $\tfrac14$ (six times). The seven unstable directions (multiplier about $1.304$) form the seven-dimensional standard representation of the permutation group, which contains no translation-invariant vector; so every unstable direction breaks the translation symmetry. Closure is held in place by symmetry.

**Convergence (manual derivation).** Suppose the largest Walsh weight of a translation-invariant state is unique. Then the orbit converges, and the limit is either the horizon or the two-level closed frame with that character as its upper level; for $\eta\le\tfrac12$ the limit is not the horizon.

Here is the proof. Label the eight mid-beat weights by size, with $\mu_1$ largest and $\mu_8$ smallest. Put $d=\mu_1-\mu_8>0$ and $r_j=(\mu_j-\mu_8)/(\mu_1-\mu_8)\in[0,1)$ for $j\ge2$. The gap law gives

$$
r_j'=r_j\,\frac{\mu_j+\mu_8}{\mu_1+\mu_8}\le r_j\bigl(1-\kappa_jd\bigr),\qquad\kappa_j=1-r_j(0)>0,
$$

so each $r_j$ is nonincreasing. If $\sum_nd_n<\infty$, then $d_n\to0$ and the orbit tends to the horizon. Otherwise every $r_j\to0$. With $R=1+\sum_{j\ge2}r_j$ and $Q=1+\sum_{j\ge2}r_j^2$, a direct computation gives

$$
d'=\frac{c\,d\,\bigl(2+(8-2R)d\bigr)}{1+(8Q-R^2)d^2}.
$$

For $R=Q=1$ the right side is the map $\phi(d)=cd(2+6d)/(1+7d^2)$ on the equal-amplitude line (where $d=cx$). Thus $d_{n+1}=\phi(d_n)+e_n$ with $e_n\to0$. The map $\phi$ is continuous with finitely many fixed points. If $d_n$ did not converge, pick a point $p$ strictly between its lower and upper limits that is not a fixed point. If $\phi(p)>p$, then for large $n$ the sequence cannot jump in one step from above $p$ to below $p$ (using that $\phi$ is increasing); if $\phi(p)<p$, the reverse holds. Either way this contradicts infinitely many crossings, so $d_n$ converges to a fixed point of $\phi$.

It remains to rule out the horizon. For $\eta<\tfrac12$ we have $2c>1$, so $d'>d$ when $d$ is small. For $\eta=\tfrac12$, if $d_n\to0$ then $d'/d=1-O(d)$ forces $\sum d_n=\infty$, hence $R\to1$, after which $d'/d=(1+3d)/(1+7d^2)>1$ for small $d$, a contradiction.

The table below summarizes the case $m=8$; $\eta_c$ is given in the next section.

| Strength per beat | Within the translation-invariant sector | Full space |
|---|---|---|
| $\eta<\tfrac12$ | horizon repelling, eight single-character closed frames attracting | only the eight diagonal slots attract |
| $\tfrac12<\eta<\eta_c$ | horizon and closed frames both attracting | same as above |
| $\eta>\eta_c$ | only the horizon remains | same as above |

## The critical strength and the jump

The stronger the dephasing, the harder it is to sustain a closed frame with coherence. At what strength does it disappear, and does it fade out continuously or drop away at once?

**Critical strength.** The quadratic of an equal-amplitude block has real roots if and only if $(m-2)^2c^2+8(m-1)c-4(m-1)\ge0$, that is,

$$
\eta\le\eta_c(m)=\frac{m}{\bigl(1+\sqrt{m-1}\bigr)^2},
$$

and the double root at the critical point is $x_c=\frac{m-2}{2(m-1)}$ (the two roots sum to $(m-2)/(m-1)$). For $m=8$, $\eta_c=(16-4\sqrt7)/9\approx0.602$ and $x_c=\tfrac37$. For $m=5$ and $m=10$, $\eta_c$ is rational: $\tfrac59$ and $\tfrac58$. For $m=2,\dots,8$ the values of $\eta_c$ are approximately $0.5000,\ 0.5147,\ 0.5359,\ 0.5556,\ 0.5729,\ 0.5883,\ 0.6019$: the larger the block, the stronger the dephasing a coherent closed frame can withstand.

**Where the roots lie.** For $\eta<\tfrac12$ there is one positive and one negative root; the negative root exceeds $-1/(m-1)$ and is still a valid state. At $\eta=\tfrac12$ the roots are $0$ and $(m-2)/(m-1)$. For $\tfrac12<\eta<\eta_c(m)$ (with $m\ge3$) there are two positive roots; on the line the larger one attracts and the smaller one repels, while the flat state also attracts, so the system is bistable. For $\eta>\eta_c(m)$ only the flat state remains.

**Two ways to disappear.** For $m=2$ the closure condition is $c^2x^2=2c-1$, and the coherence decreases continuously to zero as $\eta\to\tfrac12$. For $m\ge3$ the coherence drops from $x_c>0$ straight to zero at $\eta_c(m)$, with a hysteresis window on $(\tfrac12,\eta_c)$.

**Starting from the equal-amplitude pure state.** Take $x=1$. $\Phi_m$ is increasing on $[0,1]$, since its derivative has the sign of $(1-cx)\bigl(1+(m-1)cx\bigr)$, and $\Phi_m(1)<1$, so $x_n$ decreases monotonically. For $\eta\le\eta_c(m)$ it converges to the larger root, and otherwise to $0$. For $m=8$ and $\eta=\tfrac12$ the exact orbit is the sequence $1,\ \tfrac{10}{11},\ \tfrac{65}{74},\ \tfrac{44590}{51479},\dots\to\tfrac67$ of the main text.

## A quantity that only goes up

The largest diagonal entry and the purity can both drop in a single beat. Could the orbit of a general initial state then keep circling and never settle? It cannot: one quantity rises at every beat and stops rising only at closed frames.

**Definition.** For a state $\rho$, with $\sigma=D_\eta\rho$, put

$$
\Lambda(\rho)=\frac{\bigl(\operatorname{Tr}\sigma^3\bigr)^2}{\bigl(\operatorname{Tr}\rho\sigma\bigr)^3}.
$$

The denominator is positive, because $\operatorname{Tr}\rho\sigma=c\operatorname{Tr}\rho^2+\eta\sum_i\rho_{ii}^2$. A rational state gives a rational $\Lambda$.

**Conclusion (manual derivation).** Let $0<\eta<1$. Then $\Lambda(T_\eta\rho)\ge\Lambda(\rho)$, with equality if and only if $\rho$ is a closed frame.

The proof has three steps.

The first step is an identity. For any symmetric matrices $X,Y$,

$$
\operatorname{Tr}Y^3-\operatorname{Tr}X^3-3\operatorname{Tr}\bigl(X^2(Y-X)\bigr)=\operatorname{Tr}\bigl[(Y-X)(Y+2X)(Y-X)\bigr].
$$

Expanding both sides verifies it. When $X,Y$ are positive semidefinite, the right side is nonnegative.

The second step is an inner product. $D_\eta$ is self-adjoint and positive definite on symmetric matrices (it multiplies diagonal matrices by $1$ and matrices with zero diagonal by $c$), so $\langle U,V\rangle_\eta=\operatorname{Tr}\bigl(U\,D_\eta^{-1}V\bigr)$ is an inner product; write $\lVert\cdot\rVert_\eta$ for its norm. Then $\lVert\sigma\rVert_\eta^2=\operatorname{Tr}\rho\sigma$ and $\Lambda(\rho)^{1/2}=\operatorname{Tr}\sigma^3/\lVert\sigma\rVert_\eta^3$.

The third step is the comparison. The mid-beat state of the next beat is $\sigma'=D_\eta(\sigma^2)/\tau$. Take

$$
X=\frac{\sigma}{\lVert\sigma\rVert_\eta},\qquad Y=\frac{D_\eta(\sigma^2)}{\lVert D_\eta(\sigma^2)\rVert_\eta}.
$$

Both are positive semidefinite, with $\operatorname{Tr}X^3=\Lambda(\rho)^{1/2}$ and $\operatorname{Tr}Y^3=\Lambda(T_\eta\rho)^{1/2}$. A direct computation gives

$$
\operatorname{Tr}(X^2Y)=\frac{\lVert D_\eta(\sigma^2)\rVert_\eta}{\lVert\sigma\rVert_\eta^2},\qquad \operatorname{Tr}X^3=\frac{\langle D_\eta(\sigma^2),\sigma\rangle_\eta}{\lVert\sigma\rVert_\eta^3}\le\frac{\lVert D_\eta(\sigma^2)\rVert_\eta}{\lVert\sigma\rVert_\eta^2},
$$

where the last step is the Cauchy–Schwarz inequality. Hence $\operatorname{Tr}\bigl(X^2(Y-X)\bigr)\ge0$, and the identity gives $\operatorname{Tr}Y^3\ge\operatorname{Tr}X^3$. Equality requires equality in Cauchy–Schwarz, that is, $D_\eta(\sigma^2)$ proportional to $\sigma$; normalized to trace one the two coincide, so $\sigma'=\sigma$, which means $\rho$ is a closed frame.

**Consequences (manual derivation).**

- There is no orbit of period greater than one.
- Relabeling does not help either. Conjugation by a signed permutation commutes with $D_\eta$ and preserves traces, so $\Lambda$ is invariant under it. If one beat returns the state up to a reordering of the slots or a change of signs, then $\Lambda$ has not risen, so the state is already a closed frame and the beat returns it exactly.
- Every accumulation point of an orbit is a closed frame, and the difference between consecutive beats tends to zero. The reason is that $\Lambda$ is continuous, bounded, and monotone along the orbit, and it stops rising at an accumulation point.
- $\Lambda\le1$, with equality only at the eight diagonal slots. The reason is that $\operatorname{Tr}\rho\sigma-\operatorname{Tr}\sigma^2=c\eta\bigl(\operatorname{Tr}\rho^2-\sum_i\rho_{ii}^2\bigr)\ge0$ and $\operatorname{Tr}\sigma^3\le(\operatorname{Tr}\sigma^2)^{3/2}$.
- Some values: the flat state $I_m/m$ on $m$ slots gives $1/m$, independently of $\eta$; the horizon gives $\tfrac18$; $\rho^*$ at $\eta=\tfrac12$ gives $\tfrac{32}{175}$; a diagonal slot gives $1$.

**One way to read it.** One beat is a power iteration of the cubic form $\operatorname{Tr}\sigma^3$ on the ellipsoid $\lVert\sigma\rVert_\eta=1$: take the gradient $\sigma^2$, turn it into the gradient for this inner product with $D_\eta$, and normalize. The closed frames are exactly the critical points of this cubic form on the ellipsoid (within positive semidefinite matrices), and the diagonal slots are its maximum points.

**Example.** Take $c=\tfrac9{10}$ and $\rho=\tfrac25E_{11}\oplus\tfrac35J_7/7$. After one beat the largest diagonal entry drops from $\tfrac25$ to $\tfrac{1400}{4037}$, while $\Lambda$ runs approximately $0.448,\ 0.488,\ 0.592,\ 0.724$ beat by beat, rising throughout.

## What is not yet proved

- Convergence of mixed initial states in general position to a diagonal slot is not proved. We know that every accumulation point of an orbit is a closed frame, and that every closed frame other than a diagonal slot is linearly unstable. Two steps are missing. First, closed frames can form continuous families, and convergence of an orbit to a single member of such a family is not proved. Second, an initial state in general position should not fall into the attracting set of an unstable closed frame; this needs an argument of center-stable-manifold type, and no claim is made here. In floating-point experiments (`NUM`), random mixed initial states all converged to diagonal slots: besides the $1800$ random states of the main text, a further $2000$ random mixed states (dimension at most eight, at most twenty thousand beats each) all converged to diagonal slots, and no periodic orbit was seen.
- No general rule has been found for which slot wins, and the answer changes with the strength (`NUM`). Each extreme has a heuristic answer: under very strong dephasing a beat sees almost only the diagonal, and the largest diagonal entry wins; under very weak dephasing the orbit first approaches the pure state of the top eigenvector, and the largest component then decides, as in the section on pure states above. The two can point to different slots. On three slots, $\rho=\tfrac1{23}\bigl(\begin{smallmatrix}9&6&3\\6&4&2\\3&2&10\end{smallmatrix}\bigr)$ has its largest diagonal entry in the third slot and the largest component of its top eigenvector in the first. In a sixty-digit floating-point iteration it ends in the third slot for $c=0.1,\ 0.3,\ 0.5,\ 0.6$ and in the first slot for $c=0.65,\ 0.7,\ 0.9,\ 0.99$; bisection puts the switch near $c\approx0.6426$.
- The largest diagonal entry, the purity, and the diagonal purity are all non-monotone; the example of the previous section shows the largest diagonal entry dropping. What is monotone is $\Lambda$.
- When the largest amplitude is tied, other smaller components are present, and $\eta$ lies in the hysteresis window, it is not proved which closed frame is the limit.
- $\Theta$ cannot be implemented exactly by measurements on finitely many copies of an unknown input, for the same reason as the selection law of [§39.11.2](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2); reading one beat as a physical process needs separate grounds.

[Derivation and verification record](https://github.com/the-omega-institute/trureturing-books/issues/7381)
