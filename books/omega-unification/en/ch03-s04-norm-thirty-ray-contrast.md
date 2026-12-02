# Unit contrast at a hub of squared norm thirty

The calculation tests whether a hub of squared norm thirty attains unit contrast.

`ARGUED` Return to $h=(1+2i+3j+4k)/\sqrt{30}$. [Joint density](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-mirror-joint-reachability) gives a supremum of one. To decide finite attainment, use the spatial rotation $R_h$ induced by the unit spinor. Its denominator is odd, so its entries admit reduction modulo $4$. With $D$ the coordinate half-turn about $i$, direct calculation gives

$$
R_h=\frac1{15}\begin{pmatrix}-10&2&11\\10&-5&10\\5&14&2\end{pmatrix},
\qquad D=\operatorname{diag}(1,-1,-1),\qquad R_h^\top\equiv D R_h D\pmod 4 .
$$

The conjugate mirror has hub rotation $R_h^\top$. The four coordinate seeds have diagonal rotations, equal on both mirrors and commuting with $D$. Thus the two rotations output by the same program always satisfy this fixed conjugacy modulo $4$, which is preserved by multiplication and inversion. Include the inverse reference in the output to obtain relative rotations $S,\widetilde S$. They still obey $\widetilde S\equiv D S D\pmod4$. The projective probability satisfies $4P=1+\operatorname{tr}S$.

If one reading is one, its relative rotation is the identity and the other relative rotation satisfies $\widetilde S\equiv I\pmod4$. For its reading to be zero it must be a half-turn, making $\Pi=(I+\widetilde S)/2$ a rank-one orthogonal projector. The congruence gives odd denominators for the entries of $\Pi$ and implies $\Pi\equiv I\pmod2$. Its determinant would be one modulo two, although rank one forces determinant zero. This rules out unit contrast for every finite program.

With $m$ expanded hub occurrences in the output and reference together, both relative rotations have a common matrix denominator $15^m$. Their trace difference vanishes modulo $4$, so $15^m(P-\widetilde P)$ is an integer. Finite nonattainment then gives $1-|P-\widetilde P|\geq15^{-m}$.

`CERT` For the hub $h=(1+2i+3j+4k)/\sqrt{30}$, the maximum gap is $27008/28125$ with at most three ternary operations and $94392704/94921875$ with at most four, approximately $0.994425$. An attaining program with an original catalogue reference is

$$
U=[h,k,h],\quad V=[j,U,k],\quad W=[V,h,V],\quad X=[W,i,W],
$$

followed by comparison of $X$ with the coordinate ray $i$. The original and mirror probabilities are $7086104041/7119140625$ and $6651241/7119140625$, respectively. Allowing any previously prepared intermediate ray as the reference gives the same four-step optimum.

The enumeration first selects intermediates that can be prepared together, representing each by its pair of mirror outputs. There are $71432$ unordered sets of three distinct new states obtainable in the first three steps. For each set of intermediates used as operands in the fourth operation, take the union of references that can coexist with those operands. Then enumerate ordered operands, including reuse of one state. This gives $98984$ outputs and $3052944$ distinct combinations of an output with a feasible reference. Exact integer-quaternion comparisons give the same stated maximum for both reference conventions.

`ARGUED` For a primitive integer hub $(w,x_1,x_2,x_3)$, exact unit contrast by a finite program requires all four coordinates to be odd. Write $N=w^2+\sum_i x_i^2$. If $N$ is odd, the integer quaternion seeds of the two mirrors agree modulo two, hence so do all output and reference computations. The probability denominator $N^m$ is odd, so the two probabilities agree modulo two, precluding zero and one.

If $N$ is even and some coordinate is even, primitivity forces exactly two odd coordinates. Then $n=N/2$ is odd and each rotation matrix entry admits denominator $n$. For distinct axis indices $i,j,\ell$ one has

$$
(R_h)_{ij}=(x_i x_j-\epsilon_{ij\ell}w x_\ell)/n,\qquad
(R_h)_{ji}=(x_i x_j+\epsilon_{ij\ell}w x_\ell)/n,\qquad n=N/2 .
$$

where $\epsilon_{ij\ell}$ is the permutation sign. For even $w$, transposition changes each off-diagonal numerator by $\pm 2\epsilon_{ij\ell}w x_\ell$, giving $R_h^\top\equiv R_h\pmod4$. For odd $w$, precisely one spatial coordinate is odd, at index $k$. Choose a diagonal half-turn $D$ about either of the other two coordinate axes. For the entry between these other two axes the diagonal signs of $D$ are opposite. The numerators after transposition and conjugation differ by a signed $2x_ix_j$, divisible by four. On the remaining entries the same-sign test uses $2wx_\ell$ and the opposite-sign test uses $2x_ix_j$, each with an even coordinate in the relevant product. Thus $R_h^\top\equiv D R_h D\pmod4$. The rank-one projector determinant argument rules out unit contrast at any finite length. This necessary condition can be combined with the odd-prime divisibility tests.

`CERT` Four odd coordinates can indeed yield exact finite contrast. Take $h=(1+i+j+3k)/\sqrt{12}$. At most two ternary operations give a largest gap of $1/3$, allowing the final ray to be compared with any available reference. Three attain one. Take

$$
U=[k,h,k],\qquad V=[1,h,U],\qquad W=[i,V,U],
$$

then compare with the hub ray. On the original catalogue $W$ has integer representative $(3,1,-1,-1)$, orthogonal to $(1,1,1,3)$. On the mirror its representative is $(1,-1,-1,-3)$, the mirrored hub itself. The two-operation bound comes from selecting every first output, using that output together with all seeds at the second step, then checking all available references.

`ARGUED` The same example has joint density since its hub axis has three nonzero components and $2\cos(2\theta)=4/12-2=-5/3$ is a nonintegral rational number. For the same observation model, the dense preparations of squared norms $12$ and $30$ have the same limiting optimal gap. Finite attainment depends on the hub.

Return to the [catalogue of integer hubs](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-norm30-mod-four).
