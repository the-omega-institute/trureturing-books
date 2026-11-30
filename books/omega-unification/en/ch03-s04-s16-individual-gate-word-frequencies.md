# Frequencies of Individual 64-Gate Words

## Sharp-cutoff zero-ordinate sampling {#ou-six-prime-individual-gate-words}

`ARGUED` Assume classical RH and use the zero distribution $\mu$ of the six-prime gate-word law. Let $E$ be the event for one prescribed complete 64-gate word of length $d$. In each coordinate the $d$ cosine signs select one interval of length $2^{-d}$ in the folded coordinate $u=2\operatorname{dist}(x,\mathbb Z)$. On the circle this gives two reflected arcs, each of length $a=2^{-d-1}$, with cosine ties assigned to the nonnegative sign. If the reflected arcs meet at a folding point that belongs to the event, assign it to one arc. Thus $E$ is the union of at most $2^6$ axis-aligned boxes with disjoint endpoint assignments, each of side length $a$ in all six coordinates. Its Haar mass is $64^{-d}$.

Let $K$ be the six-dimensional product kernel used in the gate-word law, with bandwidth $H\asymp\log T$. [Earlier gate-word smoothing estimate](ch03-s04-poisson-preparations-and-clock-readouts.md). The density of $\mu*K$ is uniformly $1+O(1/\log T)$. A shift $Z$ drawn from $K$ has a fixed positive probability of $\|Z\|_\infty\le H^{-1}$. On this event any box $B$ of side lengths $b_1,\ldots,b_6$ shifts into its enlargement by $H^{-1}$ in each coordinate. Consequently

$$
\mu(B)\ \ll\ \prod_{j=1}^6(b_j+H^{-1}).
$$

Take one box $Q$ of $E$ and fix the displacement $Z=z$. Shift one coordinate at a time. At the $i$th step, membership can change only in two end strips of width at most $2\|z_i\|$. The other five tests are intervals of length $a$ in the original coordinates, some translated. Closed strips cover the endpoints as well. The box bound and $\mathbb E\|Z_i\|\ll H^{-1}$ therefore give

$$
\left|\mu(Q)-(\mu*K)(Q)\right|
 \ll H^{-1}(a+H^{-1})^5.
$$

When $\log T\ge C2^d$, we have $a\gtrsim H^{-1}$, so the bound is $O(a^5/H)$. Integrating the smoothed density gives $a^6(1+O(1/\log T))$ for the box. Summing over at most $2^6$ boxes gives the word frequency, counted with analytic multiplicity,

$$
\mu(E)=64^{-d}\bigl(1+O(2^d/\log T)\bigr).
$$

The constant is uniform in the word and depth. A sufficiently large fixed $C$ gives every full word mass at least $64^{-d}/2$. Applying the box estimate to the middle half of each folded interval gives core mass $2^{-6}64^{-d}(1+O(2^d/\log T))$. A larger constant $C$ makes this at least $2^{-7}64^{-d}$. Each folding map is $2$-Lipschitz, so this part of the event preserves the entire word under coordinate phase errors smaller than $2^{-d-3}$. Individual zero multiplicity is $O(\log T)$, hence the stable part for each word contains at least $cT64^{-d}$ distinct ordinates. If a word needs at most $R$ repeated preparations, $T\ge C'R64^d$ is an additional sufficient condition. [Zero counting and the multiplicity bound](ch03-riemann-zeros-fejer-and-landau.md)

## Finite zero prefixes change the gate-depth boundary {#ou-finite-zero-gate-depth}

`ARGUED` Assume classical RH and draw uniformly from the first $N$ positive zero ordinates, counting multiplicity. Take the cosine signs at $\gamma$ and $2\gamma$ for the six primes to form the early and late gates. If the early gate is $(a_0,b_0)$ and the late gate is $(a_1,b_1)$, the one-step report uses $[a_0,b_0]$ and the two-step report uses $[a_1a_0,b_1b_0]$. Give the two depths equal prior probabilities. For each resulting action label $g$, the optimal rule compares the two counts $n_1(g),n_2(g)$. With access to the full action label the success probability is $1-\sum_g\min(n_1(g),n_2(g))/(2N)$.

