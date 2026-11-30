# Spectral Cutoffs and Three-Time Path Memory {#ou-app-window-derivations}

The [smoothing-window experiments](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows) compare a gate word and its reversal. This appendix derives the error from a finite spectral cutoff and the number of independent records needed to distinguish two label clocks at a path junction.

## The truncated zero spectrum near critical bandwidth {#ou-app-window-tail}

On the signed Poisson zero spectrum with center $u$ and half-width $a$, the three-gate reversal contrast is $\sum_{k=0}^{6} b_k\mathbb E\cos(kt\gamma)$ with $16(b_0,\ldots,b_6)=(3,-9,9,-4,3,-3,1)$. The full-spectrum small-gain result in the chapter gives leading term $At(3/32)\log(65536/28125)$. We now track the mass lost at the cutoff.

`ARGUED` How much zero bandwidth does an instrument need to read the positive full-spectrum signal at small phase gain? Put $t=\pi h/3>0$ and $L=\log(1/t)$. Accept the labels $|\gamma|\le H$ and renormalize, writing $\Delta_{u,H}(h)$ for the resulting contrast. Keep the center $u$ and width $a$ fixed. If $tH/L\to c\in(0,\infty)$, then

$$
\lim_{t\downarrow0}\frac{\Delta_{u,H}(h)}{At}
=\frac{3}{32}\log(65536/28125)-\frac{3}{16\pi c},
\qquad A=a/Z_a(u).
$$

Hence for $c>2/(\pi\log(65536/28125))$ the truncated spectrum eventually gives a positive contrast, and for $0<c<2/(\pi\log(65536/28125))$ it gives a negative one. The phase bandwidth $tH$ grows logarithmically on this discrimination scale.

Pair the signed ordinates in the rejected tail. Their normalized weight at a positive height is $2A/\gamma^2+O(\gamma^{-4})$. The positive zero count $N(x)=x(\log(x/(2\pi))-1)/(2\pi)+O(\log x)$ gives a nonoscillatory tail mass of $A(\log(H/(2\pi))+1)/(\pi H)$ to leading order, with error $O(\log H/H^2)$. Multiplying by the gate contrast's constant harmonic $b_0=3/16$ produces the second term of the limit. For each $1\le k\le6$, integrating $\cos(ktx)$ against the smooth weighted density by parts gives $O(\log H/(tH^2))$. Stieltjes integration by parts against the counting error bounds its boundary and derivative terms by $O(\log H/H^2+t\log H/H)$. Both contributions are $o(t)$ at the specified scale. The kernel remainder contributes only $O(\log H/H^3)$. Subtract this tail from the full contrast above. The accepted mass tends to one, so its renormalization preserves the limit. At the critical constant this limit is zero and the leading term alone gives no sign.

`ARGUED` How much further must the zero bandwidth extend at its critical scale? Keep $L=\log(1/t)$ and put $b_0=3/16$, $C=(3/32)\log(65536/28125)$ and $c_*=b_0/(\pi C)$. Set the phase cutoff $T=tH=c_*(L+\eta\log L+s)$ for fixed $\eta,s$. Write $W(T)=\sum_{k=1}^6 b_k\sin(kT)/k$. Then

$$
\frac{L\Delta_{u,H}(h)}{At}
=C[(\eta-1)\log L+s-1-\log(c_*/(2\pi))]
+\frac{W(T)}{\pi c_*^2}+o(1).
$$

Thus at $T=c_*L$ the truncated reading is eventually negative, while $\eta>1$ gives an eventually positive reading. On the finer scale $\eta=1$, $s=1+\log(c_*/(2\pi))$, the sign depends on the phase at the band edge. In fact $W(\pi/2)=-31/60$ and $W(3\pi/2)=31/60$. Since $T$ increases continuously and without bound for sufficiently large $L$, two sequences of gains decreasing to zero can retain the respective signs.

To see the edge term, integrate the smooth tail of each nonconstant harmonic by parts once more. Write $f(x)=\log(x/(2\pi))/x^2$. The leading term of $\int_H^\infty f(x)\cos(ktx)\,dx$ is $-f(H)\sin(kT)/(kt)$. Its remainder is bounded by a constant times $\log H/(t^2H^3)$ because $f'$ is eventually monotone and tends to zero. After division by $t$ the remainder is $O(L^{-2})$. The previous zero-counting error and the full-spectrum small-phase remainder are both $o(1/L)$ after this normalization. The unnormalized accepted reading divided by $At$ thus equals

$$
C-\frac{b_0}{\pi}\frac{L+\log T-\log(2\pi)+1}{T}
+\frac{L+\log T-\log(2\pi)}{\pi T^2}W(T)+o(1/L).
$$

Here the unnormalized reading uses the original spectrum's unit total mass. The rejected mass is $O(t)$, so restoring the conditional normalization changes only the higher-order remainder. Substitution of $T$ gives the stated expansion.

## Three-time memory and independent record counts {#ou-app-window-memory}

