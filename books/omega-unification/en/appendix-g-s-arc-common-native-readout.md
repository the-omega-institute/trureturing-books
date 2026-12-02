# G.8.1 Equal-Cost Native Readouts of the S Arc and Semicircle

## One acute address distinguishes the equal-duration S arc and semicircle {#ou-native-address-fifteen-s-arc}

`ARGUED` Take the centered zero–π S arc and the upper semicircle with diameter one, traversed from left to right at the same positive constant planar speed. The two half-diameter pieces of the S arc have the same total length and elapsed time as the outer semicircle. In the Hopf chart $z=2u-1+2iw$, use the section $(1+jz)/\sqrt{1+|z|^2}$ with phases on the right. Start at $(1-j)/\sqrt2$. For the connection $\operatorname{Im}(\bar z\,dz)/(1+|z|^2)$, central inversion preserves the one-form and interchanges the two S pieces with their traversal reversed, so those integrals cancel. On the outer semicircle use $z=e^{i\theta}$ with $\theta$ decreasing from $\pi$ to zero. Its integral is $-\pi/2$. The horizontal lifts therefore end at
$$
q_{\rm S}=(1+j)/\sqrt2,\qquad
q_{\rm O}=q_{\rm S}i=(i-k)/\sqrt2.
$$

On a fresh endpoint copy use address $15$, with $a=(1-i+j+k)/2$ and $b=(1-i-j-k)/2$. Hamilton multiplication gives $a q_{\rm S}\bar b=(j-k)/\sqrt2$ and $a q_{\rm O}\bar b=(1+i)/\sqrt2$. Both signed overlaps are $1/2$, and the integer representatives with norm squared two already pass the addressed denominator-four division. The fixed directed readout $H_i$ has value $-k$ at both inputs and values $-i,+i$, respectively, at the addressed outputs. Thus the same strictly acute address produces a directed chord of length two. Both readout steps carry log-overlap cost $K\log2$ in the instruction clock. Charging them equally after arrival preserves equality of the two durations. The original geometric observation uses the planar trajectory up to arrival.

