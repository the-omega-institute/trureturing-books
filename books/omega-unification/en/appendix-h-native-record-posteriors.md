# Posteriors and Raw Time in Complete Native Address Records

A single snapshot can hide the zero height, while two timed snapshots change its posterior. The mechanism is concrete: shortest instructions cycle inside one detector cell of three rays; slower instructions carry the record out of that cell. Waiting for a visible change therefore spends most heavily on the source components where change is hardest to see. We first express this selection effect as a likelihood for the complete record, then compare reflection that retains the record with an observation of bounded duration.

Auric and Lexa give the deductions below from the definitions and complete written proofs in this section. The native model, its conditional sampling and preparation, and its ideal reading contracts remain explicit premises. Every new result is conditional written mathematics, with no additional Lean verification or proof of physical realization. The [epoch posterior](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail) and [prediction state at a random cut](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction) concern coarser records. Here we retain both pending selections, the age, and the literal addresses.

## One source clock and all sixty-four addresses {#ou-native-record-model}

Use quaternion multiplication $(a+v)(b+w)=ab-v\cdot w+aw+bv+v\times w$ and inner product $\langle q,p\rangle=\operatorname{Re}(\bar q p)$. Fix one rational $0<h\le1/100$ and put

$$
D=1+14h^2,\qquad a=\frac{1-14h^2}{D},\qquad
\lambda=\frac{2h}{D},\qquad q_h=a+\lambda(i+2j+3k).
$$

Then $a^2+14\lambda^2=1$ and $a>6\lambda>0$. Let $H$ be the twenty-four Hurwitz units: the eight coordinate units and sixteen $(\pm1\pm i\pm j\pm k)/2$. Let $S$ consist of its eight units with real part $1/2$. Each address $b=(A,B)\in S^2$ retains its own position and multiplicity, and acts by

$$
T_bq=Aq\bar B,\qquad b^\dagger=(\bar A,\bar B),\qquad
u_b(q)=\langle q,T_bq\rangle.
$$

Define $\tau_b(q)=-\log u_b(q)$ only under the strict signed guard $0<u_b(q)<1$. Taking an absolute value does not admit a negative overlap. The complete signed carrier $O_h^{\rm s}=\{Lq_h\bar R:L,R\in H\}$ has $288$ states, and its antipodal quotient has $144$ rays. Retain the original [full acute reachability](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits) contract: all legal edges form a connected graph, with the full four coordinates available at intermediate states.

To see the carrier size, put $n=(1,2,3)$ and $\eta=\|q_h-1\|<8h\le2/25$. If $Lq_h\bar R=\epsilon q_h$, then $\|L-\epsilon R\|\le2\eta<1$. Distinct Hurwitz units are at distance at least one, so $L=\epsilon R$. Hurwitz conjugation acts on imaginary coordinates by even sign changes and cyclic permutations; only the identity fixes $n$. Thus the signed stabilizer consists of the common central signs, giving both orbit sizes above.

The four largest legal overlaps and their durations are

$$
\begin{aligned}
u_j&=1-\frac{c_jh^2}{D^2},& (c_1,c_2,c_3,c_4)&=(12,52,76,84),\\
d_j&=-\log u_j,&\delta&=d_1,\qquad\Delta=d_2-d_1>0.
\end{aligned}
$$

Each layer has exactly two literal addresses. Indeed, writing $A_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$ gives

$$
u_{(A_\alpha,A_\alpha)}(q_h)
=1-\frac{[84-2(\alpha\cdot n)^2]h^2}{D^2}.
$$

The values of $|\alpha\cdot n|$ are $6,4,2,0$, each twice. Unequal left and right factors have overlap at most $1/2$ at $q=1$, and moving to $q_h$ changes it by at most $2\eta$. It is therefore below $33/50<u_4$. Consequently $\delta$ is the shortest roof throughout the orbit. At fixed $h$, the finite legal roof set also has a maximum $L=L_h<\infty$. We take no limit $h\downarrow0$ and assert no uniform positive floor over that limit.

The source alphabet $\Xi$ contains both signs of every nontrivial-zero ordinate and every multiplicity copy. Reflection $R$ pairs copies with $\gamma_{R\xi}=-\gamma_\xi$. Use the complete original shifted law

