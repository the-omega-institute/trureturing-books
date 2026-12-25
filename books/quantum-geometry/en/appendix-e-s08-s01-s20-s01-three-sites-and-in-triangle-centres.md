# E.8.1.20.6 Three Sites at Exponents Three to Four and Centers Inside the Triangle {#sec-appe-lp-jung-three-sites-triangle}

This page treats three sites, with the notation $J_k$, $\Delta_p$, $L_p$ and $S_p$ of [E.8.1.20](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten). The first derivation takes exponents between three and four: in the real space, the triangle of the three sites always contains a center within the best constant, and with one literature result the matrix constant for three sites equals the real one. The second derivation requires throughout that the center lie in the triangle. It finds the best coefficient at every exponent from two on, and it gives a two-sided bound for $J_3(S_p)$ when $p\ge4$. The third derivation gives the three-site constant in the operator norm, an upper bound that uses no literature result, and exact certificates of strict excess over $3^{-1/2}$ at several even exponents.

**Three sites at exponents from three to four (`manual derivation`, with one literature result on the matrix side).** Let $p$ be a real number with $3\le p\le4$, let $x_1,x_2,x_3$ be three functions in the real space $L_p(m)$ over a positive measure $m$, and put $\Delta_p=\max_{i,j}\|x_i-x_j\|_p^p$. Then the triangle with vertices $x_1,x_2,x_3$ contains a point $z$ with

$$
\max_i\|x_i-z\|_p^p\le\frac{\Delta_p}{1+2^{p-1}} .
$$

Together with the embedding theorem cited at the end of this derivation, $J_3(S_p)=J_3(L_p)$ for $3<p<4$. Hence, for three sites, the two constants are equal for $2\le p\le4$ and the matrix constant is strictly larger for $p>4$. This derivation is not formalized and is not counted as Lean-verified.

The notation of this derivation is local to it. Put $q=p-1\in[2,3]$ and $h=2^q-2$, so that $2^q=h+2$ and $1+2^{p-1}=h+3$; put also $D=\Delta_p^{1/p}$ and $\rho=(h+3)^{-1/p}$. The claim is that the triangle contains $z$ with $\max_i\|x_i-z\|_p\le\rho D$. Note first that $\rho\ge3^{-1/2}$: this is equivalent to $3^{-q}+2(2/3)^q+(4/3)^q\le3$, and the left side is a convex function of $q$ equal to $25/9$ at $q=2$ and to $3$ at $q=3$.