With the reference direction $j$ and analyzer $k$, the signed reading $k\cdot(j\times H_i(aq\bar b))$ equals $+1$ for the S arc and $-1$ for the semicircle. In a separately calibrated prime-window observation, use this sign to select the fixed lag $s(2)$ or $s(-2)$. The finite-height score at $Q\ge4096$ then has mean gap $R_Q(2)-R_Q(-2)\ge4c$, using the actual critical-line frequencies in that score. [Finite-height prime-two score](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

### Equal cost for a common phase {#ou-native-s-arc-two-step-clock}

Allow a common right phase $h=e^{i\theta}$ at preparation and compare $q=q_{\rm S}h$ with $qi$. Put $\phi=2\theta$. For any literal address with left and right signs $\alpha,\beta$, the overlap is $(1+\alpha\cdot X)/4$, where $X=q(\beta_i i+\beta_j j+\beta_k k)\bar q$. Its coordinates at the S endpoint are
$$
X=(\beta_j\sin\phi+\beta_k\cos\phi,\ \beta_j\cos\phi-\beta_k\sin\phi,\ -\beta_i).
$$
At the outer endpoint the first two coordinates reverse sign. Equality of the overlaps therefore requires
$$
(\alpha_i\beta_j-\alpha_j\beta_k)\sin\phi
+(\alpha_i\beta_k+\alpha_j\beta_j)\cos\phi=0.
$$
One coefficient is zero and the other is $\pm2$. When both $\sin\phi$ and $\cos\phi$ are nonzero, a single common literal address cannot give equal strictly acute costs.

With outer Kun fixed, use the chronological word $(15,6)$ for $|\sin\phi|\le|\cos\phi|$ and $(5,3)$ otherwise. For the first gate $G(q)=a q\bar b$, let $G'(q)=a'q\bar b$, where $a'$ reverses the $i,j$ signs and keeps the positive $k$ sign. Its address is $10$ or $30$, respectively. The second gate $G G' G^{-1}$ has left factor $a a'\bar a$, giving address $6$ or $3$, and still has right factor $b$. Since $G$ is orthogonal, the second overlap at $G(q)$ equals the overlap of $G'$ at $q$. The two overlaps are $(1+t)/2,(1-t)/2$, with $t=\sin\phi$ or $t=\cos\phi$ up to sign. The other endpoint reverses their order. The calibrated selector ensures $|t|\le1/\sqrt{2}$, so both steps are strictly acute. They have the same total logarithmic cost on both endpoints,
$$
K\log\frac{4}{1-t^2}\in[2K\log 2,3K\log 2].
$$

The output word is $q\mapsto a a' q\overline{b^2}$, and $\overline{b^2} i b^2=k$. Its fixed Hopf reports are antipodal because the two inputs differ by right multiplication by $i$, which reverses $H_k$. The projected chirality is calibrated with the common phase. A rational ray can execute the selected two-address word on the integer seed $16X_0$ for an integer representative $X_0$, giving both legal denominator-four divisions. The calculation gives two as the minimum common literal word length for generic phase with equal gate cost and a directed transverse separation. At $\theta=0$, the one-address construction above already achieves both.

## When acute native words distinguish the S-arc samples {#ou-s-arc-confined-acute-words}

`ARGUED` Start on the selected spinor subspace $E=\operatorname{span}(1,i,j)$ at a representative $(a,b,c,0)$ with $a>0$. Use the full-imaginary registration, which collapses every pure-imaginary projective ray to the same future tip, and allow the intermediate states to leave $E$. The two literal addresses with factors $A=(1-i-j-k)/2$, $B=(1-i+j+k)/2$ in opposite orders send the input to $(0,b,\mp a,-c)$. Away from the scalar ray, one has overlap numerator $b^2+a|c|$ strictly between zero and $a^2+b^2+c^2$. At the scalar ray use the two acute addresses $(A,C)$ and $(C,B)$, with $C=(1-i-j+k)/2$, giving $1\to(1+i-j-k)/2\to i$ with overlap $1/2$ twice. Under this full-imaginary registration, every selected point reaches the common future tip. For rational word endpoints the registered relation fails transitivity. The past tip $[1]$ and the outer top $[1-i]$ both reach that tip, but their rational squared-norm classes differ. Taking the equivalence closure gives one class on the selected starts under this registration. [Carrier registration and its collapsed fibers](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection)

The selected $E$ registration instead collapses the rays with both scalar and $k$ coordinates zero. For example the S sample $[5-2i-4j]$ gives the displayed letter outputs $(0,-2,\mp5,4)$ in the full future-tip fiber. None of its 288 signed Hurwitz images has both scalar and $k$ coordinates zero. Thus even allowing intermediate states outside $E$, this sample has no literal word to the selected $E$ future-tip fiber. [Selected S-arc preparation and paths](appendix-a-hopf-fiber-clocks.md#ou-s-arc-actual-spindle-metric)

Now keep every intermediate state in $E$. The scalar ray is isolated because a literal letter returning it to $E$ either fixes it, changes sign or sends it to a pure-imaginary ray. Each case fails strict acuity. For a regular S sample on the first half write $(a,-b,-c,0)$ with $(a,b,c)=(1+p^2,p,1)$ and real $p>0$. The paired sample on the other half has representative $(a,b,c,0)$ and parameter $1/p$. For $p\ne1$ the vanishing $k$-coordinate test leaves only the eight plane-preserving letters. The nonzero rows of $\bar L kR$ restricted to $E$ are signed axial rows or signed half-unit rows. Axial rows cannot vanish on this sample. Half-unit rows vanish only if $1+p^2=p+1$, whose only positive solution is $1$. The eight letters act as signed cyclic permutations. Conjugating by their tetrahedral rotation group permutes these letters, so the same exclusion applies after each allowed step.

Put $P=ab$, $Q=bc$, $R=ca$, $M=\max(P,Q,R)$, $S=P+Q+R-M$ and $N=a^2+b^2+c^2$. The four inverse pairs have unnormalized overlaps $P+Q+R$, $P-Q-R$, $Q-R-P$ and $R-P-Q$. There is always one acute pair and there are two exactly when $M>S$. One pair generates a three-ray orbit. Two different cyclic subgroups of order three generate the twelve-ray tetrahedral orbit. Indeed a subgroup containing both has order divisible by three and larger than three. Order six would give a quotient of order two, whereas the tetrahedral group is generated by elements of order three.

The paired S sample is the only other regular S sample in this orbit because the scalar coordinate has strictly largest magnitude. A cyclic coordinate permutation cannot place it back in the scalar position unless the permutation is the identity. The required even sign flip of both imaginary coordinates has order two. It is reachable precisely when two inverse pairs are acute. For $0<p<1$ this is $p^3-p^2+2p-1<0$, and for $p>1$ it is $p^3-p^2-1>0$. Each branch has a simple threshold. Equality disallows the second acute pair.

On either reachable branch, a shortest accumulated $-\log$ clock uses one letter of each pair. To verify reachability in two steps, write the first cycle as $T$ and write the second as $D T D$ with $D$ the sign flip fixing the coordinate omitted from the dominant pair product. If $D$ fixes the $i$ coordinate, the cross products $T(DTD)^{-1}$ and $T^{-1}(DTD)$ give the sign flips fixing the scalar and $j$ coordinates. If $D$ fixes the $j$ coordinate, the cross products give those fixing the scalar and $i$ coordinates. Both types must occur in any word reaching the paired sample, since either order-three subgroup alone lacks the required flip. Thus the minimal log clock is
$$
-\log\left(\frac{M^2-S^2}{N^2}\right).
$$
It diverges logarithmically on approach to either threshold from the reachable side. At the special midpoint $p=1$, two steps have best overlap product $4/9$. Three steps reach the opposite endpoint ray with product $(5/6)(2/3)(5/6)=25/54$. Exact finite search over its 24 signed plane endpoints gives this larger product as the optimum. [Native word orbit evidence](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308552755)

The exact finite clock search can be reproduced with the book replay script `books/omega-unification/replay/s-arc-confined-acute.py`.

The direct spinor overlap is $d=(a^2-b^2-c^2)/N$. On the lower real branch, equality with the best word product requires $p^8+5p^6+8p^4+4p^2-1=0$. The polynomial increases from $-1$ and is positive at the threshold. Its unique positive root is $p_*\approx0.4227578221$. The rational root theorem leaves only $\pm1$ as rational candidates, and neither is a root, so exact rational samples omit the intersection. On the upper branch the equivalent polynomial is $p^8+3p^6+4p^4+2p^3+4p^2+2p+1$, which is positive. The midpoint direct overlap is $1/3$. Hence the minimum clock agrees with the direct spinor clock exactly at the real parameter $p_*$.

The two optimal intermediate representatives at $p_*$ are $(c,-a,-b,0)$ and $(c,a,b,0)$. Either short great-circle join is orthogonal in the round spinor sphere by the overlap-product equality. The angular projections of its outgoing tangents have opposite signs because the planar determinants with the two endpoint imaginary coordinates are opposite with magnitude $ac-b^2=1$. The registered arc metric scales the meridian term by $1/2$ and the angular term by $r(\theta)^2/\sin^2\theta<1/4$. The same join therefore becomes strictly acute on the actual body. The two outward endpoint normals have overlap $-\sin(2\theta)<0$ because their imaginary unit directions are opposite and the polar angles coincide. The direct acute normal log clock is outside its domain there. [Actual body normal convention](appendix-a-actual-body-transport.md#ou-normal-clock-selection)

## The confined gate spectrum and its geometric ambiguity {#ou-s-arc-confined-acute-spectrum}

`ARGUED` On the two generic reachable branches with $p\ne1$, use a positive address weight $w$ depending only on the spinor overlap. Let $u=(M+S)/N$, $v=(M-S)/N$, $\alpha=w(u)/(w(u)+w(v))$ and $\beta=1-\alpha$. Conjugation transports the starting inverse pairs to the available pairs at each orbit point, with the same overlaps. The resulting twelve-ray Markov kernel is right convolution on the tetrahedral rotation group with equal weight within each inverse pair. Its invariant measure is uniform.

The two nontrivial one-dimensional characters factor through the order-three quotient. Both inverse-pair averages act on each by $-1/2$. In the three-dimensional rotation representation an inverse pair around a unit axis $n$ averages to $-I/2+3nn^{\mathsf T}/2$. The two axes have squared inner product $1/9$, so the sum of the two weighted rank-one projections has trace one and product of nonzero eigenvalues $8\alpha\beta/9$. The regular representation therefore has eigenvalues
$$
1\quad(1),\qquad -\tfrac12\quad(5),\qquad
\tfrac14\pm\tfrac34\sqrt{1-\tfrac{32}{9}\alpha\beta}\quad(3\text{ each}),
$$
where parentheses give multiplicities. A reachable three-ray class has eigenvalues $1,-1/2,-1/2$. The exact midpoint $p=1$ admits extra letters in $E$ and has 24 reachable signed states, or twelve projective rays. The two-pair convolution and the displayed twelve-ray spectrum apply to the generic branches. The midpoint finite clock has the separate value above.

For the power-weight model $w_s(x)=x^s$, $s>0$, the generic twelve-ray spectral gap is asymptotic to $(4/3)(v/u)^s$ at either threshold. The ratio $v/u$ has a simple zero in distance to the threshold on the reachable side. To mark this model with zeros, take as inputs a fixed finite list of positive zero ordinates $\gamma$, a known $\kappa>0$, and the weights $w_{\kappa\gamma}(x)=x^{\kappa\gamma}$. The frozen critical-line theorem [@thm-ou-ch03-imported-rh] identifies the zeros on this list as $1/2+i\gamma$. The instruction clock $-\log x$ gives the stated power weights. The small-scale inverse for a known branch then has a sharp Hölder exponent $1/s$ when $s\ge1$. Indeed, writing $g$ for the gap gives $\alpha\beta=3g/4-g^2/2$. Since $\beta<\alpha$, recovering $\beta$ and taking the $s$-th root of $\beta/(1-\beta)$ recovers $v/u$. Two gaps of order $\eta$ near the threshold give order $\eta^{1/s}$ inward distance separation and cannot be resolved at additive gap error $\eta$.

For each overlap ratio $r=v/u\in(0,1)$, the lower and upper branches of the real parameter $p>0$ each give one point with that ratio. This follows because $(1-r)/(1+r)=S/M$ is $p+p/(1+p^2)$ on the lower branch, increasing from zero to one, and $1/p+1/(1+p^2)$ on the upper branch, decreasing from one to zero. The two points have equal normalized spectra at all exponents, whereas their actual stereographic radii $1/\sqrt{1+p^2}$ differ. The unnormalized mean $(u+v)/2=M/N$ distinguishes them. It exceeds $9/22$ on the lower branch because the threshold is below $2/3$, and is at most $1/(2\sqrt2)$ on the upper branch by $M/N=p/(2+p^2)$. [Spectrum and branch calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308518705)

The script `books/omega-unification/replay/s-arc-acute-kernel-spectrum.py` verifies the first twelve exact traces at several pair weights.