At $N=4096$, all 64 signed one-step operators still favor one step. The least count advantage is four, and optimal success is $7489/8192$. Two oriented axes retain the projective class. On that quotient, two labels that favor one step under the uniform gate law switch to two steps, with counts $21$ versus $27$ and $13$ versus $14$. The two changes give optimal success $7169/8192$. These labels share their right rotor, and the scalar part of the relative left rotor has absolute value $1/2$.

The finite correction changes which relative actions the instrument must separate. Under the ideal uniform law the one-step support has right stabilizer equal to the product of two Klein four groups. After removal of the two switched labels, any nonidentity right translation preserving the remaining one-step decision set would have to exchange those labels. Their relative action lies outside the original stabilizer, so the new stabilizer is trivial. All 143 nonidentity projective relative actions therefore cross the decision boundary. Under the sign-quotient Euclidean metric the largest squared cross-boundary distance is $1/(4+\sqrt5)$, attained by the unit normalization of $(\phi+3,\phi,1,0)$ with $\phi=(1+\sqrt5)/2$. For the first 16384 ordinates, both strict decision rules again agree with the ideal uniform labels, and the largest squared projective separation returns to $1-1/\sqrt2$. For each prefix, preserving its own optimal success rate requires error strictly below half the corresponding chord. [Counts, stabilizer proof, and exact replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7287435509)

## Stable Gate Words Within One Poisson Width {#ou-poisson-stable-words-in-finite-window}

`ARGUED` Assume classical RH. Let $T\le U\le2T$ and $0<a\le\sqrt T$, and use the Poisson distribution of signed zero ordinates counted with analytic multiplicity. At width $w$, the weight is proportional to $P_w(t)=w/[\pi(w^2+t^2)]$, where $t=\gamma-U$. Write $Z_w$ for the normalizer and $H_w=\lfloor\log(w/(48\log\log T))/\log 30030\rfloor$ for the bandwidth. Suppose $H_a\ge C2^d$ for a sufficiently large fixed $C$. Then the same interval $[U-a,U+a]$ contains at least $ca64^{-d}$ distinct stable ordinates for every complete word of depth $d$. Stability here means that the entire word survives a circle phase error below $2^{-d-3}$ in each initial coordinate. [Poisson smoothing estimates](ch03-s04-poisson-preparations-and-clock-readouts.md)

Use a second width $b=a/32$. The floor formula gives $H_b\ge H_a-1$, so increasing $C$ ensures sufficient bandwidth at both widths. Fix a word and retain the middle half of each of its six folded intervals. Call this phase event $E_*$, of Haar mass $m_*=2^{-6}64^{-d}$. For $w=a,b$, the smoothed density is uniformly $1+O(1/\log T)$. The box estimate above gives $E_*$ Poisson mass $m_*(1+O(2^d/H_w+1/\log T))$. For sufficiently large $C,T$, both masses lie in $[m_*/2,3m_*/2]$ and $Z_a/Z_b\le2$.

For $|t|\ge a$, the two kernels satisfy

$$
\frac{P_b(t)}{P_a(t)}
=\frac1{32}\frac{a^2+t^2}{a^2/32^2+t^2}\le\frac2{32}.
$$

The narrower distribution therefore assigns at most $(4/32)(3m_*/2)$ to the part of $E_*$ outside the window, leaving at least $m_*/4$ inside. The window lies at positive height. Riemann–von Mangoldt counting bounds the multiplicity of any one ordinate there by $O(\log T)$. Since $P_b(t)\le1/(\pi b)$ and $Z_b$ is comparable to $\log T$, the narrower distribution gives each distinct ordinate total mass $O(1/a)$. Dividing the retained mass by this bound gives the stated count. If any complete word occurs at most $R$ times, the additional condition $a\ge C'R64^d$ suffices to select distinct ordinates for all repetitions in the same window. [Zero counting and the multiplicity bound](ch03-riemann-zeros-fejer-and-landau.md)