$$
\rho_\xi=\frac{a_0}{Z_{a_0}(u_0)[a_0^2+(\gamma_\xi-u_0)^2]},\qquad
Z_{a_0}(u_0)=\sum_{\xi\in\Xi}\frac{a_0}{a_0^2+(\gamma_\xi-u_0)^2},
$$

where $a_0>0$ and $u_0\in\mathbb R$. [Zero counting with multiplicity](appendix-c-effective-zero-occurrence-sampling.md) gives $0<Z_{a_0}(u_0)<\infty$ and unbounded supported heights; there is no cutoff or renormalization. The [frozen classical RH theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) is used here only to write actual zeros as $1/2+i\gamma$. Finiteness of zeros on compact sets and $\zeta(1/2)\ne0$ separately give an attained positive minimum absolute height $\gamma_*$. These analytic inputs and the probability model have distinct roles.

Draw $\Xi$ once for the entire two-sided path. The original gain and conditional address law P7 are

$$
\begin{aligned}
\kappa_h&=\frac{\log(1/\delta)}{\gamma_*\Delta},\qquad s_\xi=\kappa_h|\gamma_\xi|,\\
Z(s)&=\sum_{b\text{ legal at }q}e^{-s\tau_b(q)},\qquad
K_\xi(q,b)=\frac{e^{-s_\xi\tau_b(q)}}{Z(s_\xi)}
\quad(b\text{ legal}).
\end{aligned}
$$

Illegal addresses have probability zero. Every new selection obeys this law conditional on the same $\Xi$ and the entire past. The raw duration remains $\tau_b$: the gain enters P7 alone and does not multiply the raw clock by $s_\xi$.

For $gq=Lq\bar R$, the map $b=(A,B)\mapsto\theta_gb=(LA\bar L,RB\bar R)$ permutes all addresses and satisfies $u_{\theta_gb}(gq)=u_b(q)$. The geometric multiset of legal raw roofs is therefore fixed by $h$, independently of $\Xi$ and the native state $q$. For each fixed $\Xi$, the $K_\xi$-weighted roof distribution, $Z(s_\xi)$, and $m(s_\xi)$ are likewise independent of $q$, but retain their absolute-height dependence. Inverse addresses preserve overlaps, giving uniform signed epoch mass $1/288$. The useful finite sums are

$$
B(s)=\sum_{b\text{ legal at }q_h}e^{-s(\tau_b-\delta)},\qquad
V(s)=\sum_{b\text{ legal at }q_h}\tau_b e^{-s(\tau_b-\delta)},\qquad
m(s)=\frac{V(s)}{B(s)}.
$$

Hence $Z(s)=e^{-s\delta}B(s)$ and $m(s_\xi)$ is this source's own mean roof. Every legal address remains in the sums. We have $B(s)\to2$, $V(s)\to2\delta$, and $\delta\le m(s)\le L$. Slower legal edges exist, so $B,V$ decrease strictly; differentiation of the finite sums gives $m'(s)=-\operatorname{Var}_{K_s}(\tau)<0$.

The original stationary cut P8 normalizes each component separately. For the stationary epoch law $Q_\xi$,

$$
P_\xi(F)=\frac1{m(s_\xi)}\mathbb E_{Q_\xi}\int_0^{\tau_0}F(\sigma_A\omega)\,dA,
\qquad P(d\xi,d\omega)=\rho_\xi P_\xi(d\omega).
$$

Specifically, the initial source $q$, pending address $b_0$, and actual age $A$ have density

$$
P_\xi(q,b_0,A\in dA)=\frac{K_\xi(q,b_0)}{288m(s_\xi)}\,dA,
\qquad 0\le A<\tau_{b_0}(q).
$$

The edge probability already has length bias $K_\xi\tau_{b_0}/(288m)$. Conditional on the edge, age is uniform and the residual is $\tau_{b_0}-A$. A pooled mean cannot replace the individual $m(s_\xi)$ here.

## What does recording an unfinished edge mean? {#ou-native-record-density-section}

On $[0,T]$, let $b_0,\ldots,b_{N-1}$ be exactly the edges already selected, including the initial and terminal pending edges. With no completion they are the same edge and $N=1$. Write $q_{j+1}=T_{b_j}q_j$, $\tau_j=\tau_{b_j}(q_j)$, and put

