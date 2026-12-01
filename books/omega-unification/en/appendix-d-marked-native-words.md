# Marked Prime Frequencies in Native Gate Words

Use the [depth-$d$ native sign word](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words). For each $p$ in $2,3,5,7,11,13$, take the sign of $\cos(2^j\gamma\log p)$ at stages $0\le j<d$, with ties assigned positive. One positive ordinate $\gamma$ is retained throughout the word.

## Predicting a marked prime frequency from the native word {#ou-native-word-gain-outside-frequency}

`ARGUED` Draw a positive zeta ordinate through height $T$ with analytic multiplicity and use its six native phases to form $W_d$. Fix $0<\delta<2$ and let $m\le T^{2-\delta}$ be an integer with a prime factor outside $\{2,3,5,7,11,13\}$. For $Y_m=\cos(\gamma\log m)$, uniformly in the word and the mark, if $\log T\ge C_\delta 2^d$ then
$$
\bigl|\mathbb E_T[Y_m\mid W_d=w]\bigr|\le C'_\delta\frac{2^d}{\log T}.
$$
The optimal mean squared loss from observing the word improves on the zero predictor by at most $O_\delta((2^d/\log T)^2)$, for every $d\ge1$. This compares the two losses at the same finite-height sample.

Let $\mu$ be the empirical native phase law and $\nu$ the complex measure obtained by weighting it by $e^{i\gamma\log m}$. Then $|\nu|\le\mu$. Put $H=\lfloor\delta\log T/(2\log 30030)\rfloor$. In the Fourier box $\|k\|_\infty\le H$, each frequency of $\nu$ comes from $m\prod_p p^{k_p}$, or its inverse, written $X=A/B>1$ in lowest terms. The outside valuation keeps the ratio distinct from one, and $AB\le 30030^H m\le T^{2-\delta/2}$. The frozen classical Riemann hypothesis [@thm-ou-ch03-imported-rh] turns $X^\rho/\sqrt X$ into $X^{i\gamma}$. The [sharp-cutoff estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), with the nearest-prime-power comparison from the six-prime gate law, gives unnormalized off-main error $O(\sqrt{AB}\log^2(3T))$. After dividing by $N(T)$ and summing the Fourier box, this is $O_\delta(T^{-\delta/4}\log^7 T)$. The exact prime-power main term can occur at most once in this box and contributes $O(1/\log T)$. Thus the product squared Fejér kernel $K$ of bandwidth $H$ gives $\nu*K$ a density bounded by $O_\delta(1/\log T)$. The same kernel gives $\mu*K$ a density $1+O_\delta(1/\log T)$ using the six geometric series of native prime-power modes.

For a single word, apply the preceding box argument with side $a=2^{-d-1}$. Domination by $\mu$ bounds the signed shift error for each box by $O(H^{-1}(a+H^{-1})^5)$, including the ties. The convolved term is $O_\delta(a^6/\log T)$. Sum over at most $64$ boxes and divide by the individual word mass, at least $64^{-d}/2$ for sufficiently large $C_\delta$. The resulting conditional mean is the optimal squared-loss predictor. Its mean square is exactly the reduction in loss. For smaller $\log T/2^d$, the trivial gain bound of one extends the estimate.

The absolute loss also depends on the mark's second moment. Applying the cutoff estimate directly at $X=m^2$ gives $\mathbb E_T Y_m^2=1/2+O(1/\log T+m\log T/T)$ for $2\le m\le T$. Thus the optimum loss is $1/2+O_\delta(1/\log T+(2^d/\log T)^2)$ for $m\le T/(\log T)^2$. For a complementary route bit with conditional success probabilities $(1\pm Y_m)/2$, the total variation distance of the two full records $(W_d,\text{bit})$ is $\mathbb E_T|\mathbb E_T[Y_m\mid W_d]|$. The same conditional estimate bounds that distance, including any common detector applied to the two records.

A geometric sum over the Fourier cube extends the first-harmonic range. Write $L=\log T$ and $P=30030$. For $2\le H\le L/(2\log P)$, the sum of normalized remainders is
$$
O\!\left(\frac{\sqrt m\,L}{T}\prod_{p\in\{2,3,5,7,11,13\}}\sum_{|k|\le H}p^{|k|/2}\right)
=O\!\left(\frac{\sqrt m\,P^{H/2}L}{T}\right).
$$
The individual-word bound is therefore $O(\min\{1,2^d/H+1/L+\sqrt m\,P^{H/2}L/T\})$. Here for $H<C2^d$ the unit bound suffices, and for larger $H$ the signed box and mass estimates apply. Put $R=\log(T^2/(mL^2))$ and take $H=\lfloor\min(L,R)/(2\log P)\rfloor$ when $H\ge2$. The last error term is at most $e^{-R/4}=O(1/H)$. In particular, for fixed $\eta>0$ and $m\le T^2/L^{2+\eta}$ the conditional estimate becomes $O_\eta(2^d/\log\log T)$. The squared-loss gain is bounded by its square. This extension holds relative to the empirical second moment at the same height.