Prepare uniform labels $i$ from the first three zero pairs. Conditional on that label, the two phase gains have reversal contrasts $v_1(i)=D(\gamma_i)$ and $v_2(i)=D(\gamma_i/2)$. Together with the constant they span all functions of the three labels, so independent phase readouts can measure the real and imaginary parts of the character used below.

`ARGUED` Consider two stationary preparations of the first three zero labels. Index the three selected zero labels by $\mathbb Z/3$. The first clock assigns independent uniform labels to every site of a doubly infinite sequence. The second draws independent uniform $U,V$ for each block of three sites and writes $U,V,-U-V$ in that order. Different blocks are independent. Choose an independent uniform offset among the three possible block alignments to make the sequence stationary under shifts. Both clocks advance one site at Poisson times of rate $\lambda$, independently of the sequence, and read the current site.

Every two distinct sites of the second clock are independent and uniform. Within one block any two sites determine the third, but their own joint law is uniform. Consequently both clocks give the same two-time transition matrices $P_\tau=e^{-\lambda\tau}I+(1-e^{-\lambda\tau})\Pi$, where every entry of $\Pi$ is $1/3$. These matrices compose exactly at all splits.

A three-time experiment distinguishes the clocks. Write $\chi(j)=e^{2\pi i j/3}$. A linear combination of the two preceding gains and the constant reads this character in conditional expectation, measuring its real and imaginary parts separately. Use independent measurement noise at the three times and take the mean product of the characters. For successive durations $s,t>0$ put $u=\lambda s,v=\lambda t$. The first clock gives mean $e^{-(u+v)}$. The second adds

$$
\frac{uv}{3}e^{-(u+v)} .
$$

With no jumps in either leg all labels coincide and the product equals one. With exactly two distinct sites the character product has mean zero. For three distinct sites of the second clock a nonzero mean requires them to form an entire block, in which case the product is always one. This requires one jump in each leg and the first site at the start of a block, giving the extra term above. Its maximum at $u=v=1$ is $e^{-2}/3$. Thus a three-time reading across two orthogonal legs can reveal path memory even when the endpoint transition matrices compose exactly.

`ARGUED` The three-time test can be placed at the pivot of a small orthogonal arc pair. Take a right spherical triangle on the unit $S^3$, with legs $a,b\in(0,\pi/2)$ and direct angle $d$, so $\cos d=\cos a\cos b$. Calibrate duration by $T(x)=-K\log\cos x$ with $K>0$. Then $T(d)=T(a)+T(b)$. Use the two clock preparations above and sample at the start, pivot and endpoint. Put $w=\lambda T(d)$ and fix $d$ and the label jump rate $\lambda$. Over all such right-triangle splits the block clock's excess over the independent mark clock has a unique maximum in the leg lengths,

$$
\frac{w^2 e^{-w}}{12},\qquad
\cos a=\cos b=\sqrt{\cos d}.
$$

Indeed the dimensionless leg durations have fixed sum $w$, and their product is maximal only when both equal $w/2$. At this optimal pivot, fixing $\lambda$ and taking $d\downarrow0$ gives excess $\lambda^2K^2d^4/48+O(d^6)$. If the label clock can be retuned at each $d$, choosing $\lambda=2/T(d)$ maintains the excess at $e^{-2}/3$, at the cost of a jump rate asymptotic to $4/(Kd^2)$.

`ARGUED` If the physical clock times each short arc by its length at constant speed, take speed $v>0$ in the same equal-leg right triangle. Each leg lasts $a/v$. The same three-time experiment then has excess $(\lambda a/v)^2e^{-2\lambda a/v}/3=\lambda^2d^2/(6v^2)+O(d^3)$, since $a/d\to1/\sqrt2$ and $a=d/\sqrt2+O(d^3)$. The two-leg duration divided by the direct duration tends to $\sqrt2$. Thus when angles are calibrated independently and the physical jump rate is fixed, quadratic or quartic decay of the measured three-time excess tests the proposed timing law for these orthogonal arcs.

`ARGUED` The cost of detecting the three-time excess on a small arc depends on how much of each label can be read. First suppose an independent record resolves the three actual labels without error. For the two clocks in the equal-leg experiment, put $u=v=m$, $\alpha=m^2e^{-2m}/3$ and $d_0=1-e^{-m}$. Write $P$ for the independent mark clock's triple distribution and $Q$ for the block clock's. For each ordered triple $x,y,z\in\mathbb Z/3$,

$$
Q(x,y,z)-P(x,y,z)=\frac{\alpha}{27}\big(3\mathbf1_{x+y+z=0}-1\big).
$$

The only differing component has one jump per leg and the first site at a block boundary. Its weight is $\alpha$. Within that component the block clock is uniform on the nine triples of sum zero, while the independent clock is uniform on all $27$. In particular, three distinct labels always sum to zero. This event has probability $2d_0^2/9$ under the independent clock and $2d_0^2/9+4\alpha/9$ under the block clock. Threshold its observed frequency midway between these predictions. The single-record indicator variance is itself $O(m^2)$, so $O(m^{-2})$ independent records suffice for any fixed positive error tolerance.