$$
t_0=-A,\qquad t_j=-A+\sum_{i=0}^{j-1}\tau_i\quad(j\ge1).
$$

Compatibility $\mathcal C_T$ requires every strict guard, $0\le A<\tau_0$, and $t_{N-1}\le T<t_N$. The source holds $q_j$ on $[t_j,t_{j+1})$, using the new source at equality. The terminal age is $T-t_{N-1}$. From the old residual to the last selection, the record retains every completion, failure branch, and actual clock reading.

The complete record $\mathcal H$ also retains every full four-coordinate body exposure, the original old49 labels, the prescribed ordered tie decisions, and every instrument outcome. Repeated exposures at one time multiply functions of one label before averaging; they do not supply new sources. Here “complete” refers to the declared native and instrument record algebra. The original immutable source block $\Xi$ is separately retained and does not silently become an accessible tag.

The reference measure is the product of counting measure on finite signed-state/address strings, Lebesgue measure $dA$ for initial age, and the declared common dominating measure for auxiliary outcomes. Completion times and body readings are deterministic images of these coordinates, with no extra independent time density. Given the native path, write the auxiliary outcome density as $J_\xi(\mathcal H)$, normalized over all outcomes. Only a common preparation, control, and conditional instrument kernel with no remaining dependence on the source label allows one to write a common $J(\mathcal H)$.