The first step reduces the claim to weighted sums. Write $\mathcal T$ for the triangle. It suffices to prove that for all weights with $\mu_i\ge0$ and $\sum_i\mu_i=1$ there is $z\in\mathcal T$ with $\sum_i\mu_i\|x_i-z\|_p\le\rho D$. Indeed, let $\mathcal C$ be the set of triples $(v_1,v_2,v_3)$ for which some $z\in\mathcal T$ satisfies $\|x_i-z\|_p\le v_i$ for every $i$. The norm is convex and $\mathcal T$ is compact, so $\mathcal C$ is closed and convex, and increasing any coordinate of a point of $\mathcal C$ stays in $\mathcal C$. Let $R_*$ be the minimum of $\max_i\|x_i-z\|_p$ over $\mathcal T$. If $R_*>\rho D$, choose $R'$ with $\rho D<R'<R_*$; then $\mathcal C$ is disjoint from the convex set $\{v:v_i\le R'\text{ for every }i\}$. A linear functional separating the two convex sets can be written $\sum_i\mu_iv_i$ with $\mu_i\ge0$, because the coordinates in $\mathcal C$ can be increased without bound, and it can be normalized to $\sum_i\mu_i=1$. Its supremum over the second set is $R'$, so $\sum_i\mu_i\|x_i-z\|_p\ge R'>\rho D$ for every $z\in\mathcal T$, contrary to the assumption.

The second step is a pointwise inequality. Put $\theta=q-1\in[1,2]$. For $x>0$ let $\varphi(x)=(1+x)^q+(1-x)^q-2$ when $x\le1$ and $\varphi(x)=(1+x)^q-(x-1)^q-2$ when $x\ge1$. By the strict convexity of $t\mapsto t^q$, $\varphi$ is positive on $(0,1]$; its derivative is $q\lambda$ with $\lambda(x)=(1+x)^\theta-|1-x|^\theta>0$, so $\varphi$ is increasing. We show that $x\varphi'(x)/\varphi(x)$ is non-increasing in $x$. For $j\ge1$, the numerator $\theta(\theta-1)(\theta-2)\cdots(\theta-2j)$ of the binomial coefficient $\binom{\theta}{2j+1}$ has two non-negative factors followed by $2j-1$ non-positive ones, so $\gamma_j=-\binom{\theta}{2j+1}\ge0$. Hence $\lambda(x)=2x\bigl[\theta-\sum_j\gamma_jx^{2j}\bigr]$ for $0<x<1$ and $\lambda(x)=2x^{\theta-1}\bigl[\theta-\sum_j\gamma_jx^{-2j}\bigr]$ for $x>1$, and both brackets are positive. With $\upsilon(x)=x\lambda'(x)/\lambda(x)$,

$$
\upsilon(x)=1-\frac{2\sum_jj\,\gamma_jx^{2j}}{\theta-\sum_j\gamma_jx^{2j}}\quad(0<x<1),\qquad
\upsilon(x)=\theta-1+\frac{2\sum_jj\,\gamma_jx^{-2j}}{\theta-\sum_j\gamma_jx^{-2j}}\quad(x>1).
$$

Each branch is non-increasing. For $\theta>1$ the function $\lambda$ is continuously differentiable, and for $\theta=1$ the function $\upsilon$ drops from $1$ to $0$ at $x=1$, so $\upsilon$ is non-increasing on $(0,\infty)$. Since $\varphi(x)\to0$ as $x\to0$, we get $x\lambda(x)=\int_0^x(1+\upsilon(w))\lambda(w)\,dw\ge(1+\upsilon(x))\varphi(x)/q$, that is, $x\varphi'/\varphi\ge1+\upsilon$; and the derivative of $x\varphi'/\varphi$ equals $(q\lambda/\varphi)\bigl[1+\upsilon-x\varphi'/\varphi\bigr]\le0$.

Fix $0<\beta<1$ and put $Y=\varphi(1)/\varphi(1/\beta)$, so $0<Y<1$. For real $t$ let

$$
G(t)=Y\bigl(|1+t|^p+|1-t|^p\bigr)+2(1-Y)|t|^p-|\beta+t|^p-|\beta-t|^p .
$$

Then $G(t)\ge G(\beta)$ for every real $t$. The function $G$ is even. With $f(x)=x|x|^{q-1}$ we have $f(t+\sigma)+f(t-\sigma)-2f(t)=t^q\varphi(\sigma/t)$ for $t>0$ and $\sigma>0$, so for $t>0$

$$
G'(t)=p\,t^q\,\varphi(1/t)\Bigl[Y-\frac{\varphi(\beta/t)}{\varphi(1/t)}\Bigr].
$$

The monotonicity just proved says that $\log\varphi(e^y)$ is a concave function of $y$, so the ratio $\varphi(\beta/t)/\varphi(1/t)$ is non-increasing in $t$, and it equals $Y$ at $t=\beta$. Therefore $G$ is non-increasing on $(0,\beta]$ and non-decreasing on $[\beta,\infty)$.

Now let $i,j,k$ be the three indices. For real numbers $x_1,x_2,x_3$ take $z=\frac{1-\beta}2(x_i+x_j)+\beta x_k$ and put $b=G(\beta)/(1-\beta)^p$. With $\sigma=\frac12(x_i+x_j)-x_k$ and $t'=\frac12(x_i-x_j)$ we have $x_i-x_k=\sigma+t'$, $x_j-x_k=\sigma-t'$, $x_i-x_j=2t'$, $x_i-z=\beta\sigma+t'$, $x_j-z=\beta\sigma-t'$ and $x_k-z=-(1-\beta)\sigma$. For $\sigma\ne0$ apply $G(t)\ge G(\beta)$ to $t=t'/\sigma$ and multiply by $|\sigma|^p$; for $\sigma=0$ both sides of the next display equal $2|t'|^p$. Thus

$$
Y\bigl(|x_i-x_k|^p+|x_j-x_k|^p\bigr)+(1-Y)\,2^{1-p}|x_i-x_j|^p\ge|x_i-z|^p+|x_j-z|^p+b\,|x_k-z|^p .
$$

Applying this pointwise to the functions and integrating gives $\|x_i-z\|_p^p+\|x_j-z\|_p^p+b\,\|x_k-z\|_p^p\le\bigl[2Y+(1-Y)2^{1-p}\bigr]D^p$.

The third step records closed forms. Take $\beta=r/(2+r)$ with $r>0$, and let $\psi(u)=(1+u)^q-u^q$ and

$$
E(r)=(h+2)\,\psi(1/r)-2,\qquad B(r)=(h-r)(1+r)^q+r^{q+1}+(h+1)r+h .
$$

Then $\varphi(1)=h$ and $\varphi(1/\beta)=\varphi(1+2/r)=E(r)$, so $Y=h/E$. Substituting this into $(2+r)^pG(\beta)=Y\bigl[2^p(1+r)^p+2^p-2r^p\bigr]-(2^p-2)r^p$ and simplifying gives $b=B/E$. With $a=(2h+3)/(h+2)$ and

$$
M=2+\frac BE,\qquad U=3+a\Bigl(\frac{h(h+3)}E-1\Bigr),
$$

we have $(h+3)\bigl[2Y+(1-Y)2^{1-p}\bigr]=U$, and the conclusion of the second step reads $\|x_i-z\|_p^p+\|x_j-z\|_p^p+b\,\|x_k-z\|_p^p\le U D^p/(h+3)$.

The fourth step uses Hölder's inequality. Let the weights be $\mu_k=b/M$, $\mu_i=(1+d)/M$ and $\mu_j=(1-d)/M$ with $0\le d<1$. Put $p'=1+1/q$ and $\varkappa(d)=\frac12\bigl[(1+d)^{p'}+(1-d)^{p'}\bigr]$. Writing $\mu_l\|x_l-z\|_p$ as $\mu_lc_l^{-1/p}\cdot c_l^{1/p}\|x_l-z\|_p$ with $c_i=c_j=1$ and $c_k=b$ (here $b=B/E>0$, as the beginning of the sixth step shows), Hölder's inequality gives

$$
\Bigl(\sum_l\mu_l\|x_l-z\|_p\Bigr)^p\le\Bigl(\mu_i^{p'}+\mu_j^{p'}+\mu_k^{p'}b^{-1/q}\Bigr)^q\,\frac{U D^p}{h+3}=\Bigl[1+\frac2M\bigl(\varkappa(d)-1\bigr)\Bigr]^q\,\frac UM\cdot\frac{D^p}{h+3}.
$$

So $\sum_l\mu_l\|x_l-z\|_p\le\rho D$ as soon as the $q$-th power of the bracket is at most $M/U$.

The fifth step chooses the center. Let weights $\mu$ be given. If some $\mu_k\ge1-\rho$, take $z=x_k$; then $\sum_l\mu_l\|x_l-x_k\|_p\le(1-\mu_k)D\le\rho D$. Otherwise every $\mu_l$ lies in $(2\rho-1,1-\rho)$. Choose $k$ maximizing $|\mu_k-\frac13|$ and put $d=|\mu_i-\mu_j|/(\mu_i+\mu_j)$. The other two deviations $\mu_i-\frac13$ and $\mu_j-\frac13$ add up to $-(\mu_k-\frac13)$ and are at most $|\mu_k-\frac13|$ in absolute value, so they do not have opposite signs and their difference is at most $|\mu_k-\frac13|$ in absolute value. The beginning of the sixth step shows that $M(r)$ is continuous and increasing in $r$, tends to $2$ as $r\to0$, and satisfies $M(1)=3$ and $M(4/3)\ge\frac72$. Since $\rho\ge3^{-1/2}$, the number $2/(1-\mu_k)$ lies in $\bigl(\frac1{1-\rho},\frac2\rho\bigr)\subset\bigl[\frac{3+\sqrt3}2,2\sqrt3\bigr]$, so there is $r\in(0,\frac43)$ with $M(r)=2/(1-\mu_k)$. Then $\mu_k=b/M$ and $\mu_i+\mu_j=2/M$, the weights have the form of the fourth step, and $d\le\frac M2\cdot\frac{2|M-3|}{3M}=|M-3|/3$. Because $\varkappa$ is increasing on $[0,1)$, everything reduces to the following: for $q\in[2,3]$ and $r>0$ with $\frac{3+\sqrt3}2\le M(r)\le2\sqrt3$,

$$
\Bigl[1+\frac2M\Bigl(\varkappa\bigl(\tfrac{|M-3|}3\bigr)-1\Bigr)\Bigr]^q\le\frac MU .
$$

The sixth step proves this inequality. Put $g=qh/2$, $\alpha=(h+1)/(h+2)=1-2^{-q}\in[\frac34,\frac78]$ (so $a=1+\alpha$), $\epsilon=q-2\in[0,1]$, $\tau=1.05\,(q+1)/(9q)\le0.175$, and $S=B-h(h+3)$, $V=h(h+3)-E$. Then

$$
M-3=\frac{S+V}E,\qquad M-U=\frac{S-\alpha V}E .
$$

We first list the facts needed. First, $h\ge q$: the function $2^q-2-q$ vanishes at $q=2$ and has positive derivative. Second, direct computation gives $B(1)=E(1)=h(h+3)$, $B'(1)=g(h+1)$, $B'(0)=(q+1)h$ and $B''(r)=q(1+r)^{q-2}\bigl[h(q-1)-2-(q+1)r\bigr]+q(q+1)r^{q-1}$. By the mean value theorem $(1+r)^\epsilon-r^\epsilon\le\epsilon r^{\epsilon-1}$, so $r^{q-1}\ge(r-\epsilon)(1+r)^\epsilon$ and therefore $B''(r)\ge q(q-1)(h-q)(1+r)^{q-2}\ge0$. Since also $B(0)=2h>0$, the function $B$ is convex, increasing and positive. Third, $\psi'>0$, $\psi''=q(q-1)\bigl[(1+u)^{q-2}-u^{q-2}\bigr]\ge0$ and $\psi'''=q(q-1)(q-2)\bigl[(1+u)^{q-3}-u^{q-3}\bigr]\le0$, with $\psi(0)=1$, $\psi(1)=h+1$, $\psi'(1)=g$ and $\psi''(1)=q(q-1)(h-2)/4$. Hence $E$ is decreasing in $r$ with $E>h$, and $M$ is continuous and increasing in $r$; as $r\to0$ we have $B\to2h$, $E\to\infty$ and $M\to2$, while $M(1)=3$. Fourth, $M(4/3)\ge\frac72$: by the tangent line, $B(4/3)\ge h(h+3)+g(h+1)/3\ge h(4h+10)/3$; by the convexity of $\psi$, $\psi(3/4)\le\frac14\psi(0)+\frac34\psi(1)=(3h+4)/4$, so $E(4/3)\le h(3h+10)/4$; thus $B/E\ge\frac43(4h+10)/(3h+10)$, and the right side increases with $h$ and equals $\frac32$ at $h=2$. In particular $M(r)\le2\sqrt3$ forces $r<\frac43$. Fifth, $\psi''(1)/(2\psi'(1))=(q-1)(h-2)/(4h)\ge\epsilon/3$: after cross-multiplication this is $2^q(5-q)\ge4(q+1)$; the function $q\ln2+\ln(5-q)-\ln(q+1)-\ln4$ vanishes at $q=2$ and at $q=3$ and has second derivative $(q+1)^{-2}-(5-q)^{-2}\le0$, so it is non-negative on $[2,3]$.

Put $t=r-1$ and $\delta=t/r=1-1/r$; let $K=0$ when $r\le1$ and $K=\epsilon/3$ when $r\ge1$. By the convexity of $B$, $S\ge S_0=g(h+1)\,t$. Also $V=(h+2)\bigl[\psi(1)-\psi(1/r)\bigr]$: for $r\le1$ by the convexity of $\psi$, and for $r\ge1$ by $\psi'''\le0$ (so $\psi''\ge\psi''(1)$ on $[1/r,1]$) and the fifth fact, we get $V\le V_0=g(h+2)(\delta-K\delta^2)$ in both cases. From $\alpha(h+2)=h+1$ and $t-\delta=t^2/r$,

$$
\begin{aligned}
S_0-\alpha V_0&=g(h+1)\frac{t^2}r\Bigl(1+\frac Kr\Bigr)\ge0,\\
S_0+V_0&=g\,t\Bigl[(h+1)+\frac{h+2}r(1-K\delta)\Bigr],\\
h(h+3)-V_0&=g\Bigl[\frac{2(h+3)}q-(h+2)(\delta-K\delta^2)\Bigr].
\end{aligned}
$$

Let $\Gamma(\varsigma,v)=\bigl(h(h+3)-v\bigr)(\varsigma-\alpha v)-\tau(\varsigma+v)^2$, so that $\Gamma(S,V)=E^2\bigl[(M-U)-\tau(M-3)^2\bigr]$. We show that $\Gamma(S,V)\ge\Gamma(S_0,V)\ge\Gamma(S_0,V_0)\ge0$ whenever $M(r)\le2\sqrt3$. For $\varsigma\in[S_0,S]$, the derivative $\partial\Gamma/\partial\varsigma$ at $(\varsigma,V)$ equals $E-2\tau(\varsigma+V)\ge E\bigl(1-2\tau\max(M-3,0)\bigr)>0$, because $2\tau(M-3)\le0.35\cdot0.47$. This gives the first inequality. For $v\in[V,V_0]$, $-\partial\Gamma/\partial v$ at $(S_0,v)$ equals $(S_0-\alpha v)+\alpha\bigl(h(h+3)-v\bigr)+2\tau(S_0+v)$, and its first term is at least $S_0-\alpha V_0\ge0$. For $r\ge1$ we have $S_0\ge0$ and $v\ge V\ge0$, and $v\le V_0<g(h+2)/4<h(h+3)$ because $\delta<\frac14$ and $h(h+3)=2g(h+3)/q\ge\frac23g(h+3)$; all three terms are non-negative. For $r\le1$ we have $v\le V_0\le0$ and $|S_0|=\alpha r|V_0|\le\alpha|v|$, so the last two terms add up to at least $\alpha h(h+3)+|v|\bigl[\alpha-2\tau(1+\alpha)\bigr]\ge0$, because $\alpha(1-2\tau)\ge0.75\cdot0.65>0.35\ge2\tau$. This gives the second inequality.

It remains to prove $\Gamma(S_0,V_0)\ge0$. It vanishes for $t=0$; for $t\ne0$ divide by $g^2t^2$. Consider first $r\le1$, where $K=0$. After multiplication by $r^2$ the claim is $(h+1)\bigl[\frac{2(h+3)}q\,r+(h+2)(1-r)\bigr]-\tau\bigl[(h+1)r+(h+2)\bigr]^2\ge0$. The left side is concave in $r$, so it suffices to check $r=0$ and $r=1$. At $r=0$ it equals $(h+2)^2(\alpha-\tau)>0$. At $r=1$, after division by $(h+2)^2$ and multiplication by $9q$, it is $18\alpha(2-\alpha)-1.05\,(q+1)(1+\alpha)^2$; here $\alpha(2-\alpha)=1-4^{-q}\ge\frac{15}{16}$, so it is at least $16.875-1.05\cdot4\cdot(15/8)^2>2$.

Consider next $1\le r<\frac43$. Put $u=1/r\in(\frac34,1]$, so $\delta=1-u$ and $K=\epsilon/3\le\frac13$. After division by $(h+2)^2$ the claim is $\mathcal N(u)\ge\tau\,\mathcal D(u)^2$ with

$$
\mathcal N(u)=\alpha\,u(1+Ku)\Bigl[\frac{2(2-\alpha)}q-\delta+K\delta^2\Bigr],\qquad
\mathcal D(u)=\alpha+u(1-K\delta).
$$

The quotient $\mathcal N/\mathcal D^2$ is increasing in $u$ on $[\frac34,1]$. The bracket is at most $2(2-\alpha)/q\le\frac54$ and at least $\frac23-\frac14$, and its derivative in $u$ is $1-2K\delta\ge1-K/2$, so $\mathcal N'/\mathcal N\ge1+\frac K{1+K}+\frac45\bigl(1-\frac K2\bigr)\ge\frac95+\frac7{20}K$. On the other hand $0<\mathcal D'=1-K+2Ku\le1+K$ and $\mathcal D\ge\mathcal D(\frac34)\ge\frac34+\frac34\cdot\frac{11}{12}=\frac{23}{16}$, so $2\mathcal D'/\mathcal D\le\frac{32}{23}(1+K)$. The difference of the two bounds is at least $\frac{47}{115}-\frac{479}{460}K$, which is positive for $K\le\frac13$. So it suffices to check $u=\frac34$, where

$$
\frac{\mathcal N}{\mathcal D^2}=\frac{\alpha}{\bigl(\alpha+\frac34(1-\frac\epsilon{12})\bigr)^2}\cdot\frac34\Bigl(1+\frac\epsilon4\Bigr)\Bigl[\frac{2(2-\alpha)}q-\frac14+\frac\epsilon{48}\Bigr].
$$

By the convexity of $2^q$ we have $2^q\le4(1+\epsilon)$, that is, $\alpha\le\alpha_1=(3+4\epsilon)/(4(1+\epsilon))$. The first factor is decreasing in $\alpha$ for $\alpha\ge\frac34(1-\frac\epsilon{12})$, and so is the bracket, so replacing $\alpha$ by $\alpha_1$ can only decrease the right side. With $\alpha_1$ and $q=2+\epsilon$ we get $\mathcal D=(24+27\epsilon-\epsilon^2)/(16(1+\epsilon))$, the bracket becomes $(96+62\epsilon-9\epsilon^2+\epsilon^3)/(48(1+\epsilon)(2+\epsilon))$, and $\tau=1.05\,(3+\epsilon)/(9(2+\epsilon))$. After multiplication by $9216(1+\epsilon)^2(2+\epsilon)$, the inequality $\mathcal N\ge\tau\mathcal D^2$ becomes

$$
9(3+4\epsilon)(4+\epsilon)(96+62\epsilon-9\epsilon^2+\epsilon^3)\ge4.2\,(3+\epsilon)(24+27\epsilon-\epsilon^2)^2 ,
$$

and the left side minus the right side equals $3110.4+4363.2\,\epsilon-937.8\,\epsilon^2-1378.8\,\epsilon^3+61.2\,\epsilon^4+31.8\,\epsilon^5$, which is at least $3110.4+(4363.2-2316.6)\epsilon>0$ for $0\le\epsilon\le1$.

Thus $M-U\ge\tau(M-3)^2$ whenever $\frac{3+\sqrt3}2\le M\le2\sqrt3$, and in particular $U\le M$. It remains to deduce the inequality of the fifth step. Put $d_*=|M-3|/3\le0.2114$; the fifth step reduced everything to the case $d=d_*$. The binomial series gives $\varkappa(d_*)-1=\sum_{j\ge1}\binom{p'}{2j}d_*^{2j}$ with $\binom{p'}2=(q+1)/(2q^2)$; the ratio of consecutive coefficients, $(2j-p')(2j+1-p')/((2j+1)(2j+2))$, lies between $0$ and $1$ and is at most $\frac5{54}$ for $j=1$, because $p'\ge\frac43$. Hence $\varkappa(d_*)-1\le\frac{q+1}{2q^2}d_*^2\bigl[1+\frac5{54}\frac{d_*^2}{1-d_*^2}\bigr]\le1.005\,\frac{q+1}{2q^2}d_*^2$. Let $\xi=\frac2M(\varkappa(d_*)-1)$; then $\xi\le1.005\,\frac{q+1}{9q^2}\cdot\frac{(M-3)^2}M$. Here $(q+1)/q^2\le\frac34$, and $(M-3)^2/M$ is decreasing for $M\le3$ and increasing for $M\ge3$, with values below $0.17$ and $0.07$ at the two ends of the interval, so $\xi\le0.0143$. By the mean value theorem, $(1+\xi)^q-1\le q\xi(1+\xi)^{q-1}\le1.0143^2\,q\xi$. Therefore

$$
U\bigl[(1+\xi)^q-1\bigr]\le M\cdot1.0143^2\,q\xi\le1.005\cdot1.0143^2\cdot\frac{q+1}{9q}(M-3)^2\le\tau(M-3)^2\le M-U ,
$$

that is, $(1+\xi)^q\le M/U$ (note that $U>3-a>1$). This proves the real side. As in the affine-hull argument of [E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten), Helly's theorem then shows that for $3\le p\le4$ finitely many points lying in one two-dimensional real affine subspace of $L_p(m)$ have a center in that plane satisfying the same bound, whatever their number.

The condition $p\le4$ cannot be dropped. Take three functions $x_1,x_2,x_3$ of norm one with pairwise disjoint supports, so that $\Delta_p=2$. For every point $z=\sum_i\nu_ix_i$ of their affine plane, with $\sum_i\nu_i=1$, we have $\|x_i-z\|_p^p=|1-\nu_i|^p+\sum_{j\ne i}|\nu_j|^p$, and the average of the three is $\frac13\sum_i\bigl(|1-\nu_i|^p+2|\nu_i|^p\bigr)$. The function $\nu\mapsto|1-\nu|^p+2|\nu|^p$ is convex, so this average is at least its value $(2^p+2)/3^p$ at $\nu=\frac13$. Hence $\max_i\|x_i-z\|_p^p\ge\frac{1+2^{p-1}}{3^p}\Delta_p$. For $p>4$ we have $3^{p/2}<1+2^{p-1}$, so the right side is strictly larger than $\Delta_p/(1+2^{p-1})$, while some center in the ambient space still stays within the latter bound. Thus, for $p\ge2$, every three sites admit a center in their triangle within the bound $\Delta_p/(1+2^{p-1})$ exactly when $p\le4$. The case $2\le p<3$ is treated in the next derivation, which also shows that for $p\ge4$ the coefficient $\frac{1+2^{p-1}}{3^p}$ is sufficient.

Finally, the matrix side. It uses a literature result, not formalized in this book: for Hermitian matrices $H_1,H_2$ of the same order there is a positive measure $\mu_{H_1,H_2}$ on the plane $\mathbb R^2$ such that for every $p>0$ and all real $y_1,y_2$

$$
\operatorname{Tr}|y_1H_1+y_2H_2|^p=p(p+1)\int_{\mathbb R^2}|y_1u_1+y_2u_2|^p\,d\mu_{H_1,H_2}(u_1,u_2);
$$

consequently the span of any two elements of $S_p$ is isometric to a subspace of some $L_p(\mu)$ (O. Heinävaara, *Tracial joint spectral measures*, [arXiv:2310.03227v1, Theorem 1.4 and Corollary 1.5](https://arxiv.org/abs/2310.03227v1)). Let $X_1,X_2,X_3$ be Hermitian matrices of the same order and take $H_1=X_1-X_3$ and $H_2=X_2-X_3$. In the real space $L_p(\mu_{H_1,H_2})$ take the functions $x_1=(p(p+1))^{1/p}u_1$, $x_2=(p(p+1))^{1/p}u_2$ and $x_3=0$. The displayed identity says that every real linear combination of the differences $x_i-x_j$ has the same norm as the same combination of the differences $X_i-X_j$ has in the Schatten norm. Applying the result above to these three functions gives $z=\sum_i\nu_ix_i$ with $\nu_i\ge0$ and $\sum_i\nu_i=1$; with $Z=\sum_i\nu_iX_i$, the norm of $X_i-Z=\sum_j\nu_j(X_i-X_j)$ equals $\|x_i-z\|_p$, so $\max_i\|X_i-Z\|_p^p\le\Delta_p(X)/(1+2^{p-1})$. General complex matrices are replaced by the Hermitian matrices $\begin{pmatrix}0&X\\X^*&0\end{pmatrix}$; then $Z$ has the same shape, and its upper right block is a center for the original list. The passage to $S_p$ is the same as for exponents from two to three in [E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten). Hence $J_3(S_p)^p\le1/(1+2^{p-1})$ for $3\le p\le4$, while the lower bound $J_3(S_p)\ge J_3(L_p)$ was obtained for every $p>1$ at the end of that derivation. For $p=3$ and $p=4$ the equality was proved in E.8.1.20.5 without the literature result; for $3<p<4$ it depends on it.

**Three sites with the center in their triangle, at every exponent from two on (`manual derivation`, with one literature result on the matrix side for $p>3$).** For real $p\ge2$ put

$$
t_p=\frac1{1+2^{p-1}}\quad(2\le p\le4),\qquad t_p=\frac{1+2^{p-1}}{3^p}\quad(p\ge4).
$$

Both expressions equal $1/9$ at $p=4$, and by the sign of $1+2^{p-1}-3^{p/2}$ found in [E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten), $t_p$ is always the larger of the two. For every positive measure $m$ and any three functions $x_1,x_2,x_3$ in the real space $L_p(m)$, the triangle with these vertices contains a point $z$ with

$$
\max_i\|x_i-z\|_p^p\le t_p\,\Delta_p .
$$

Among the coefficients valid for all $m$, $t_p$ is the least. For $2\le p\le4$ this follows from $J_3(L_p)^p=1/(1+2^{p-1})$. For $p\ge4$, three functions of equal nonzero norm with pairwise disjoint supports attain equality: the average cost computed for them above gives the lower bound $\frac{1+2^{p-1}}{3^p}\Delta_p$, and at the centroid all three costs equal this value. This derivation is not formalized and is not counted as Lean-verified.

Consider first $2\le p\le3$. A center in the affine hull was found in [E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten) with the same coefficient $t_p$, also for three Hermitian matrices. The following fact about planes is classical, and it moves the center into the triangle. Let $V$ be a two-dimensional real normed space, let $x_1,\ldots,x_n\in V$, and let $\mathcal K$ be their convex hull. If some $z\in V$ satisfies $\|x_i-z\|\le\varrho$ for every $i$, then so does some point of $\mathcal K$.

Here is the proof. The points $z$ meeting all these conditions form a compact convex set $\mathcal B$. Suppose that $\mathcal B$ and $\mathcal K$ are disjoint. Take a line $L$ separating them strictly, and let $l\ne0$ be its direction. By the Hahn-Banach theorem there is a linear functional $f$ of norm one with $f(l)=\|l\|$. Let $v\ne0$ span the kernel of $f$. Since $f(l)\ne0$, the vector $v$ is not parallel to $L$, and $\|tl+sv\|\ge|f(tl+sv)|=\|tl\|$ for all real $t,s$. So for fixed $t$ the convex function $s\mapsto\|tl+sv\|$ has its minimum at $s=0$, and it is non-increasing for $s\le0$. Take $z\in\mathcal B$ and move it along $v$ to the point $z'=z-\sigma v$ of $L$, with the sign of $v$ chosen so that $\sigma>0$. Every $x_i$ lies strictly on the other side of $L$, so $x_i-z'=tl+sv$ with $s<0$, while $x_i-z=tl+(s-\sigma)v$. From $s-\sigma<s<0$ we get $\|x_i-z'\|\le\|x_i-z\|\le\varrho$. The same $v$ serves all sites, so $z'\in\mathcal B\cap L$, which contradicts the strict separation.

If the affine hull of the three sites has dimension two, this fact applied to the center in the affine hull gives a center in the triangle. If the dimension is at most one, the midpoint of the two sites farthest apart has cost at most $2^{-p}\Delta_p\le t_p\Delta_p$. This step uses only the norm on the affine hull, so it holds equally for three Hermitian matrices and needs no literature result. For $3\le p\le4$ the preceding derivation gives a center in the triangle directly.

Now let $p\ge4$. The following notation is local to this proof. Put $q=p-1\ge3$, $h=2^q-2\ge6$, $\varepsilon=2^{-q}\le\frac18$, $D=\Delta_p^{1/p}$ and $\rho=t_p^{1/p}$. From $3^{p/2}\le1+2^{p-1}$ we get $\rho\ge3^{-1/2}$. The first step of the preceding derivation holds for this $\rho$ as well, so it suffices to prove that for all weights with $\mu_i\ge0$ and $\sum_i\mu_i=1$ the triangle contains $z$ with $\sum_i\mu_i\|x_i-z\|_p\le\rho D$. If some $\mu_k\ge1-\rho$, take $z=x_k$. Otherwise, as in the fifth step of the preceding derivation, choose $k$ maximizing $|\mu_k-\frac13|$ and put $M=2/(1-\mu_k)$. Then

$$
\frac{3+\sqrt3}2\le M\le2\sqrt3,\qquad \mu_k=\frac{M-2}M,\qquad \mu_i+\mu_j=\frac2M,\qquad d=\frac{|\mu_i-\mu_j|}{\mu_i+\mu_j}\le\frac{|M-3|}3 .
$$

The first step is a pointwise inequality. For $r>0$ put $\beta=r/(2+r)$ and $z=\frac{1-\beta}2(x_i+x_j)+\beta x_k$, and define $b$, $Y$ and $Y_*$ by

$$
\begin{aligned}
b&=\frac rh\bigl[(1+r)^q-1-r^q\bigr],\qquad (2+r)^pY=r^p+2^qb,\\
(2+r)^pY_*&=\tfrac12(2+r)\bigl[(1+r)^q+1\bigr]-\tfrac12r^p-2^{q-1}b .
\end{aligned}
$$

Then for all real numbers $x_1,x_2,x_3$

$$
|x_i-z|^p+|x_j-z|^p+b\,|x_k-z|^p\le Y\bigl(|x_i-x_k|^p+|x_j-x_k|^p\bigr)+Y_*|x_i-x_j|^p .
$$

As in the second step of the preceding derivation, express the differences through $\sigma=\frac12(x_i+x_j)-x_k$ and $t=\frac{x_i-x_j}{2\sigma}$. For $\sigma\ne0$ the inequality is $G(t)\ge b(1-\beta)^p$ with

$$
G(t)=Y\bigl(|1+t|^p+|1-t|^p\bigr)+2^pY_*|t|^p-|\beta+t|^p-|\beta-t|^p .
$$

For $\sigma=0$ it is $2Y+2^pY_*\ge2$, which follows from $G(t)\ge b(1-\beta)^p$ after division by $|t|^p$ as $t\to\infty$. Direct substitution shows that $b,Y,Y_*$ are chosen so that $G(0)=G(1)=b(1-\beta)^p$ and $G'(1)=0$.

The function $G$ is even. Let $\varphi_1(s)=(1+s)^q+(1-s)^q$ for $0<s\le1$ and $\varphi_1(s)=(1+s)^q-(s-1)^q$ for $s\ge1$. Then for $t>0$ and $s=1/t$

$$
G'(t)=p\,t^q\,g(s),\qquad g(s)=2^pY_*+Y\varphi_1(s)-\varphi_1(\beta s).
$$

With $\theta=q-1\ge2$ and $\lambda(s)=(1+s)^\theta-|1-s|^\theta>0$ we have $\varphi_1'=q\lambda$, so

$$
g'(s)=q\,\lambda(s)\Bigl[Y-\beta\,\frac{\lambda(\beta s)}{\lambda(s)}\Bigr].
$$

Let first $p>4$, that is, $\theta>2$. We show that $\upsilon(s)=s\lambda'(s)/\lambda(s)$ is strictly increasing on $(0,\infty)$. For $0<s<1$ put $s=\tanh y$; then $\lambda=2\sinh(\theta y)/(\cosh y)^\theta$, and hence

$$
\upsilon(s)=\frac{\theta\sinh y\,\cosh((\theta-1)y)}{\sinh(\theta y)}=\frac\theta2\Bigl[1-\frac{\sinh((\theta-2)y)}{\sinh(\theta y)}\Bigr].
$$

For $0<a<c$ the logarithmic derivative of $\sinh(ay)/\sinh(cy)$ is $a\coth(ay)-c\coth(cy)$, which is negative because $w\mapsto w\coth w$ is strictly increasing for $w>0$. So $\upsilon$ is strictly increasing on $(0,1)$. From $\lambda(1/s)=s^{-\theta}\lambda(s)$ we get $\upsilon(1/s)=\theta-\upsilon(s)$, so it is strictly increasing on $(1,\infty)$ too, and it is continuous at $s=1$ because $\lambda$ is continuously differentiable.

Hence $\lambda(\beta s)/\lambda(s)$ is strictly decreasing, $g'$ changes sign at most once, and then only from negative to positive, so $g$ has at most two zeros. Since $G'(1)=0$, one of them is $s=1$. By $G(0)=G(1)$ and Rolle's theorem $G'$ has a zero in $(0,1)$, so the other zero $s_0$ of $g$ is larger than $1$. Therefore $g$ is positive on $(0,1)$, negative on $(1,s_0)$ and positive on $(s_0,\infty)$. In terms of $t$, $G$ increases on $[0,1/s_0]$, decreases on $[1/s_0,1]$ and increases on $[1,\infty)$, and its minimum is $G(0)=G(1)$. For $p=4$ fix $r$ and let $p\downarrow4$; the same inequality follows by continuity.

The second step is integration and Hölder's inequality. In $r$, $b$ is continuous and increases from $0$ to $\infty$, with $b=1$ at $r=1$, so $r$ can be chosen with $2+b=M$. Then $\mu_k=b/M$. Clearly $Y>0$; the third step will show that $Y_*>0$ for this $r$. Integrating the pointwise inequality gives $\|x_i-z\|_p^p+\|x_j-z\|_p^p+b\|x_k-z\|_p^p\le UD^p$ with

$$
U=2Y+Y_*=\frac{\mathcal V}{(2+r)^p},\qquad \mathcal V=\tfrac12\bigl[3r^p+3\cdot2^qb+(2+r)\bigl((1+r)^q+1\bigr)\bigr].
$$

Put $s=r-1$, $B=(1+s/3)^{q+1}$ and $\widetilde U=U/t_p=\mathcal V/((2^q+1)B)$, where the last equality uses $2+r=3(1+s/3)$. With $p'=1+1/q$ and $\varkappa(d)=\frac12\bigl[(1+d)^{p'}+(1-d)^{p'}\bigr]$ as before, the Hölder inequality in the fourth step of the preceding derivation gives $\sum_l\mu_l\|x_l-z\|_p\le\rho D$ as soon as

$$
(1+\xi)^q\le\frac M{\widetilde U},\qquad \xi=\frac2M\Bigl(\varkappa\bigl(\tfrac{|M-3|}3\bigr)-1\Bigr).
$$

Here the monotonicity of $\varkappa$ has been used. Let $y=b-1=M-3$ and $\tau=1.05\,(q+1)/(9q)\le\frac7{45}$. The condition follows from

$$
M-\widetilde U\ge\tau y^2 ,
$$

which we call the scalar inequality. Indeed, put $d_*=|y|/3$, so that $d_*^2\le0.0447$. In the binomial series $\varkappa(d_*)-1=\sum_{j\ge1}\binom{p'}{2j}d_*^{2j}$ we have $\binom{p'}2=(q+1)/(2q^2)$; the first ratio of consecutive coefficients is $(2-p')(3-p')/12\le\frac16$, and all later ratios lie between $0$ and $1$. So

$$
\varkappa(d_*)-1\le\frac{q+1}{2q^2}\,d_*^2\Bigl[1+\frac16\cdot\frac{d_*^2}{1-d_*^2}\Bigr]\le1.0078\,\frac{q+1}{2q^2}\,d_*^2,\qquad
\xi\le1.0078\,\frac{q+1}{9q^2}\cdot\frac{y^2}M .
$$

In the range of $M$ we have $y^2/M\le0.17$, and $(q-1)(q+1)\le q^2$, so $(q-1)\xi\le0.0192$ and $(1+\xi)^q-1\le q\xi(1+\xi)^{q-1}\le q\xi e^{(q-1)\xi}\le1.0194\,q\xi$. The scalar inequality gives $\widetilde U\le M$. Therefore $\widetilde U\bigl[(1+\xi)^q-1\bigr]\le1.0078\cdot1.0194\cdot\frac{q+1}{9q}y^2\le\tau y^2\le M-\widetilde U$, which is the required condition.

The third step rewrites the scalar inequality. The range of $r$ is determined by $0.3660\le b\le1.46411$. Put

$$
\alpha=\Bigl(\frac{1+r}2\Bigr)^q=\Bigl(1+\frac s2\Bigr)^q,\qquad \delta=\frac{1+r^q-2\alpha}h .
$$

By convexity $\delta\ge0$. From $r\le\bigl(\frac{1+r}2\bigr)^2$ we get $r^q\le\alpha^2$, so $\delta\le(\alpha-1)^2/h$. Eliminating $r^q$ from the definitions gives

$$
b=r(\alpha-\delta),\qquad 2^{-q}\mathcal V=(1+2r)\alpha+\varepsilon(3b+1-r).
$$

In particular $b\le r\alpha$, so $2^{-q}(2+r)^pY_*\ge\alpha-\frac r2\varepsilon r^q\ge\alpha\bigl(1-\frac{\varepsilon}2r\alpha\bigr)$. We shall see below that $r\alpha\le1.515$, hence $Y_*>0$. With $N=2+b-\tau y^2$, the scalar inequality multiplied by $(1+\varepsilon)B$ becomes

$$
\mathcal J=(1+\varepsilon)NB-(1+2r)\alpha-\varepsilon(3b+1-r)\ge0 .
$$

Put further $g_*=r^{1/3}$, $w=(r\alpha)^{1/3}$ and $u=(r\alpha^2)^{1/3}$, and write $B=u(1+\zeta)$. Direct expansion gives three identities:

$$
\begin{aligned}
\mathcal M&:=(2+r\alpha)u-(1+2r)\alpha=u\Bigl[(w-1)^2(w+2)-\frac{w(g_*-1)^2(1+2g_*)}{g_*^2}\Bigr],\\
&(2+r\alpha)u-3r\alpha-1+r=\mathcal M-s(\alpha-1),\\
B^3&=r\alpha^2(1+\chi_1)(1+\chi_2)^q,\qquad
\chi_1=\frac{s^2(\frac13+\frac s{27})}{1+s},\qquad
\chi_2=\frac{s^2(\frac1{12}+\frac s{27})}{(1+\frac s2)^2}.
\end{aligned}
$$

The third gives $\zeta\ge0$, so $(1+\varepsilon)(1+\zeta)\ge1+\varepsilon+\zeta$. From $|y|\le0.6340$ and $\tau<1$ we get $N=3+y-\tau y^2>0$. Inserting $b=r\alpha-r\delta$ gives

$$
\mathcal J\ge(1+\varepsilon)\bigl[\mathcal M-\tau y^2u\bigr]+\zeta Nu-r\delta u+\varepsilon r\delta(3-u)-\varepsilon s(\alpha-1).
$$

In each of the two cases below we prove $\mathcal M-\tau y^2u\ge0$ and $u\le3$, so the factor $1+\varepsilon$ in the first term and the whole fourth term can be dropped. For $s=0$ we have $b=\alpha=B=1$ and $\mathcal J=0$.

The fourth step treats $s>0$. Put $x=qs/2\ge\frac32s$. The function $(1+r)^q-1-r^q$ is convex in $r$, and its tangent line at $r=1$ gives $b\ge r(1+x)\ge(1+s)(1+\frac32s)$. From $b\le1.46411$ we get $s<0.169$ and $x\le0.4642$, hence $\alpha\le e^x<1.6$. Moreover $\alpha-\frac16(\alpha-1)^2\le\alpha-\delta=b/r\le1.46411$, and the left side increases for $\alpha<4$, so $\alpha\le1.507$. Then $r\alpha=b+r\delta$ gives $r\alpha\le1.515$, so $1\le w\le1.1486$ and $1\le u\le3$. The terms are estimated as follows.

First, $\mathcal M-\tau y^2u$. From $0\le y\le w^3-1$ we get $y^2\le(w-1)^2(w^2+w+1)^2$; the function $w+2-\frac7{45}(w^2+w+1)^2$ is decreasing for $w\ge1$ and is at least $1.277$ at $w=1.1486$. From $\alpha\ge r^{q/2}\ge r^{3/2}$ we get $w\ge g_*^{5/2}\ge1+\frac52(g_*-1)$, and $(1+2g_*)/g_*^2\le3$, so $w(g_*-1)^2(1+2g_*)/g_*^2\le1.1486\cdot3\cdot\frac4{25}(w-1)^2\le0.552\,(w-1)^2$. Finally $r\alpha\ge(1+s)(1+x)\ge1+x+s$ and $w^2+w+1\le3.468$, so $w-1\ge(x+s)/3.468$. With $1.277-0.552=0.725$ this gives

$$
\mathcal M-\tau y^2u\ge0.0602\,u\,(x+s)^2=0.0602\,u\,x^2\Bigl(1+\frac2q\Bigr)^2 .
$$

Next, $\zeta$. On $0<s<0.169$ the quotients $\chi_1/s^2$ and $\chi_2/s^2$ are decreasing, so they are at least $0.290$ and $0.076$, and $\chi_1\le s^2/3<0.01$. The bound $(1+\chi)^{1/3}\ge1+\frac\chi3-\frac{\chi^2}9$ for $\chi\ge0$ and Bernoulli's inequality $(1+\chi_2)^{q/3}\ge1+\frac q3\chi_2$ give $\zeta\ge(0.0945+0.0236\,q)s^2$. Since $0\le y<1$, also $N\ge3$. With $s=2x/q$ this gives $\zeta N\ge(1.134/q^2+0.283/q)x^2$.

Finally, the logarithmic mean is at most the arithmetic mean, so $\alpha-1\le\frac{1+\alpha}2\ln\alpha\le\frac{1+\alpha}2x$. Also $\frac14r(1+\alpha)^2=\frac14\bigl(r+2r\alpha+(r\alpha)^2/r\bigr)\le1.582$, because $r+1.515^2/r$ is decreasing for $1\le r<1.515$. So $r\delta\le1.582\,x^2/h$ and $\varepsilon s(\alpha-1)\le2.51\,\varepsilon x^2/q$. Together, using $u\ge1$,

$$
\frac{\mathcal J}{u\,x^2}\ge0.0602\Bigl(1+\frac2q\Bigr)^2+\frac{1.134}{q^2}+\frac{0.283}q-\frac{1.582}{2^q-2}-\frac{2.51}{q\,2^q}.
$$

After multiplication by $q^2$ the positive part is increasing in $q$; for $q\ge3$ the functions $q^2/(2^q-2)$ and $q/2^q$ are decreasing, because $2/q<\ln2$. At $q=3$ the positive part is $3.488$ and the negative part is at most $3.315$ in absolute value. Hence $\mathcal J>0$.

The fifth step treats $s<0$. Put $\varsigma=-s>0$ and $\eta=1-\alpha>0$. Since $q\ge3$, $0.3660\le b\le r\alpha\le r\bigl(\frac{1+r}2\bigr)^3$, and the right side is below $0.3650$ at $r=0.65$, so $r>0.65$ and $\varsigma<0.35$; moreover $\alpha\ge r\alpha\ge0.366$, $w<1$ and $u<1$. Put $\kappa_1=1-w$.

First, $\mathcal M-\tau y^2u$. From $r\delta\le\eta^2/6$ and $\eta\le1-r\alpha=1-w^3$ we get

$$
|y|=1-r\alpha+r\delta\le(1-w^3)\Bigl(1+\frac{1-w^3}6\Bigr)\le\kappa_1\Bigl(1+\frac{\kappa_1}2\Bigr)(3-3\kappa_1+\kappa_1^2)\le\kappa_1(3-1.5\kappa_1).
$$

So $\tau y^2\le\kappa_1^2(1.4-1.4\kappa_1+0.35\kappa_1^2)\le\kappa_1^2(1.4-\kappa_1)$, while $w+2=3-\kappa_1$, hence $\kappa_1^2(w+2)-\tau y^2\ge1.6\,\kappa_1^2$. Also $\alpha^{1/3}\le\frac{1+r}2$ gives $w\le\frac12g_*(1+g_*^3)$, that is, $\kappa_1\ge\frac12(1-g_*)(2+g_*+g_*^2+g_*^3)$. The term containing $g_*$ therefore satisfies

$$
\frac{w(g_*-1)^2(1+2g_*)}{g_*^2}\le\frac{2(1+g_*^3)(1+2g_*)}{g_*(2+g_*+g_*^2+g_*^3)^2}\,\kappa_1^2\le0.573\,\kappa_1^2 .
$$

The last inequality holds because the fraction is decreasing on $0.65^{1/3}\le g_*\le1$: the logarithmic derivative of its numerator is at most $2.24$ and that of its denominator is at least $2.99$; at the left end the fraction is below $0.573$. Also $\kappa_1\ge\frac13(1-r\alpha)=\frac13(\eta+\varsigma\alpha)$. Since $(1.6-0.573)/9\ge0.1141$, we get $\mathcal M-\tau y^2u\ge0.1141\,u\,(\eta+0.366\,\varsigma)^2$.

Next, the other terms. Here $\varsigma^2/3\le\chi_1<0.061$ and $\chi_2\ge\varsigma^2/12$. The function $1+\frac\chi3-\frac{\chi^2}9$ is increasing for $0\le\chi\le1$; using it at $\chi=\varsigma^2/3\le0.041$ gives $(1+\chi_1)^{1/3}\ge1+\frac{\varsigma^2}9\bigl(1-\frac{0.041}3\bigr)\ge1+0.1088\,\varsigma^2$, and as before $(1+\chi_2)^{q/3}\ge1+0.0277\,q\,\varsigma^2$. So $\zeta\ge(0.1088+0.0277\,q)\varsigma^2$. From $y\ge-0.634$ we get $N\ge2.303$. Also $r\delta\le\eta^2/h$, and $u^3=(r\alpha)^2/r\ge b^2$ gives $u\ge0.5116$.

Bernoulli's inequality gives $\eta\le q\varsigma/2$, so we can write $\varsigma=2n\eta/q$ with a real number $n\ge1$. By $(1+a)^2\ge1+2a$ for $a\ge0$, $(\eta+0.366\,\varsigma)^2=\eta^2(1+0.732\,n/q)^2\ge\eta^2(1+1.464\,n/q)$. Also $\varepsilon s(\alpha-1)=\varepsilon\varsigma\eta=2n\varepsilon\eta^2/q$, and $2/0.5116\le3.91$. Together,

$$
\frac{\mathcal J}{u\,\eta^2}\ge0.1141\Bigl(1+\frac{1.464\,n}q\Bigr)+n^2\Bigl(\frac1{q^2}+\frac{0.2548}q\Bigr)-\frac1{2^q-2}-\frac{3.91\,n}{q\,2^q}.
$$

For $n\ge1$ and $q\ge3$ the derivative of the right side in $n$ is positive, because $0.167+0.5096>3.91/8$. So it suffices to consider $n=1$. After multiplication by $q^2$ the positive part is increasing and the negative part is decreasing in absolute value; at $q=3$ they are at least $3.29$ and at most $2.97$ respectively. Hence $\mathcal J>0$. This proves the scalar inequality for every real $q\ge3$, and with it the claim for $p\ge4$.

Finitely many points in one two-dimensional real affine plane $V$ of $L_p(m)$, whatever their number, have a center in their convex hull within the same bound $t_p\Delta_p$, for every $p\ge2$. The sets $\{z\in V:\|x_i-z\|_p^p\le t_p\Delta_p\}$ are convex, and any three of them have a common point by the result for three sites, so by Helly's theorem all of them have a common point; the fact about planes above then moves this point into the convex hull.

On the matrix side the same conclusions hold, with Schatten norms in place of the norm of $L_p(m)$, for three Hermitian matrices of the same order and for finitely many Hermitian matrices in one two-dimensional real affine plane. For $2\le p\le3$ this was obtained above without a literature result. For $p>3$ it depends on the embedding theorem cited above, which is not formalized in this book: the center in the triangle has the form $\sum_i\nu_ix_i$, and the transfer described above turns it without change into a center in the triangle of the matrices. When the order is unrestricted, the coefficient $t_p$ cannot be lowered on the matrix side either, because diagonal matrices realize both extremal clouds with the same norms: the ordered-pair cloud of [E.8.1.20.3](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten) and the three functions with disjoint supports above. General complex matrices are replaced by Hermitian block matrices as above.

A center in the ambient space can only make the radius smaller, so for every real $p\ge4$

$$
3^{-p/2}\le J_3(S_p)^p\le\frac{1+2^{p-1}}{3^p}.
$$

The upper bound depends on the same literature result. The lower bound comes from the equilateral triangle formed by the three $2\times2$ matrices $\Sigma_1,\Sigma_2,\Sigma_3$ of [E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten) and does not depend on it. At $p=4$ both ends equal $1/9$. For $p>4$ the lower bound is strictly smaller than the upper one, and the position of $J_3(S_p)$ between them is not determined here. As $p\to\infty$ this upper bound tends to $\frac23$, while the lower bound stays at $3^{-1/2}$; the next paragraph gives another upper bound and the limit. These derivations are not formalized and are not counted as Lean-verified.

**The three-site constant as the exponent tends to infinity (`manual derivation`, with `NUM` certificates).** Write $J_3(S_\infty)$ for the three-site constant of complex matrices of arbitrary order in the operator norm. Then $J_3(S_\infty)=3^{-1/2}$; for every real $p\ge4$, $J_3(S_p)^p\le\frac73\,3^{-p/2}$, without a literature result, so $J_3(S_p)\to3^{-1/2}$ as $p\to\infty$, and for $p\ge11$ this upper bound is smaller than $(1+2^{p-1})/3^p$. The proof starts from an operator inequality. Let $E_1,E_2,E_3\ge0$ with $E_1+E_2+E_3=I$, and for $\{i,j,k\}=\{1,2,3\}$ put $N_k=E_i+E_j$, $D_k=E_i-E_j$ and $P_k=\frac19(3N_k^2-N_k+\frac13I-D_k^2)$. From $-N_k\le D_k\le N_k\le I$ and the Cauchy–Schwarz inequality, $D_k^2\le N_k$, so $0\le\frac13(N_k-\frac13I)^2\le P_k\le\frac7{27}I$; direct expansion gives $P_1+P_2+P_3=\frac13I$. For all vectors $h_1,h_2,h_3$ and $u=\sum_iE_ih_i$, $\sum_i\langle h_i-u,E_i(h_i-u)\rangle\le\sum_k\langle h_i-h_j,P_k(h_i-h_j)\rangle$: after a translation $h_i=\omega^ia+\omega^{-i}b$ with $\omega=e^{2\pi\mathrm i/3}$, and with $g=\sum_i\omega^iE_i$ and $t=g-\frac23g^{*2}$ one has $9P_k=I-\omega^{-k}t-\omega^kt^*$, and the right side minus the left side equals $\|ga\|^2+\|g^*b\|^2+\frac23\operatorname{Re}\langle ga,g^*b\rangle\ge0$. Now let $r=p/2$, with conjugate exponent $r'$ ($r'=1$ when $p=\infty$). Duality writes $\max_i\|X_i-Z\|_p^2$ as the maximum of $\sum_i\operatorname{Tr}s_i|X_i-Z|^2$ over the convex compact set $\{s_i\ge0,\ \sum_i\|s_i\|_{r'}\le1\}$. The sum is convex in $Z$ and linear in $s$, so by Sion's minimax theorem it suffices to find one center for each fixed $s$. Let $R=\sum_is_i$; on the range of $R$ take $E_i=R^{-1/2}s_iR^{-1/2}$ and $Z=\sum_iX_iR^{1/2}E_iR^{-1/2}$, and take $Z=0$ on its orthogonal complement. The operator inequality bounds the sum by $\max_{i<j}\|X_i-X_j\|_p^2\sum_k\|T_k\|_{r'}$, where $T_k=R^{1/2}P_kR^{1/2}\le\frac7{27}R$, $\sum_kT_k=\frac13R$ and $\|R\|_{r'}\le1$. For $p=\infty$, $\sum_k\|T_k\|_1=\frac13\operatorname{Tr}R\le\frac13$. For $4\le p<\infty$ one has $0<r'-1\le1$, so $x\mapsto x^{r'-1}$ is operator monotone and $\sum_k\operatorname{Tr}T_k^{r'}\le(\frac79)^{r'-1}\operatorname{Tr}(\frac13R)^{r'}$; Hölder's inequality then gives $\sum_k\|T_k\|_{r'}\le\frac13(\frac73)^{2/p}$. Finite-rank approximation carries the bound for finite $p$ to $S_p$. The lower bound uses the same $\Sigma_i$: for every $Z$, $6=\sum_i\operatorname{Tr}\Sigma_i(\Sigma_i-Z)\le2\sum_i\|\Sigma_i-Z\|_\infty$, while $\|\Sigma_i-\Sigma_j\|_\infty=\sqrt3$. Yet $3^{-1/2}$ is not the value at every $p>4$: $J_3(S_p)>3^{-1/2}$ for $p=6,8,10,12,14,16$ and for $p=18,20,24,32,40,64$. For even $p$, Hermitian matrices $A_i$, weights $m_i>0$ with sum one, $B=\sum_im_iA_i^{p-1}$ and $M\ge\max_i\|A_i\|_p$, convexity of $Z\mapsto\operatorname{Tr}(A_i-Z)^p$ shows that every center satisfies $\max_i\|A_i-Z\|_p^p\ge\sum_im_i\operatorname{Tr}A_i^p-2pM\sum_{a,b}|B_{ab}|$ (an optimal center can be taken Hermitian, with $\|Z\|_p\le2M$); for real symmetric witnesses of order three with $A_i$ and $m_i$ given by integers, the right side is compared with $\operatorname{Tr}(A_i-A_j)^p$ in exact integer arithmetic, and two independently written programs return the same decision (`NUM`). The witness for $p=6$ and a two-sided bound are in the next paragraph. The exact value of $J_3(S_p)$ at finite $p>4$ remains open. None of the derivations above is formalized, and none is counted as Lean-verified.

**Two-sided bound for the three-site constant at exponent six (`manual derivation`, certificate check `NUM`).** $0.577376\le J_3(S_6)\le0.577888$; more precisely, $1.000269\le27J_3(S_6)^6\le1.0056$. The upper bound uses no literature result. Take the lower bound first. For three matrices $X_i$ put $V=\min_Z\sum_i\|X_i-Z\|_6^6$ and $D=\sum_{i<j}\|X_i-X_j\|_6^6$, and let $Y_i=X_i\oplus X_{i+1}\oplus X_{i+2}$ with indices modulo three. Every $\|Y_i-Y_j\|_6^6$ equals $D$. Compressing any center to its diagonal blocks does not increase norms, and averaging over the three sites then gives $\max_i\|Y_i-W\|_6^6\ge V$. So $J_3(S_6)^6\ge V/D$. In units of $10^{-12}$ and in the order $(a_{11},a_{21},a_{22},a_{31},a_{32},a_{33})$, take the real symmetric matrices $(562043256905,-265553338487,-322703870274,\pm10^{12},0,-403589981612)$ and $(-1126672083321,530175646512,613865363718,0,0,799713413040)$; exact integer arithmetic gives $27V/D\ge1.000269665$ (`NUM`). Now the upper bound. By Sion's minimax theorem it suffices to find one center for each weight vector $\mu$, and after doubling the $X_i$ may be taken Hermitian. Divide the triangle of ordered weights into $29$ smaller triangles and use one center rule on each: the center is a point of the plane of the three sites plus $tW$, where $W$ minimizes an explicit quartic trace function and therefore satisfies a cubic matrix equation. Inside each small triangle the center does not depend on $\mu$, so $\sum_i\mu_i\operatorname{Tr}(X_i-Z)^6$ is affine in $\mu$ and only the three vertices need checking. At each vertex, modulo this cubic equation, $\sum_{i<j}\pi_{ij}\operatorname{Tr}(X_i-X_j)^6-\sum_i\mu_i\operatorname{Tr}(X_i-Z)^6$ is a sum of terms $\operatorname{Tr}Q^*Q$, each $Q$ a real linear combination of noncommutative words of length three, with $\pi_{ij}\ge0$ and $27\sum_{i<j}\pi_{ij}\le1.0056$. Two independently written programs verify the $87$ integer certificates in exact arithmetic (`NUM`). The exact value remains open; numerical searches found nothing larger than $0.5773762148$ (`NUM`), a value reached by the order-nine list built from a numerically optimized order-three triple of the shape above. None of the derivations above is formalized, and none is counted as Lean-verified.

**Numerical check (`NUM`).** For all real $p$ in $[4,40]$ and all corresponding $r$, the scalar inequality was checked in interval arithmetic with outward rounding, and no box failed; this check is separate from the manual proof above and is not a formal proof. On $2\times10^7$ random real triples with $p$ between $4$ and $21$ the pointwise inequality was not violated. In addition, for $p=2.5,3.5,4,5,6,8$, local searches over three points in $\ell_p^3,\ell_p^4,\ell_p^6$ and over Hermitian triples of orders two and three, with the center restricted to the triangle, found no cloud for which the $p$-th power of the ratio of radius to diameter exceeds $t_p$.