This order is necessary even with the full label triple. The independent clock has kernel $K=(1-d_0)I+d_0\Pi$, giving $P(x,y,z)=K_{xy}K_{yz}/3$. In the $12$ cells with $x\ne y,\ y\ne z$, this probability is $d_0^2/27$. Of these, $6$ have all labels distinct and the other $6$ return to the starting label. Together they contribute $30\alpha^2/(27d_0^2)$ to $\chi^2(Q\Vert P)=\sum(Q-P)^2/P$. The remaining cells have probability at least a constant times $m$ for sufficiently small $m$ and contribute only $O(m^3)$. Hence

$$
\chi^2(Q\Vert P)\sim 10m^2/81 .
$$

For $n$ independent records total variation is at most $\tfrac12\sqrt{(1+\chi^2(Q\Vert P))^n-1}$. Keeping both testing errors at most $1/4$ requires $n=\Omega(m^{-2})$. At fixed jump rate with ideal label readings, the required record count as a function of direct angle $d$ is therefore $\Theta(d^{-4})$ for the logarithmic clock and $\Theta(d^{-2})$ for the constant-speed clock. Attaining these costs from noisy phase readings depends on their record distributions.

`ARGUED` Suppose each observation returns just one phase sign. Choose either of the two gains $k$ with equal probability and record the choice. Select window $B$ or $F$ with equal probability, reverse the binary phase reading in $F$, then replace the result by an independent fair sign with probability one half. Conditional on a retained zero label $i$, the sign has mean $v_k(i)/4$. A single output $y=(k,\sigma)$ has conditional probability $G_{iy}=(1+\sigma v_k(i)/4)/4$. The instrument noises at the three times of a record are independent given its labels.

Put $U_{ij\ell}=(3\mathbf1_{i+j+\ell=0}-1)/27$, with index sums taken modulo $3$. For each output triple $(a,b,c)$ define

$$
L_{abc}=\sum_{ij\ell}U_{ij\ell}G_{ia}G_{jb}G_{\ell c},\qquad
p^*_{abc}=\tfrac13\sum_i G_{ia}G_{ib}G_{ic}.
$$

The two clocks' output probabilities differ by exactly $\alpha L_{abc}$. As $m\downarrow0$ both clocks keep the initial label with probability tending to one. The independent mark clock's output probability tends to $p^*_{abc}>0$. Writing $P_G,Q_G$ for the output laws and dividing cell by cell gives $\chi^2(Q_G\Vert P_G)/\alpha^2\to C=\sum_{abc}L_{abc}^2/p^*_{abc}$.

`CERT` On the first three zero pairs, evaluating all $64$ output cells gives $0.000014948<C<0.000014949$. At least one cell therefore has a probability gap equal to a fixed nonzero multiple of $\alpha$. Thresholding its frequency in independent records and applying the preceding product-law lower bound yields a sharp cost of $\Theta(m^{-4})$ records for both error probabilities at most $1/4$. At fixed jump rate with this readout, the logarithmic clock requires $\Theta(d^{-8})$ records and the constant-speed clock requires $\Theta(d^{-4})$. These costs describe the specified instrument's ability to detect three-time memory.

`ARGUED` If the instrument can hold the label at one observation time, how many repeated phase readings recover the ideal record count? Fix a depth of $r$ unit-gain readings per observation time. Retain the fair-sign replacement and use independent noise conditional on the label. Label $i$ gives a positive sign with probability $p_i=(1+v_1(i)/4)/2$.

`CERT` On the first three zero pairs $0.03385<\delta<0.03386$, where $\delta=\min_{i\ne j}|p_i-p_j|$. Assign the observed positive-sign frequency to its nearest $p_i$. Hoeffding's bound gives probability at most $6\exp(-r\delta^2/2)$ that any label in a record is misclassified. A sufficiently large constant times $\log(1/m)$ repetitions makes this bound smaller than $\alpha/18$. Under either clock the probability assigned to three distinct labels then changes by at most that amount, preserving a fixed fraction of the original gap $4\alpha/9$, with event probability still $O(m^2)$. Hence $O(m^{-2})$ records suffice to distinguish the clocks.

`ARGUED` Logarithmic depth is also necessary for this bounded, conditionally independent phase readout. For a fixed sign transcript, its likelihood under any label triple is at most $3^{3r}$ times its likelihood under any other triple, since either sign has conditional probability in $[1/4,3/4]$. Write $P_r,Q_r$ for the observed laws. Using $\sum|U_{ij\ell}|=4/3$ and the fact that the output probability is a convex combination of the conditional likelihoods gives $|Q_r-P_r|/P_r\le(4/3)\alpha\,3^{3r}$ in each cell. Squaring and averaging under $P_r$ bounds the single-record chi-square divergence. If $r=o(\log(1/m))$, the total variation distance for $O(m^{-2})$ independent records still tends to zero. Thus the minimum fixed depth per observation time for both errors at most $1/4$ with the ideal record count has order $\Theta(\log(1/m))$. This protocol assumes the same label survives throughout its repeated readings.