::: {.theorem #thm-ou-native-record-density title="Complete native record density and short/slow posteriors" status="written-proof" proof="pf-ou-native-record-density" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix H, native record density and posterior" request="https://github.com/the-omega-institute/trureturing-requests/issues/2019"}
In the fixed-$h$, full-source P7/P8 model above, the finite-record density relative to the declared reference measure and its posterior are

$$
\begin{aligned}
E(\mathcal H)&=\sum_{j=0}^{N-1}(\tau_j-\delta)\ge0,\\
\ell_\xi(\mathcal H)&=
\frac{\mathbf1_{\mathcal C_T}J_\xi(\mathcal H)e^{-s_\xi E(\mathcal H)}}
{288m(s_\xi)B(s_\xi)^N},\\
\pi_{\mathcal H}(\xi)&=
\frac{\rho_\xi\ell_\xi(\mathcal H)}{\sum_\zeta\rho_\zeta\ell_\zeta(\mathcal H)}.
\end{aligned}
$$

The posterior is defined where the mixture density is positive and finite, hence almost everywhere. If $J_\xi=J>0$, every source occurrence has positive posterior mass. Put $s_*=\kappa_h\gamma_*$. The largest uniform lower bound of this posterior relative to the original prior is

$$
U(\mathcal H):=\inf_\xi\frac{\pi_{\mathcal H}(\xi)}{\rho_\xi}
=\begin{cases}
\ell_*(\mathcal H)/\sum_\xi\rho_\xi\ell_\xi(\mathcal H)>0,&E(\mathcal H)=0,\\
0,&E(\mathcal H)>0,
\end{cases}
$$

where $\ell_*$ is the same expression evaluated at $s_*$. Two actually supported events in the same deterministic window below realize this dichotomy.
:::

::: {.proof #pf-ou-native-record-density}
Start with one P8 density and multiply only the $N-1$ later P7 selections:

$$
\ell_\xi=\frac{\mathbf1_{\mathcal C_T}J_\xi}{288m(s_\xi)}
\prod_{j=0}^{N-1}\frac{e^{-s_\xi\tau_j}}{Z(s_\xi)}.
$$

The initial pending edge was already selected in P8; its completion does not sample it again. The terminal edge contributes a factor because it has been selected and recorded, even though unfinished. Substituting $Z=e^{-s\delta}B$ gives the density. Componentwise phase integration and successive conditional normalization make its integral one; Bayes' formula gives the posterior. The positive fixed-$h$ floor $\delta$ ensures finitely many completions on a finite window. A countable probability mixture has finite density almost everywhere. Exact age is described by a density, without a claim of positive probability at a single age.

On a compatible record with $J>0$, all factors are positive at finite $s_\xi$. The denominator $mB^N=VB^{N-1}$ decreases strictly to $2\delta\,2^{N-1}$. For $E=0$, the likelihood minimum is attained at the smallest supported height. For $E>0$, along the actual unbounded heights it is asymptotic to $J e^{-s_\xi E}/(288\delta2^N)$, giving zero lower bound.

For a same-window construction, which also checks that no program is forced, let

$$
s=(1+i+j+k)/2,\quad b_+=(s,s),\quad b_-=(\bar s,\bar s),\quad
c=(r,r),\quad r=(1-i+j+k)/2.
$$

In the original dictionary $b_+,b_-,c$ are addresses $63,0,27$. From $q_h$, $b_+$ reaches $q_1=a+\lambda(3i+j+2k)$ in duration $\delta$. At $q_1$, $b_-$ returns to the same signed $q_h$ with overlap $u_1$, whereas $c$ reaches $a+\lambda(-i+2j-3k)$ with overlap $u_4$. Direct expansion of the quaternion multiplication above proves these identities, and all edges are strictly legal throughout the stated $h$ interval.

Take $I=(0,\delta/4)$ and the same deterministic endpoint $T=3\delta/2$. Event $E_S$ has cut source $q_h$, age in $I$, pending edge $b_+$, and next address $b_-$. Event $E_L$ replaces that next address by $c$. The old edge completes at $\delta-A$. Terminal age $\delta/2+A\in(\delta/2,3\delta/4)$ is below either terminal roof, so both events have exactly one completion and two selected edges. With $C=|I|/288$, summing every unspecified auxiliary outcome gives

$$
\begin{aligned}
\ell_S(\xi)&=P_\xi(E_S)=\frac{C}{V(s_\xi)B(s_\xi)},\\
\ell_L(\xi)&=P_\xi(E_L)=\ell_S(\xi)e^{-s_\xi(d_4-\delta)},\\
\alpha_j&=\sum_\xi\rho_\xi\ell_j(\xi)>0,\qquad
\pi_j(\xi)=\frac{\rho_\xi\ell_j(\xi)}{\alpha_j}\quad(j=S,L).
\end{aligned}
$$

The events are disjoint and their complement has positive probability, for example when the initial source is not $q_h$. The exact short-event lower bound is $\ell_S(s_*)/\alpha_S>0$; the slow-event bound is zero. Refinement by exact age and a common positive auxiliary density has the same calculation. Any other refinement requires its actual $J_\xi$. These events occur naturally under the original P7/P8, with no address choice changed.
:::

The same exposure endpoint need not mean the same source preparation. Both events still hold $q_1$ at the endpoint, but their terminal pending edges differ, and the slow event also reweights the source by $e^{-s_\xi(d_4-\delta)}$. Continuing to the next completion gives actual elapsed times $2\delta-A$ and $\delta+d_4-A$. Age is uniform on either event, so their means are $15\delta/8$ and $d_4+7\delta/8$. Failures and later returns carry their own costs.

A comparison begun at a reached epoch must first complete and retain the old pending edge. The old record and its likelihood remain; arrival does not reinstall $\rho$ or P8. When age or addresses are hidden, integrate this density over every compatible path. The [filter that observes only noncompletion](appendix-h-native-reflection-and-elapsed-time.md#ou-native-censored-epoch-filter-detail) is such a pushforward and cannot replace the posterior of a finer record.

## Which joint law does reflection preserve? {#ou-native-record-reflection-section}

The native kernel sees only $|\gamma_\xi|$. The original shifted prior need not be symmetric about zero. If the common instrument also sees only absolute height, a native record cannot change the odds within a reflected pair. A new signed reading can. This boundary must be fixed before calling two experiments “the same source.”

::: {.proposition #prop-ou-native-record-reflection title="Balanced reflection retaining a shifted native record" status="written-proof" proof="pf-ou-native-record-reflection" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix H, shifted native retained-record reflection" request="PENDING_NATIVE_RECORD_REFLECTION"}
Suppose the retained record satisfies $\ell_{R\xi}(\mathcal H)=\ell_\xi(\mathcal H)$ and its posterior has full support. For each positive-height copy $k$, write $g_k>0$. Then

$$
\frac{\pi_{\mathcal H}(+,k)}{\pi_{\mathcal H}(-,k)}
=\frac{a_0^2+(g_k+u_0)^2}{a_0^2+(g_k-u_0)^2}.
$$

In an additional classical control model, keep $\Xi$ immutable and set a supplementary output $Y=R\xi$ with probability $a_\xi$, otherwise $Y=\xi$. The greatest reflection probability consistent with $(\mathcal H,Y)\overset d=(\mathcal H,\Xi)$ is attained by

$$
a_\xi=\min(1,\rho_{R\xi}/\rho_\xi).
$$

It equals

$$
\begin{aligned}
M_{\mathcal H}&=1-\|\pi_{\mathcal H}-R_*\pi_{\mathcal H}\|_{\rm TV}\\
&=1-\sum_k W_{\mathcal H}(k)
\frac{2|u_0|g_k}{a_0^2+u_0^2+g_k^2}
\ge1-\frac{|u_0|}{\sqrt{a_0^2+u_0^2}}>0,
\end{aligned}
$$

where $W_{\mathcal H}(k)=\pi_{\mathcal H}(+,k)+\pi_{\mathcal H}(-,k)$ and total variation is the supremum over events. If $F$ records acceptance or rejection, this construction also gives $(\mathcal H,F,Y)\overset d=(\mathcal H,F,\Xi)$. It does not ensure equality jointly with the random work tape or other spectators. Requiring $(\Xi,\mathcal H,Y)\overset d=(\Xi,\mathcal H,\Xi)$ forces $Y=\Xi$ almost surely.

For any posterior $\pi$, additionally allow an “original-prior redraw” branch whose conditional output is exactly $\rho$, independent of its input. The largest total redraw probability preserving the output posterior is exactly $\inf_\xi\pi(\xi)/\rho_\xi$. This assertion concerns the $(\mathcal H,Y)$ projection and gives no additional joint-law guarantee for a redraw flag.
:::

::: {.proof #pf-ou-native-record-reflection}
Equal reflected likelihoods cancel, giving the odds. Copies at the same signed height also have equal posterior mass when their likelihoods agree. Fix a record and write the two masses of one pair as $p,q$. Preserving the output law requires equal reflection flows in both directions, each bounded by $\min(p,q)$. The acceptance rates $\min(1,q/p)$ and $\min(1,p/q)$ attain the bound. Summing pairs gives $M=2\sum_k\min(p_k,q_k)=1-\|\pi-R_*\pi\|_{\rm TV}$. Direct subtraction of the two shifted Cauchy masses gives

$$
\frac{|p_k-q_k|}{p_k+q_k}
=\frac{2|u_0|g_k}{a_0^2+u_0^2+g_k^2}
\le\frac{|u_0|}{\sqrt{a_0^2+u_0^2}}.
$$

The inequality is $g^2+c^2\ge2gc$ with $c=\sqrt{a_0^2+u_0^2}$. Accepted flow is balanced within every pair and rejection is identity. Each flag sector therefore separately preserves its joint mass, proving the flagged equality. If immutable $\Xi$ is also retained in comparison with the diagonal reference, the reference event $Y\ne\Xi$ has probability zero and excludes every positive reflection.

The work-tape boundary is visible in one pair with $p>q$. Suppose a retained independent uniform variable $U$ determines acceptance. When $U>q/p$, the larger-mass input rejects and the smaller-mass input still reflects, so both output the larger-mass label. The reference input still has mass at both labels. Thus equality jointly with $U$ generally fails. The balanced-flag conclusion does not extend to arbitrary finer records.

Finally let the total redraw mass be $r$. Label $\xi$ receives at least $r\rho_\xi$ in the output, so $r\le\pi(\xi)/\rho_\xi$ for every $\xi$. Conversely redraw at input-dependent probability $r\rho_\xi/\pi(\xi)$ and otherwise keep the input. The retained input mass is $\pi-r\rho$, total redraw input mass is $r$, and output mass is $\pi-r\rho+r\rho=\pi$. The infimum itself is admissible, proving sharpness.
:::

When $u_0\ne0$, rejection occurs only at sources with the same sign as $u_0$, so the retained flag itself becomes data for the next update. This reflects the source ordinate, not the quaternion antipode. It requires access to source pairing and an exact ratio lottery; native address labels supply neither control. A common known preparation of a finite display instrument can have the required evenness. For example, $L_{q,b}=\sqrt{K_\xi(q,b)}|T_bq\rangle\langle q|\otimes V_b$, where $O_b$ is the Hamilton-basis matrix of $T_b$ and $V_b=\operatorname{diag}(1,O_b,I_3)$, has total auxiliary branch mass $K_\xi(q,b)$. With the same initial display state and controls, removing this scalar leaves the same outcome kernel at reflected sources. An arbitrary coherent two-sided payload needs its own common preparation contract.

Evenness must be checked for the actual instrument. An added phase instrument with outcome probabilities $(1\pm\sin(t\gamma_\xi))/2$ can change signed odds after one outcome. For a reflected pair of height $g>0$, however, $\sin(tg)=0$ (including $t=0$) gives equal outcome likelihoods and leaves its odds unchanged. The new acceptance rate must use the actual posterior, $\min(1,\pi(R\xi)/\pi(\xi))$. If an exposed exact tag already identifies $\Xi$, retaining that correlation allows no nontrivial reflection. Instrument normalization alone proves none of these stronger equalities.

## Replacing rare waiting with an observation retaining every outcome {#ou-native-record-cost-section}

Distinguishing “no move” from “a move within the same detector cell” requires the original reading. For a unit representative $x+v$ with $x>0$ and $r=\|v\|>0$, the full four-coordinate body registration is

$$
\varrho([x+v])=(U,W),\qquad U=(1+r-x)/2,\qquad
W=(x+r-1)v/(2r).
$$

The scalar ray maps to the past tip and the entire imaginary plane to the future tip. This carrier contains no pure-imaginary point, so body registration is injective on its $144$ rays. The old49 detector first chooses the largest absolute dot product with the twelve centre rays. Lift each centre with first nonzero coordinate positive and break ties by lexicographic order of its four coordinates. Orient the representative $q'$ toward the selected centre lift $c$ so their dot product is positive. Next choose the largest absolute dot product of $\operatorname{Im}(\bar c q')$ with the ordered axes $D_0=(1,1,1)$, $D_1=(1,1,-1)$, $D_2=(1,-1,1)$, $D_3=(-1,1,1)$. Pure-imaginary points report `tip`; a zero relative vector chooses $D_0$.

At the seed, centre $[1]$ has score $a$, exceeding the other axial scores and $(a+6\lambda)/2$. The four axis scores are $(6,0,2,4)\lambda$, so no tie occurs. Group transport gives

$$
\Phi([Lq_h\bar R])=([L\bar R],\operatorname{Ad}_R D_0).
$$

Each cell has exactly three rays: in the conjugation group of $H/\{\pm1\}$, the stabilizer of $D_0$ is $\{I,C,C^2\}$ with $C(x,y,z)=(z,x,y)$. Thus equal-cell rays differ by the three-cycle of $(s,s)$. Exactly two shortest outgoing edges remain in the cell; every other legal edge leaves it. Freeness of the ray action and distinctness of the literal ray operators exclude a third internal edge. All $48$ nontip labels occur. The alphabet remains the original $49$ labels, with the same detector.

::: {.theorem #thm-ou-native-record-cost title="Cost boundary for bounded observation, native return, and rare waiting" status="written-proof" proof="pf-ou-native-record-cost" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix H, all-outcome native observation and return cost" request="https://github.com/the-omega-institute/trureturing-requests/issues/2018"}
Retain the fixed $h$, original P7/P8, and ideal native readings above. Take $0<t<\delta$. Let $B_t$ indicate different full-body readings at the two times, and $V_t$ different old49 labels. At each source put $p_\xi=1/B(s_\xi)$ and $e_\xi=1-2p_\xi$. The exhaustive outcome probabilities are

$$
\begin{array}{c|ccc}
(B_t,V_t)&(0,0)&(1,0)&(1,1)\\ \hline
P_\xi&1-t/m(s_\xi)&2tp_\xi/m(s_\xi)&te_\xi/m(s_\xi).
\end{array}
$$

Outcome $(0,1)$ is impossible. Completing the terminal pending edge after a fixed window $[0,T]$ costs at most $T+L$ in native elapsed time on every outcome.

Alternatively continue the original process to its $k=\lfloor T/\delta\rfloor+2$-th future arrival at its initial signed state $q$. The stopping time $\sigma>T$ is almost surely finite, and for every $\Xi$,

$$
\mathbb E_\xi\sigma\le[575/2+288(k-1)]L,
\qquad
\mathbb E_\xi N_\sigma\le1+287L/\delta+288(k-1),
$$

where $N_\sigma$ counts completions. This return restores only the native signed state.

In contrast, if $W_{49}$ is the first time the original stationary process leaves its initial old49 label, then

$$
\mathbb E_\xi W_{49}\ge\frac{m(s_\xi)}{2e_\xi},\qquad
\sum_\xi\rho_\xi\mathbb E_\xi W_{49}=\infty.
$$

The first full-body change time $W_B$ instead satisfies

$$
W_B\le L,\qquad
\mathbb E_\xi W_B=\frac{\sum_bK_\xi(q,b)\tau_b(q)^2}{2m(s_\xi)}\le L/2.
$$
:::

::: {.proof #pf-ou-native-record-cost}
A window shorter than $\delta$ contains at most the initial pending completion. For each legal address, its terminal age band $A\in[\tau_b-t,\tau_b)$ has length exactly $t$. Integrating P8 over that band and summing all sources gives completion probability $t/m$. Every legal completion changes the ray and full body. The two shortest addresses, of total probability $2p_\xi$, retain old49; all others change it. This proves the exhaustive three-outcome law, whose probabilities sum to one. The terminal residual $0<R\le L$ gives the deterministic $T+L$ bound.

Return uses the state transition matrix $P_\xi(q,y)=\sum_{b:T_bq=y}K_\xi(q,b)$. Complete signed connectivity makes this finite chain irreducible at each fixed $\xi$. Every connecting path has positive probability; every state can reach $q$ in finitely many steps. Taking a minimum positive path probability over finitely many states gives a geometric tail bound. Thus the following individual-component cycle means are finite. No claim makes that path-probability minimum uniform in $\xi$.

For an epoch cycle from $q$ to its next return to $q$, let $v(y)$ be the expected number of visits to $y$ before return. Subtracting arrivals and departures over the cycle gives $vP_\xi=v$, while $v(q)=1$. Uniqueness of the uniform stationary vector implies $v(y)=1$ at every state, so the cycle mean is $288$ steps. The conditional mean roof at each visit is the same $m=m(s_\xi)$, giving mean duration $288m$. Write $H_\xi(y,q)$ for the mean raw hitting time from epoch state $y$ to $q$. Removing the first edge of the cycle yields

$$
\sum_bK_\xi(q,b)H_\xi(T_bq,q)=287m.
$$

Conditional on source $q$, P8 samples the first edge with mass $K_\xi\tau_b/m$. Its conditional mean residual is $\tau_b/2$. Thus the first future arrival at $q$ has mean

$$
\frac1m\sum_bK_\xi(q,b)\tau_b
[\tau_b/2+H_\xi(T_bq,q)]
\le L/2+287L=575L/2.
$$

Every subsequent complete return cycle has mean cost $288m\le288L$. For step count, split the first cycle into one completion and the remaining hitting path of mean $287$ steps. P8 biases its weight by at most $L/m\le L/\delta$, giving the stated completion bound. After the initial arrival there are $k-1$ positive cycles, each taking at least $\delta$. Therefore $\sigma\ge(k-1)\delta>T$. Continuing to an arrival resets neither any existing selection, age, nor source. Every outcome and the complete record remain.

Finally the stationary source-component intensity of nonshortest completions is $e_\xi/m$. Directly in the P8 phase integral, reindex the epoch at each completion; its phase intervals partition the real line, so the expected count in $(0,u]$ is $ue_\xi/m$. Leaving the initial old49 label requires such a completion. Consequently $P_\xi(W_{49}\le u)\le ue_\xi/m$. Integrating $1-ue_\xi/m$ from zero to $m/e_\xi$ gives $m/(2e_\xi)$.

Outside the two shortest terms there are at most $62$ terms, each with excess roof at least $\Delta$. Hence

$$
e_\xi\le31e^{-s_\xi\Delta},\qquad
\mathbb E_\xi W_{49}\ge\frac{\delta}{62}e^{\kappa_h\Delta|\gamma_\xi|}.
$$

Along actual unbounded heights, each original shifted Cauchy occurrence mass is eventually at least a positive constant times $|\gamma_\xi|^{-2}$. The corresponding nonnegative expectation terms do not even tend to zero. Tonelli gives divergence under the original prior. Waiting remains almost surely finite at every fixed source: a finite irreducible chain repeatedly reaches states outside the cell. The divergence concerns cost averaged over the full source law.

Every legal edge changes the full body, so its first change is exactly the old residual. Integrating P8 length bias and uniform edge age gives the displayed second-roof-moment formula. The inequality $\tau_b^2\le L\tau_b$ gives the bound. No finite height cutoff or refreshed source is used.
:::

The practical point of the three-outcome observation is to let “unchanged” count as data. If outcome class $j$ has likelihood $L_j(\xi)$, its own source posterior is $\rho_\xi L_j(\xi)/\sum_\zeta\rho_\zeta L_j(\zeta)$. For a predeclared integrable score $f$, retaining all outcomes gives

$$
\sum_j\alpha_j\sum_\xi\pi_j(\xi)f(\xi)=\sum_\xi\rho_\xi f(\xi).
$$

This all-outcome identity cancels the Bayes fractions; it is not an instrument for accessing $f(\Xi)$. Slow records can still be useful. Their conditional spectrum cannot replace the original spectrum after discarding the complement, nor can finite acquisition cost for repeated whole trials be presumed. New readings, control flags, or work tapes must first enter the actual joint likelihood.

A paid return of native signed state is also different from return of the full preparation. Raw time has advanced; the new pending address and age differ, and the display payload, coherent reference, and instrument spectators need not be restored. For the bounded observation and native-return protocol here, suppose one source acquisition and P8 preparation have integrable costs, each native selection and each unit of elapsed time have uniformly bounded charges, and all auxiliary control, storage, and readout costs are bounded by a fixed overhead plus a uniformly bounded charge per native completion. The elapsed-time and completion bounds then ensure integrable total cost. The protocol must separately declare the auxiliary work bound, for example a fixed number of observation readings and bounded aggregate auxiliary work per completion; alternatively, total auxiliary cost may itself be required to be integrable under the actual joint law. Bounded charges per operation, or normalization of the instrument kernel, do not automatically supply the required operation-count or aggregate-work bound.

To state the general cost condition, let $\mathcal H_{\rm nat}$ contain only native history coordinates and let $o$ collect all auxiliary records, including continuous work tapes; the complete record remains $\mathcal H=(\mathcal H_{\rm nat},o)$. Write $P_\xi^{\rm nat}$ for the actual native-history marginal under the protocol in use and $\mathsf J_\xi(do\mid\mathcal H_{\rm nat})$ for the actual conditional auxiliary measure. For $P_\xi^{\rm nat}$-almost every history, $\int\mathsf J_\xi(do\mid\mathcal H_{\rm nat})=1$. When the earlier common dominating measure exists, retain $J_\xi(\mathcal H)$ for its density. In general one must separately verify

$$
\begin{aligned}
\mathbb E C_{\rm total}
&=\sum_\xi\rho_\xi\int P_\xi^{\rm nat}(d\mathcal H_{\rm nat})\\
&\qquad\int\mathsf J_\xi(do\mid\mathcal H_{\rm nat})
C_{\rm total}(\xi,\mathcal H_{\rm nat},o)<\infty.
\end{aligned}
$$

The inner integral becomes a sum only for discrete auxiliary records; each outcome is counted once in the joint law. This includes one source acquisition, P8 preparation, actual residual and subsequent waiting, calibration precision, every acceptance and rejection, readout, and every required return. Overlapping elapsed intervals are counted once. Nonnegative charges allow the integral to be infinite. A costly particular rare-wait procedure does not exclude all allowed procedures: the bounded window and native-state return already give different sufficient mathematical contracts.

This section implements no source-phase port, reflection access, or original-prior factory. The one/two conjugation-word relation from $s^3=-1$ uses $120^\circ$ letters and is not a proof of two orthogonal routes. Chronological positive-half-angle Spin, left and right Hopf integrals, the complete instrument, and the physical clock still require matching under one source and reference contract. The all-outcome score identity supplies neither the SAME Data, primeError, remainder, and constants, nor one global row family and common nonzero factor fixed before all primes, places, coprime twists, columns, and conjugates. It also does not connect the ordinary and $N$ interfaces; all prime powers, nonreduced and ramified cases, dyadic places, off-modulus tails, and absolute scales retain their required conditions. The result here determines how native records change source distributions and waiting costs; the larger geometric, arithmetic, and physical goals retain their original requirements.
