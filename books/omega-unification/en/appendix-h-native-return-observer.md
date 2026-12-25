# Identifying a persistent tilt from signed returns of one native half-step chain

Follow one path of the [native half-step chain of H.7.1](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-epochs). At each exact return to the starting spinor, read the entire record of signed states and addresses so far. Can we identify the retained mark and distinguish persistence from the diagnostic that uses the source posterior at each step? **For every rational unit spinor, every full-support zero-occurrence prior and every finite positive gain, one infinite history almost surely distinguishes the laws and, under persistence, identifies exactly the effective tilt.** We take the prior, gain and resulting relative weights as calibrated. The preparations agree on one addressed edge and give the [same weak Haar limit](appendix-h-native-return-haar.md#thm-ou-apph-native-return-haar) for cumulative weak transport at returns. The first instructions of successive excursions retain the distinction.

For the original gate the [duration histogram is constant on each finite orbit](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-reflection-and-elapsed-time.md#L194-L217). The [clock identification argument for that gate](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-g-native-population-clock-calibration.md#L9-L61) uses independent, identically distributed durations given the mark and has a Hurwitz exception. A half step can change height. At $1$, triples differing in one, two or three signs give legal overlaps $5/6,2/3,1/2$, respectively, by the formula below. In the first case the successor has real part $5/6$, introducing a denominator factor of three. Here actual returns give repeated departures from the same row. Three legal overlaps test the curvature of that row, even at a Hurwitz starting point.

## 1. Experiment and main theorem

We follow the numbering of the original [experiment and theorem](https://github.com/the-omega-institute/trureturing-books/blob/8bbf63b089a513fe8d80913a1581bc54f1d073d3/books/omega-unification/en/appendix-h-native-return-observer.md#L7-L53) and [full proof](https://github.com/the-omega-institute/trureturing-books/blob/8bbf63b089a513fe8d80913a1581bc54f1d073d3/books/omega-unification/en/appendix-h-native-return-observer.md#L55-L285). Sections 2–4 identify the class drawn once by reading the first address of each excursion. Section 5 asks a different question. Can we recover the mixing weights if we know every probability in the law of the first excursion? Sections 6 and 7 examine the evidence in a finite record and the cost of waiting for returns.

Use Hamilton quaternions with $ij=k$, $x\cdot y=\operatorname{Re}(x\bar y)$, $Q=S^3\cap\mathbb Q^4$ and $\mathcal B=\{\pm i\pm j\pm k\}$ with independent signs. Keep all $64$ ordered addresses $a=(\alpha,b)\in\mathcal B^2$ separate, including those with coincident successors. Set

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\\
M_ax&=v_\alpha x\bar v_b=(3+\alpha)x(3-b)/12,\\
s_a(x)&=x\cdot M_ax=\frac{9+\alpha\cdot(xb\bar x)}{12}.
\end{aligned}
$$

Require $0<s_a(x)<1$ at each step individually. Starting at $q_0=q\in Q$, record $q_0,a_0,q_1,\ldots,a_{n-1},q_n$ with $q_{i+1}=M_{a_i}q_i$. Put

$$
\begin{aligned}
&\sigma_0=0,\qquad \sigma_{j+1}=\inf\{n>\sigma_j:q_n=q\},\\
&W_j=(a_{\sigma_{j-1}},\ldots,a_{\sigma_j-1})\quad(j\ge1).
\end{aligned}
$$

Use infinity for an empty infimum. Read an excursion on completion, counting no visit to $-q$ as a return. There is no reset at the boundary, and the record omits the mark.

Let $\mathcal O$ index all nontrivial zeta-zero occurrences, separating signs and keeping one slot per unit of analytic multiplicity. Classical RH [@thm-ou-ch03-imported-rh] supplies the form $1/2+i\gamma_\ell$. The [separate zero count and exclusion of a central zero in H.7.1](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-gauge-higgs-preparation.md#L56-L57) give countably infinitely many occurrences with $0<|\gamma_\ell|<\infty$ and unbounded absolute ordinates. Each bounded interval contains only finitely many distinct ordinates. Otherwise an accumulation point in its compact closure would also give a zero by continuity, contradicting isolation by the first nonzero term in the Taylor expansion there.

Fix $\sum_\ell p_\ell=1$, every $p_\ell>0$, $0<\kappa<\infty$ and $z_\ell=\kappa|\gamma_\ell|$. Use the H.7.1 height flow $L$, state marginal $\mu$ and two-margin scaling in §2 to calibrate the common relative weights $w$ and joint law $\Pi$. Write $\mathcal Z=\{z_\ell:\ell\in\mathcal O\}$ and reserve $\star$ for the diagnostic. On legal addresses the kernels are

$$
\begin{aligned}
K_z(x,a)&=\frac{w(s_a(x))s_a(x)^z}{D_z(x)},\\
D_z(x)&=\sum_{a\ {\rm legal}}w(s_a(x))s_a(x)^z,\\
K_\star(x,a)&=\frac{L(x,a)}{\mu(x)}.
\end{aligned}
$$

Forbidden addresses have probability zero. Let $P_c$ denote the observation law starting at $q$ and using $K_c$ throughout, for $c\in\mathcal C=\mathcal Z\cup\{\star\}$. The actual persistent law and the diagnostic kernel are given by

$$
\begin{aligned}
P_{\rm per}&=\sum_{\ell}\pi_q(\ell)P_{z_\ell},\\
\pi_x(\ell)&=\frac{\Pi(x,\ell)}{\mu(x)},\\
K_\star(x,a)&=\sum_\ell\pi_x(\ell)K_{z_\ell}(x,a).
\end{aligned}
$$

To compare laws write $P_\eta=\sum_{c\in\mathcal C}\eta_cP_c$ for any class probability vector $\eta$, with the calibration held fixed throughout. Actual persistence has $\eta_\star=0$ and $\eta_z=\sum_{z_\ell=z}\pi_q(\ell)$.

::: {.theorem #thm-ou-apph-native-return-observer title="Identifying the tilt and distinguishing the diagnostic at signed returns" status="written-proof" proof="pf-ou-apph-native-return-observer" repository="https://github.com/the-omega-institute/trureturing-books" source="Native signed-return observer theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2257"}

For all the above $q,p,\kappa$ the following hold.

1. Almost surely all return times are finite simultaneously. A common sequence of measurable decisions using the first $n$ completed excursions is eventually equal to $c$ almost surely under each $P_c$. Under persistence this gives $|\gamma_\ell|=z_\ell/\kappa$. Signs and multiplicity slots at the same absolute ordinate are indistinguishable. The diagnostic and actual persistent laws are mutually singular.
2. Two mixtures have the same full history law if and only if all class masses agree. Even equality of the **exact distributions of the first complete excursion** is equivalent to this condition. Total variation between infinite history laws equals total variation between their class probability vectors.
3. For a fixed finite number of instructions, a fixed finite number of completed excursions, or a common observation rule stopping almost surely in finite time, the respective record laws are mutually absolutely continuous across all these preparations. A single such record cannot certify a distinction between classes or preparations without error. Actual persistence and the diagnostic agree exactly on the first step from $q$ and differ by the second.
4. At fixed calibration and source, the binary decision between persistence and the diagnostic admits an exponential error bound in excursion count uniform over actual tilts. Identifying the particular class admits class-specific exponential bounds. For any fixed instruction budget or finite raw-time budget, different high tilts can give arbitrarily close record laws. Even a fixed positive number of complete excursions cannot guarantee a positive pairwise testing advantage uniformly over sources and tilts.
:::

::: {.proof #pf-ou-apph-native-return-observer}
**2. Proof of the main theorem, starting with the excursion law**

Since $b^2=-3$, we have $|v_b|=1$, $v_{-b}=\bar v_b$ and $v_b^2=(1+b)/2$. The rational bilateral formula preserves $Q$, and taking real parts gives the overlap formula above. Both imaginary vectors have length $\sqrt3$, so $1/2\le s\le1$. The strict guard excludes exactly $M_ax=x$, or $\alpha x=xb$, ruling out at most one $\alpha$ per $b$. Both $1/2$ and $2/3$ are legal. The inverse address $a^{-1}=(-\alpha,-b)$ preserves overlap. No additional guard from the original gate applies to two consecutive steps.

**Normalization.** Let $d$ be the least positive common denominator of $x$, $\nu_p$ the prime valuation, $m=\nu_3(d)$ and $d_0=d/(2^{\nu_2(d)}3^m)$. Act by $x\mapsto l x\bar r$ with Hurwitz units on both sides, the eight signed coordinate units and the sixteen units with coordinates $\pm1/2$. Write $h(x)=d_0 3^m$ for the minimum denominator on the orbit. Set

$$
\begin{aligned}
Z_0&=\sum_{x\in Q}h(x)^{-6},\\
\mu(x)&=h(x)^{-6}/Z_0,\\
c_0(x)&=\frac{d_0^{-6}}{(400/3)Z_0}.
\end{aligned}
$$

For legal $s=s_a(x)$ define

$$
\begin{aligned}
e&=\max(0,-\nu_3(s)),\\
F(s)&=
\begin{cases}
27^{-e}&e\ge1,\\
74/9&e=0,\ s\ne1/2,\\
148/9&s=1/2,
\end{cases}\\
L(x,a)&=c_0(x)F(s).
\end{aligned}
$$

Set forbidden edge masses directly to zero. The signed sphere and individual address guards are exactly those of [Appendix A of the return transport theorem](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-return-haar.md#L234-L266). It gives the stated height formula, $0<Z_0<\infty$ and $\sum_a L(x,a)=\mu(x)$. Both the step and its inverse have matrix entries in $\mathbb Z[1/6]$, so $d_0$ is constant along the edge and reversal preserves $L$. The [half-step class theorem](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-mark-tails.md#L305-L350) also shows that points with the same $d_0$ communicate. We need only recurrence at each point.

On the set $I$ of attained legal values let $r_s=\sum_{x,a:s_a(x)=s}L(x,a)$. The margins $r,p$ are strictly positive probabilities on countable sets and every entry $s^{z_\ell}$ is finite and positive. Thus [Appendix B of the return transport theorem](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-return-haar.md#L268-L286) gives the unique array

$$
\begin{aligned}
T_{s\ell}&=A_s B_\ell s^{z_\ell},\\
\sum_\ell T_{s\ell}&=r_s,\\
\sum_s T_{s\ell}&=p_\ell .
\end{aligned}
$$

The finite positive factors are unique up to reciprocal rescaling. Fix one $B_{\ell_0}=1$ and put $w(s)=F(s)A_s/r_s$, extending by one on $(0,1)\setminus I$ to obtain a Borel function. Every row sum $D_z$ for finite $z\ge0$ is finite and positive. On legal edges we have

$$
\begin{aligned}
E(x,a,\ell)&=L(x,a)T_{s\ell}/r_s=c_0(x)B_\ell w(s)s^{z_\ell},\\
\Pi(x,\ell)&=\sum_a E(x,a,\ell)=c_0(x)B_\ell D_{z_\ell}(x)>0,\\
\frac{F(s)}{w(s)}&=\sum_\ell B_\ell s^{z_\ell}.
\end{aligned} \tag{1}
$$

Summing over marks recovers $L$, and grouping edges by $s$ gives the mark mass $p_\ell$. Nonnegativity permits these rearrangements. Reversal preserves $E$ separately at each mark. Hence $K_{z_\ell}=E/\Pi$ and $K_\star$ have everywhere positive invariant probabilities $\Pi(\cdot,\ell)/p_\ell$ and $\mu$, respectively. The prescribed preparation draws the mark once from $p$ and starts according to that conditional invariant probability. Conditioning on $q$ gives the posterior in §1, while averaging one edge at its current source $x$ gives the other identity there. The diagnostic uses this average at every step, equivalently the zero-tilt row for $F$.

**Actual returns.** Use the observation sigma field generated by finite history cylinders, with $\mathcal F_n$ generated by the first $n$ instructions. Under a fixed kernel each legal word has probability the product of the corresponding row entries. One realization recursively subdivides the half-open interval $[0,1)$ in address order in these conditional proportions. Each $\sigma_j$ is a stopping time because $\mathcal F_n$ determines how many returns have occurred by step $n$. Prescribing the first $j$ complete excursions specifies the cylinder of their concatenation. Assign a missing symbol in case of infinite waiting. Excursions, lengths and initial addresses are therefore measurable. Conversely, on the event of infinitely many returns, concatenation recovers the entire history, since at most $n$ excursions determine the first $n$ instructions.

This is the forward process of [§2 on recurrence](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-return-haar.md#L104-L122) and [§5 on the excursion decomposition](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-return-haar.md#L202-L206) of the return transport theorem. For each fixed kernel the invariant probability gives $q$ positive mass, so starting from $q$ all $\sigma_j$ are finite simultaneously almost surely. Let $\mathcal W_q$ consist of the nonempty legal words returning to $q$ without an intermediate visit to $q$, and let $a_c(u)$ be the probability product along $u$. Then

$$
\begin{aligned}
&P_c(W_1=u_1,\ldots,W_n=u_n)=\prod_{j=1}^n a_c(u_j),\\
&\sum_{u\in\mathcal W_q} a_c(u)=1.
\end{aligned}
$$

Visits fix the concatenation boundaries, so independence and identical distribution include the random lengths. Mixing over $\eta$ preserves recurrence and gives a mixture of products for the joint probability. In particular put $\mathsf A_j=a_{\sigma_{j-1}}$ and $R_c=K_c(q,\cdot)$. Under $P_c$ the $\mathsf A_j$ are independent with common row $R_c$. Since the first excursion completes almost surely, reading its first address introduces no length bias.

**3. Three overlaps separate all conditional rows**

Take any $x\in Q$, fix $b$ and write $u=xb\bar x$. The rational vector $u$ has length $\sqrt3$ and thus at least two nonzero coordinates. Write $t_1,\ldots,t_r$ for their absolute values and $S=\sum_i t_i$. Start with signs opposite to all nonzero coordinates and flip them in succession. The values of $\alpha\cdot u$ include the strictly increasing list

$$
-S,\quad -S+2t_1,\quad\ldots,\quad S .
$$

For $r=2$ we have $S\le\sqrt6<3$, so all three entries are legal. For $r=3$ we have $S\le3$, so at most the last of the four entries is excluded. Thus every row has three addresses $a_i$ with legal overlaps $s_1<s_2<s_3$. For any such choice and a row $R$ positive on legal addresses put $x_i=\log s_i$ and $y_i=\log(R(a_i)/w(s_i))$.

For $R=K_z(x,\cdot)$ we have $y_i=z x_i-\log D_z(x)$, so a two-point slope gives $z$ uniquely. For $R=K_\star(x,\cdot)$, (1) gives $y_i$ as $\log G_i$ plus a common constant, where $G_i=\sum_\ell B_\ell s_i^{z_\ell}$ is finite and positive. Choose $0<\theta<1$ such that $x_2=(1-\theta)x_1+\theta x_3$. Normalizing the terms by $h_{i\ell}=B_\ell s_i^{z_\ell}/G_i$ gives

$$
\begin{aligned}
\frac{G_2}{G_1^{1-\theta}G_3^\theta}
&=\sum_\ell h_{1\ell}^{1-\theta}h_{3\ell}^{\theta}\\
&<\sum_\ell\big((1-\theta)h_{1\ell}+\theta h_{3\ell}\big)=1.
\end{aligned} \tag{2}
$$

Equality in the termwise weighted arithmetic-geometric mean inequality would require the two probability vectors to agree at every entry, making $(s_3/s_1)^{z_\ell}$ constant in $\ell$. There are infinitely many actual tilts, so at least one term is strict and the countable sum stays strict. The middle reading in the diagnostic lies strictly below the chord. This argument requires no differentiation of an infinite series. With a single tilt, equality would hold in (2) and the diagnostic would coincide with that conditional kernel.

In particular a mixture charging different classes already has dependence between initial addresses of excursions. For some address $a$ the value $R_c(a)$ varies over the charged classes. The indicators of choosing $a$ at the starts of two successive excursions then have covariance $\operatorname{Var}_\eta R_c(a)>0$. Mixing separately at each return would lose this term.

**4. From initial addresses to full histories**

Compare rows in the supremum norm. Let $R_\infty$ be uniform on all addresses attaining the largest legal overlap at $q$. Dividing each term of $D_z(q)$ by this largest overlap raised to power $z$ shows that $R_z\to R_\infty$ as $z\to\infty$. Tied addresses retain equal weights because their overlaps agree. By §3 some legal addresses have zero mass under $R_\infty$, whereas all actual rows are positive on every legal address. Since $\mathcal Z$ is finite in bounded intervals,

$$
\mathcal R=\{R_c:c\in\mathcal C\}\cup\{R_\infty\}
$$

is a countable compact set in which each actual row is isolated. Indeed any sequence of distinct tilts has a subsequence tending to infinity, with $R_\infty$ the only possible accumulation row. Thus

$$
d_c=\inf_{R\in\mathcal R\setminus\{R_c\}}\|R-R_c\|_\infty>0
\qquad(c\in\mathcal C).
$$

In particular $d_\star$ separates the diagnostic from all tilted rows at once. The infinite parameter serves only for comparison.

Put $\widehat R_n(a)=n^{-1}\sum_{j=1}^n\mathbf1_{\{\mathsf A_j=a\}}$. Choose a nearest row in $\mathcal R$, taking the first minimizer in a fixed enumeration. If $R_\infty$ is selected, output some preassigned actual tilt class. Compactness gives attainment and the finite frequency table makes the decision measurable. If $\|\widehat R_n-R_c\|_\infty<d_c/2$, the triangle inequality guarantees a unique correct choice. For the binary decision report the diagnostic when $\|\widehat R_n-R_\star\|_\infty<d_\star/2$ and persistence otherwise. For every class, distance strictly below $d_\star/2$ from the true row suffices for a correct binary decision.

Under $P_c$ the centered indicator $X$ of each address has mean zero and lies in $[-1,1]$. Bounding the exponential by the chord between the endpoints gives $\mathbb E e^{tX}\le\cosh t\le e^{t^2/2}$, the last inequality following termwise from $(2k)!\ge2^k k!$. Multiply the bounds for $n$ independent factors, apply the exponential Markov inequality to both signs of the sum with $t=u>0$, and take a union over $64$ addresses. This gives

$$
P_c(\|\widehat R_n-R_c\|_\infty\ge u)\le128 e^{-nu^2/2}.
\tag{3}
$$

Both error probabilities are at most $\min(1,128e^{-nd^2/8})$, using $d_c$ for specific class identification and $d_\star$ for the binary test. The constants depend on the source and calibration. For each positive rational $u$, the probability of any such deviation from $N$ onward is bounded by the series tail in (3), which tends to zero. Taking a countable intersection gives $\widehat R_n\to R_c$ almost surely and eventual correctness of both decisions.

The sets $\mathcal H_c=\{\text{all returns completed and }\widehat R_n\to R_c\}$ are measurable and pairwise disjoint. We have $P_b(\mathcal H_c)=\mathbf1_{\{b=c\}}$, hence $P_\eta(\mathcal H_c)=\eta_c$. This defines a class reading on infinite histories, with an arbitrary value on the remaining null set. Under actual persistence it recovers the class drawn once, almost surely, by summing the zero conditional failure probabilities. The finite-sample error for class identification also tends to zero. On each finite class set take the limit termwise, bound the rest by the mass outside the set, then exhaust the classes. The binary bound can be averaged directly.

Define total variation by the supremum of absolute probability differences over events. For any event the difference of mixture probabilities is bounded above by $\sum_{\eta_c>\xi_c}(\eta_c-\xi_c)$, with the same bound in reverse. The union of the corresponding $\mathcal H_c$ attains it. Thus

$$
\|P_\eta-P_\xi\|_{\rm TV}=\frac12\sum_c|\eta_c-\xi_c|.
\tag{4}
$$

More generally $P_\eta\ll P_\xi$ exactly when every class charged by $\eta$ is charged by $\xi$, and the laws are mutually singular exactly when the sets of charged classes are disjoint. These assertions follow from the $\mathcal H_c$ and the presence or absence of a common positive component. In particular $P_{\rm per}$ and $P_\star$ are mutually singular, while each $P_z$ is a positive component of $P_{\rm per}$. One realization cannot distinguish that component without error from a mixture containing it. Take as a test event that the decision based on $n$ excursions falls in $\{c:\eta_c>\xi_c\}$. The finite-set and tail argument above gives convergence of the probability difference to (4). The records are nested functions of the full history, so their total variation distances increase monotonically to (4).

**5. What the law of one complete excursion determines**

Here we are given **all probabilities** of $W_1$. To recover an arbitrary $\eta$ from them we use edges that can be traversed repeatedly before the first return to $q$.

Take any legal address $a$ from $q$ to $x\ne q$. Fix $b\in\mathcal B$ and divide the eight left addresses into four pairs $\{\alpha,-\alpha\}$. Write $u=xb\bar x$. At most one pair has $|\alpha\cdot u|=3$, since this requires $u=\pm\alpha$. At most one pair has $\alpha\cdot u=0$. Otherwise, after reversing all signs of one triple if necessary, two triples perpendicular to $u$ would differ in just one position. Subtracting shows that this coordinate of $u$ vanishes. Its other two coordinates would have equal absolute values, with squares $3/2$, impossible for rationals. Also $\alpha\mapsto v_\alpha x\bar v_b$ is injective, so at most one pair has a step reaching $q$. Choose a remaining pair and put

$$
\begin{aligned}
b_\pm&=(\pm\alpha,b),\\
y_\pm&=M_{b_\pm}x,\\
s_\pm&=s_{b_\pm}(x).
\end{aligned}
$$

Each step is legal, $s_+\ne s_-$ and $y_\pm\ne q$. Let $V_\pm$ be the two-letter word following $b_\pm$ from $x$ and immediately returning to $x$ by the inverse address. Write

$$
\begin{aligned}
r_c^\pm&=K_c(x,b_\pm)K_c(y_\pm,b_\pm^{-1}),\\
r_c&=(r_c^+,r_c^-).
\end{aligned}
$$

The successors satisfy $y_-=v_{-\alpha}^2y_+=(1-\alpha)y_+/2$. Conjugation $u'\mapsto h u'\bar h$ by $h=(1-\alpha)/2$ acts on imaginary coordinates by a signed permutation. Indeed, writing $h=(1+d)/2$, $d=-\alpha$, expansion gives $(-u'+d(d\cdot u')+d\times u')/2$ on imaginary vectors. The matrix has zero diagonal, its other entries are $0,\pm1$, and it preserves length, proving the assertion. Conjugating each left address in the same way and leaving the right address fixed therefore matches the overlaps at $y_+$ and $y_-$ one by one, preserving the guard and multiplicities. Hence $D_z(y_+)=D_z(y_-)$. Equality of overlaps on reversal now gives

$$
\frac{r_z^+}{r_z^-}
=\left(\frac{w(s_+)}{w(s_-)}\right)^2
\left(\frac{s_+}{s_-}\right)^{2z}.
\tag{5}
$$

Thus $r_z$ is injective in the actual tilt. Even if $r_\star$ coincides with some $r_z$, the final address below separates the two.

For any $i,j\ge0$ and legal address $d$ at $x$, consider the probability that $W_1$ starts with $a V_+^i V_-^j d$, allowing completion exactly at $d$. There is no earlier return to $q$, and the first excursion completes almost surely. Summing over all complete words with this prefix gives

$$
\sum_c \eta_c K_c(q,a)(r_c^+)^i(r_c^-)^j K_c(x,d).
\tag{6}
$$

As $i,j$ vary, (6) gives the weighted sums of all monomials and hence of every polynomial in $r_c$. For a candidate $r\in[0,1]^2$ use the polynomials $(1-\|v-r\|_2^2/2)^N$, bounded between zero and one on this square and tending pointwise to $\mathbf1_{\{r\}}(v)$. Taking limits first on finite class sets and bounding tails by the remaining $\eta$ mass, we see that (6) determines the vector

$$
\sum_{c:r_c=r}\eta_c K_c(q,a)K_c(x,\cdot).
$$

By (5) at most two classes can contribute. If there are two, §3 gives distinct probability rows, and normalization to sum one makes them linearly independent. Thus their coefficients are unique. Dividing by the positive $K_c(q,a)$ recovers each $\eta_c$. Conversely the class weights determine the excursion law. This inference used a family of prefix probabilities of unbounded lengths.

In contrast a fixed instruction length $N$ gives only finitely many possible records, say $m$. The record probability vectors of $m+1$ different tilt classes are linearly dependent. Summing all coordinates of a dependence shows that the coefficients sum to zero. Separating the positive and negative parts and normalizing by their common positive mass gives two different class mixtures agreeing exactly at this length. This varies the comparison weights $\eta$ with all kernels fixed.

**6. Finite records, prediction and mark masses**

Each finite legal word has positive probability under every fixed kernel, as does each finite tuple of complete excursions. A fixed instruction count allows only finitely many records. A fixed positive excursion count allows countably infinitely many, since the detours of §5 can be repeated arbitrarily often before finally returning to $q$ by $a^{-1}$. For a common stopping time $T$ in $(\mathcal F_n)$, the event $\{T=n\}$ is a union of length-$n$ cylinders. Each stopping prefix triggers the same decision with positive probability under every kernel, including the case $T=0$. Thus the subprobabilities of records stopped at finite times are mutually absolutely continuous. When stopping is almost surely finite under each law, this gives equivalence of the entire stopped record laws and of their images under any common measurable reading. Nontermination, if allowed, requires separate treatment. In particular any two such finite record laws have total variation strictly below one. They share a positive atom, so a probability difference is at most one minus the smaller of its two masses.

**The first two steps.** Both persistence and the diagnostic have first row $R_\star$. For any legal $a:q\to x$ set $f_\ell=K_{z_\ell}(x,a^{-1})$. Reversal at each mark gives

$$
\begin{aligned}
&P_{\rm per}(a,a^{-1})-P_\star(a,a^{-1})\\
&\qquad=\frac{\mu(x)}{\mu(q)}\operatorname{Var}_{\pi_x}(f_\ell)>0.
\end{aligned} \tag{7}
$$

The arguments on the left denote the first two instructions. Indeed the joint probability of the first step and mark is $\mu(x)\pi_x(\ell)f_\ell/\mu(q)$, while the diagnostic uses the posterior average of $f$ on the second step. If the inverse address has less than maximal overlap at $x$, its probability tends to zero as $z\to\infty$ but is always positive. If maximal, divide by that overlap raised to power $z$. At least one term in the denominator strictly decreases and the rest are nonincreasing, so the probability strictly increases. Unbounded support and the strictly positive posterior give strictly positive variance. Thus fixed instruction records differ in law from length two onward, and the first excursion already contains this distinction. By §3 each $P_z$ differs already on the first step from both of these laws and from every other tilt class.

**Posterior.** For any stopping prefix $u$ write $g_c(u)$ for the kernel product along it. The persistent mark posterior is

$$
\frac{\pi_q(\ell)g_{z_\ell}(u)}
{\sum_j\pi_q(j)g_{z_j}(u)} .
\tag{8}
$$

The denominator is positive and at most one. Given a common $z$, the identity $p_\ell=B_\ell\sum_s A_s s^z$ and (1) give conditional masses $p_\ell/\sum_{j:z_j=z}p_j$ within the class at all times. The entire history has the same law for every label in that class, so even an infinite record preserves these proportions. Opposite signs need not have equal masses. Redistributing prior mass positively within classes while keeping class totals fixed simply multiplies each corresponding $B_\ell$ by the new-to-old mass ratio. Both required margins hold with $A_s$ unchanged. Restoring the normalization can only rescale $w$ by a common factor. Class posteriors and the unmarked law stay unchanged.

After any finite record, continue from the current state with the same kernel conditional on the class. Class weights are obtained by aggregating (8), or in a general mixture are proportional to $\eta_c g_c(u)$. At the same current state, equality of all future observation laws is equivalent to equality of the updated class weights by §4 applied to that state. The future record itself locates returns to this state.

In fact the class posterior along one path almost surely concentrates on the true class. Fix $\eta_c>0$ and let $H_n$ denote the event of deciding $c$ by §4 upon completing excursion $n$. Under $P_c$ the events $H_n$ eventually hold, and $\sum_{b\ne c}\eta_b P_b(H_n)\to0$ by classwise convergence and the tail mass bound. Given $\epsilon>0$, on $H_n$ look for the first instruction epoch at or after $\sigma_n$ with posterior mass outside $c$ at least $\epsilon$. Let $J_n$ denote the event that this search stops in finite time. Summing over disjoint stopping prefixes and using the class version of (8) gives

$$
\begin{aligned}
\epsilon\eta_c P_c(J_n)
&\le\epsilon P_\eta(J_n)\\
&\le\sum_{b\ne c}\eta_b P_b(J_n)\\
&\le\sum_{b\ne c}\eta_b P_b(H_n)\longrightarrow0 .
\end{aligned}
$$

If such deviations occur infinitely often under $P_c$ and $H_n$ eventually holds, then all sufficiently late $J_n$ occur, an event of probability at most $\liminf_n P_c(J_n)=0$. Take the countable intersection of the almost-sure conclusions over positive rational $\epsilon$ and sum over the true class. This proves concentration. Under persistence (8) preserves the within-class proportions. Thus the total variation distance of the occurrence posterior from the stated conditional distribution within the true class equals the posterior mass outside that class and tends to zero.

**7. Return count, instruction budgets and raw time**

Use the [half-step raw clock](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-mark-tails.md#L14-L25) with $\tau=-\log s$ and write $S_N$ for elapsed time over the first $N$ instructions. Each step has $0<\tau\le\log2$. Each excursion begins with duration at least $-\log\max_{a\ {\rm legal}}s_a(q)>0$, so infinitely many returns consume infinite time. By §5 the same pair of positive-duration steps can be inserted arbitrarily often. Neither the instruction count nor the duration of the first excursion has a deterministic finite upper bound.

**Waiting costs.** For a fixed kernel use the invariant probability $\lambda$ of §2. Under a stationary start, partition visits to $q$ up through $N$ according to the last visit time $N-k$. Disjointness gives

$$
\lambda(q)\sum_{k=0}^{N}P_c(\sigma_1>k)\le1.
$$

Indeed the summand including the factor $\lambda(q)$ is the probability of being at $q$ then and avoiding $q$ for the next $k$ steps. Let $N$ increase and express the integer length as the sum of its tail indicators. Identical excursion length distributions give $\mathbb E_c\sigma_n\le n/\lambda(q)$. For the diagnostic take $\lambda=\mu$. Under actual persistence averaging with $\pi_q$ gives the same upper bound $n/\mu(q)$ because

$$
\sum_\ell\pi_q(\ell)\frac{p_\ell}{\Pi(q,\ell)}=\frac1{\mu(q)}.
$$

Thus with an instruction budget $N>0$, use the first $n$ excursions and give an arbitrary decision if they are incomplete. Add $n/(N\lambda(q))$ to the corresponding error bound of §4, using the mixture error bound and $\lambda=\mu$ for actual persistence. With raw-time budget $T>0$, count completion exactly on the boundary and use $S_{\sigma_n}\le\sigma_n\log2$ to obtain the additive term $n\log2/(T\lambda(q))$. Both follow from Markov's inequality. Consistency follows by taking $n$ tending to infinity and of smaller order than the budget. On any path with infinitely many returns and eventually correct decisions, using all excursions completed within the budget also yields eventual correctness since the completed count tends to infinity.

**High tilts.** For any fixed $q$ and finite $N$ there are only finitely many reachable prefixes. In each row as $z\to\infty$ the limit is uniform among addresses with largest legal overlap. Each finite product converges, giving convergence in total variation of length-$N$ laws. Given $\epsilon>0$, two distinct actual high tilts therefore have laws at distance below $\epsilon$. Equal-prior binary testing success is at most $(1+\epsilon)/2$. Indeed, deciding for the first law on $A$ gives success $(1+P(A)-P'(A))/2$, and one can average over independent randomization.

Even if we allow reading the instruction crossing a fixed raw-time budget, a sufficiently long deterministic finite prefix suffices at fixed $q,T$. To see this, suppose an infinite legal history had finite total duration. Then $s\to1$, giving step lengths $\|q_{j+1}-q_j\|=\sqrt{2(1-s)}\to0$. Take an accumulation point $x$ on the compact sphere. The finitely many addresses moving $x$ have displacements bounded below by a common positive number in some open ball about $x$. If there are none, take any such ball. After entering the ball sufficiently late, the path can use only addresses fixing $x$, since these orthogonal transformations preserve distance to $x$ and keep the path inside. The constant distance must be zero for $x$ to be an accumulation point. This contradicts the strict guard. If prefixes lasting at most $T$ could be arbitrarily long, finite branching would let us choose recursively a branch still admitting arbitrarily long such extensions. That would give the impossible infinite path. Thus the number of steps within budget is bounded, and one more step suffices. The preceding indistinguishability bound passes to any such budget reading as a function of a finite prefix.

**Fixed excursion count requires a separate argument.** We exhibit a fixed rational source at which complete records of any fixed finite number of excursions have the same high-tilt obstruction. Fix $b\in\mathcal B$ and put $M=M_{(b,b)}$. This conjugation rotates the imaginary part through $\pi/3$ about $b$ and fixes the scalar part. Indeed $v_b=\cos(\pi/6)+(b/\sqrt3)\sin(\pi/6)$, and expanding the conjugation preserves the axial component and sends a perpendicular component $w'$ to $w'\cos(\pi/3)+(b/\sqrt3)\times w'\sin(\pi/3)$.

On the real unit circle $x(t)=\cos t+(b/\sqrt3)\sin t$ choose $x_*$ fixed by exactly the addresses $(b,b),(-b,-b)$. For a right vector $\pm b$ the left vector must be identical. Any other right vector has a nonzero perpendicular component, so rotation through $2t$ carries it to any given left vector only finitely often in a period. Avoid these finitely many parameters. Every other address has overlap strictly less than one at $x_*$. By continuity, sufficiently near $x_*$ the two equal overlaps for $M,M^{-1}$ strictly exceed all others, with equality between these two by orthogonality.

Take a rational unit point $q$ off that circle in a small ball centered at $x_*$ in this neighborhood. Such points exist since $(1-|u|^2,2u)/(1+|u|^2)$ parametrizes the sphere minus one point by $\mathbb R^3$, with inverse the imaginary part divided by one plus the scalar part, and rational parameters are dense. All $M^j q$ stay in the ball because $M$ fixes its center. There are exactly six such points since the perpendicular component is nonzero. Both maximizing addresses are legal at all six. Thus the limiting choice walks in either direction with equal probability on the six-cycle. Six forward moves from any point guarantee a visit to $q$ at a positive time, so the conditional probability of avoidance per block is at most $1-2^{-6}$. Starting at any given block, the probability of avoiding $q$ for $m$ blocks is therefore at most $(1-2^{-6})^m$. Let $m\to\infty$ and take a countable union over starting blocks to see that the event of only finitely many returns has probability zero.

For a fixed excursion count, each specified tuple of complete words has probability given by a finite product converging to its probability under this comparison process. The limit has total mass one on the countable set of tuples. Take a finite set with limiting mass at least $1-\epsilon$. Inside it we have termwise convergence, and outside it the upper limit of the sum of both masses is at most $2\epsilon$. This gives total variation convergence, so distinct sufficiently high actual tilt classes can again be arbitrarily close. This example excludes a uniform advantage across sources without requiring recurrence of the limiting choice at every source. This completes the proof of the main theorem.
:::

## 8. Calibration and physical scope

The proof uses exact instruction records, signed equality tests and the relative weights determined by the given $p,\kappa$. The slope reading uses weight ratios, and conversion to absolute ordinate also uses the gain. With the weight calibration relaxed, replacing $z,w(s)$ jointly by $z+t,w(s)s^{-t}$ in the conditional row formula preserves every probability whenever the new parameters remain admissible. This algebraic identity does not establish the existence of another H.7.1 zero preparation. The decisions are mathematical constructions using exact probabilities. Instrument performance, finite-precision computation and conversion to physical time require separate justification.

With weights fixed, sending the tilt to infinity selects the largest legal overlap in each row. With equal counts and recalibration at every height cutoff, $T\kappa_T\to\infty$ lets the rank select one overlap for the whole history. [It can even be $1/2$](appendix-h-native-zero-counting-limit.md#ou-native-zero-cycle). Missing legal slots separate this limit from every finite limiting product. To [compare two finite limiting products](appendix-h-native-zero-counting-limit.md#ou-native-zero-identification), recover the empirical rows simultaneously over the entire legal orbit. If the rows agree, the exponential growth rates of the two transforms in (10) force equal widths of the tilt supports. Each width is the limiting product itself. Signs and multiplicity slots at the same height remain indistinguishable within a calibration.

The empirical row of one persistent path converges to the row of the drawn class. It cannot stand in for [the independent preparations of §15.2](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L58-L70) to measure a population frequency of matter responses, and it gives no physical principle selecting a prior, gain or joint weights. This is a written proof within the specified model, with no new kernel verification claimed. The [four requirements of H.7.6](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-gauge-higgs-preparation.md#L560-L564) remain at **4/4 MODEL witnesses and 0/4 first-principles derivations**.

1. A common action must determine gauge and heavy-threshold matching, the absolute scale, the Higgs mass and the electroweak hierarchy without post-hoc fitting.
2. It must select exactly three chiral generations and yield a strictly local, gauge-invariant, doubler-free interacting four-dimensional measure.
3. Transferable flavor dynamics in the same vacuum must explain heavy-sector feedback, lepton and neutrino mixing and the ultraviolet dimension-six coefficients protecting the proton.
4. The Lorentzian limit must give massless spin two, Newton normalization and a noncircular derivation of a small positive cosmological constant with the electroweak potential and cutoff dependence under control.
