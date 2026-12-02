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
