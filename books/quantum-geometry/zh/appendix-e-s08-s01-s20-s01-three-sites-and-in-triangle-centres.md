# E.8.1.20.6 三点在指数三到四之间的常数与三角形内的中心 {#sec-appe-lp-jung-three-sites-triangle}

本页处理三个点，记号 $J_k$、$\Delta_p$、$L_p$ 与 $S_p$ 沿用 [E.8.1.20](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten)。第一段推导设指数在三到四之间：实空间中三点的三角形内总有达到最优常数的中心，再借助一条文献结果，矩阵空间的三点常数与实空间相同。第二段推导始终要求中心落在三角形内，对一切不小于二的指数求出最优系数，并由此得到 $p\ge4$ 时 $J_3(S_p)$ 的双侧界。第三段给出算子范数下的三点常数、一条不用文献结果的上界，以及若干偶数指数处严格大于 $3^{-1/2}$ 的精确证书。

**指数三到四之间的三点情形（`手工推导`，矩阵一侧另用一条文献结果）。** 设实数 $p$ 满足 $3\le p\le4$，$x_1,x_2,x_3$ 是正测度 $m$ 上实空间 $L_p(m)$ 中的三个函数，$\Delta_p=\max_{i,j}\|x_i-x_j\|_p^p$。则以 $x_1,x_2,x_3$ 为顶点的三角形内有一点 $z$，使

$$
\max_i\|x_i-z\|_p^p\le\frac{\Delta_p}{1+2^{p-1}} .
$$

结合本段末尾引用的嵌入定理，$3<p<4$ 时 $J_3(S_p)=J_3(L_p)$。于是三点时，两个常数在 $2\le p\le4$ 时相等，在 $p>4$ 时矩阵常数严格更大。这段推导未形式化，不计入 Lean 验证。

本段的记号只在本段使用。记 $q=p-1\in[2,3]$ 与 $h=2^q-2$，于是 $2^q=h+2$、$1+2^{p-1}=h+3$；再记 $D=\Delta_p^{1/p}$ 与 $\rho=(h+3)^{-1/p}$。要证的是三角形内有 $z$ 使 $\max_i\|x_i-z\|_p\le\rho D$。先注意 $\rho\ge3^{-1/2}$：它等价于 $3^{-q}+2(2/3)^q+(4/3)^q\le3$，左边是 $q$ 的凸函数，在 $q=2$ 处为 $25/9$，在 $q=3$ 处为 $3$。

第一步化为加权和。记三角形为 $\mathcal T$。只需证明：对任意满足 $\mu_i\ge0$、$\sum_i\mu_i=1$ 的权重，存在 $z\in\mathcal T$ 使 $\sum_i\mu_i\|x_i-z\|_p\le\rho D$。事实上，令 $\mathcal C$ 为这样的三元组 $(v_1,v_2,v_3)$ 的集合：存在 $z\in\mathcal T$，使 $\|x_i-z\|_p\le v_i$ 对每个 $i$ 成立。范数是凸函数，$\mathcal T$ 是紧集，所以 $\mathcal C$ 是闭凸集，并且把其中一点的任一坐标增大后仍在 $\mathcal C$ 内。设 $R_*$ 为 $\max_i\|x_i-z\|_p$ 在 $\mathcal T$ 上的最小值。若 $R_*>\rho D$，取 $R'$ 满足 $\rho D<R'<R_*$，则 $\mathcal C$ 与凸集 $\{v:v_i\le R'\text{ 对每个 }i\}$ 不相交。分离这两个凸集的线性泛函可写成 $\sum_i\mu_iv_i$，其中 $\mu_i\ge0$（因为 $\mathcal C$ 中的坐标可以任意增大），并可规范为 $\sum_i\mu_i=1$。它在第二个凸集上的上确界是 $R'$，所以对每个 $z\in\mathcal T$ 有 $\sum_i\mu_i\|x_i-z\|_p\ge R'>\rho D$，与所设矛盾。

第二步是一个逐点不等式。记 $\theta=q-1\in[1,2]$。对 $x>0$ 记 $\varphi(x)=(1+x)^q+(1-x)^q-2$（$x\le1$ 时）与 $\varphi(x)=(1+x)^q-(x-1)^q-2$（$x\ge1$ 时）。由 $t\mapsto t^q$ 的严格凸性，$\varphi$ 在 $(0,1]$ 上为正；它的导数是 $q\lambda$，其中 $\lambda(x)=(1+x)^\theta-|1-x|^\theta>0$，所以 $\varphi$ 递增。我们证明 $x\varphi'(x)/\varphi(x)$ 关于 $x$ 不增。对 $j\ge1$，二项式系数 $\binom{\theta}{2j+1}$ 的分子 $\theta(\theta-1)(\theta-2)\cdots(\theta-2j)$ 中，前两个因子非负，其余 $2j-1$ 个因子非正，所以 $\gamma_j=-\binom{\theta}{2j+1}\ge0$。于是 $0<x<1$ 时 $\lambda(x)=2x\bigl[\theta-\sum_j\gamma_jx^{2j}\bigr]$，$x>1$ 时 $\lambda(x)=2x^{\theta-1}\bigl[\theta-\sum_j\gamma_jx^{-2j}\bigr]$，两个方括号都为正。记 $\upsilon(x)=x\lambda'(x)/\lambda(x)$，则

$$
\upsilon(x)=1-\frac{2\sum_jj\,\gamma_jx^{2j}}{\theta-\sum_j\gamma_jx^{2j}}\quad(0<x<1),\qquad
\upsilon(x)=\theta-1+\frac{2\sum_jj\,\gamma_jx^{-2j}}{\theta-\sum_j\gamma_jx^{-2j}}\quad(x>1).
$$

两段各自不增。$\theta>1$ 时 $\lambda$ 连续可微，$\theta=1$ 时 $\upsilon$ 在 $x=1$ 处从 $1$ 降到 $0$，所以 $\upsilon$ 在 $(0,\infty)$ 上不增。因为 $x\to0$ 时 $\varphi(x)\to0$，有 $x\lambda(x)=\int_0^x(1+\upsilon(w))\lambda(w)\,dw\ge(1+\upsilon(x))\varphi(x)/q$，即 $x\varphi'/\varphi\ge1+\upsilon$；而 $x\varphi'/\varphi$ 的导数等于 $(q\lambda/\varphi)\bigl[1+\upsilon-x\varphi'/\varphi\bigr]\le0$。

固定 $0<\beta<1$，令 $Y=\varphi(1)/\varphi(1/\beta)$，于是 $0<Y<1$。对实数 $t$ 记

$$
G(t)=Y\bigl(|1+t|^p+|1-t|^p\bigr)+2(1-Y)|t|^p-|\beta+t|^p-|\beta-t|^p .
$$

则 $G(t)\ge G(\beta)$ 对每个实数 $t$ 成立。$G$ 是偶函数。记 $f(x)=x|x|^{q-1}$，则对 $t>0$ 与 $\sigma>0$ 有 $f(t+\sigma)+f(t-\sigma)-2f(t)=t^q\varphi(\sigma/t)$，所以 $t>0$ 时

$$
G'(t)=p\,t^q\,\varphi(1/t)\Bigl[Y-\frac{\varphi(\beta/t)}{\varphi(1/t)}\Bigr].
$$

刚才证明的单调性说明 $\log\varphi(e^y)$ 是 $y$ 的凹函数，所以比值 $\varphi(\beta/t)/\varphi(1/t)$ 关于 $t$ 不增，而它在 $t=\beta$ 处等于 $Y$。因此 $G$ 在 $(0,\beta]$ 上不增，在 $[\beta,\infty)$ 上不减。

现在设 $i,j,k$ 是三个指标，对实数 $x_1,x_2,x_3$ 取 $z=\frac{1-\beta}2(x_i+x_j)+\beta x_k$，并记 $b=G(\beta)/(1-\beta)^p$。令 $\sigma=\frac12(x_i+x_j)-x_k$ 与 $t'=\frac12(x_i-x_j)$，则 $x_i-x_k=\sigma+t'$、$x_j-x_k=\sigma-t'$、$x_i-x_j=2t'$、$x_i-z=\beta\sigma+t'$、$x_j-z=\beta\sigma-t'$、$x_k-z=-(1-\beta)\sigma$。$\sigma\ne0$ 时对 $t=t'/\sigma$ 用 $G(t)\ge G(\beta)$ 并乘以 $|\sigma|^p$；$\sigma=0$ 时下式两边都等于 $2|t'|^p$。于是

$$
Y\bigl(|x_i-x_k|^p+|x_j-x_k|^p\bigr)+(1-Y)\,2^{1-p}|x_i-x_j|^p\ge|x_i-z|^p+|x_j-z|^p+b\,|x_k-z|^p .
$$

对函数逐点使用并积分，得 $\|x_i-z\|_p^p+\|x_j-z\|_p^p+b\,\|x_k-z\|_p^p\le\bigl[2Y+(1-Y)2^{1-p}\bigr]D^p$。

第三步写出闭式。取 $\beta=r/(2+r)$，$r>0$，并记 $\psi(u)=(1+u)^q-u^q$ 与

$$
E(r)=(h+2)\,\psi(1/r)-2,\qquad B(r)=(h-r)(1+r)^q+r^{q+1}+(h+1)r+h .
$$

则 $\varphi(1)=h$，$\varphi(1/\beta)=\varphi(1+2/r)=E(r)$，所以 $Y=h/E$。再把它代入 $(2+r)^pG(\beta)=Y\bigl[2^p(1+r)^p+2^p-2r^p\bigr]-(2^p-2)r^p$ 并整理，得 $b=B/E$。记 $a=(2h+3)/(h+2)$ 与

$$
M=2+\frac BE,\qquad U=3+a\Bigl(\frac{h(h+3)}E-1\Bigr),
$$

则 $(h+3)\bigl[2Y+(1-Y)2^{1-p}\bigr]=U$，第二步的结论成为 $\|x_i-z\|_p^p+\|x_j-z\|_p^p+b\,\|x_k-z\|_p^p\le U D^p/(h+3)$。

第四步用 Hölder 不等式。设权重为 $\mu_k=b/M$、$\mu_i=(1+d)/M$、$\mu_j=(1-d)/M$，其中 $0\le d<1$。记 $p'=1+1/q$ 与 $\varkappa(d)=\frac12\bigl[(1+d)^{p'}+(1-d)^{p'}\bigr]$。把 $\mu_l\|x_l-z\|_p$ 写成 $\mu_lc_l^{-1/p}\cdot c_l^{1/p}\|x_l-z\|_p$，其中 $c_i=c_j=1$、$c_k=b$（第六步开头证明 $B>0$ 与 $E>0$，所以 $b=B/E>0$），由 Hölder 不等式，

$$
\Bigl(\sum_l\mu_l\|x_l-z\|_p\Bigr)^p\le\Bigl(\mu_i^{p'}+\mu_j^{p'}+\mu_k^{p'}b^{-1/q}\Bigr)^q\,\frac{U D^p}{h+3}=\Bigl[1+\frac2M\bigl(\varkappa(d)-1\bigr)\Bigr]^q\,\frac UM\cdot\frac{D^p}{h+3}.
$$

所以只要方括号的 $q$ 次幂不超过 $M/U$，就有 $\sum_l\mu_l\|x_l-z\|_p\le\rho D$。

第五步选取中心。给定权重 $\mu$。若某个 $\mu_k\ge1-\rho$，取 $z=x_k$，则 $\sum_l\mu_l\|x_l-x_k\|_p\le(1-\mu_k)D\le\rho D$。否则每个 $\mu_l$ 都在 $(2\rho-1,1-\rho)$ 内。取 $k$ 使 $|\mu_k-\frac13|$ 最大，并记 $d=|\mu_i-\mu_j|/(\mu_i+\mu_j)$。另外两个偏差 $\mu_i-\frac13$ 与 $\mu_j-\frac13$ 之和为 $-(\mu_k-\frac13)$，绝对值都不超过 $|\mu_k-\frac13|$，所以两者不异号，差的绝对值不超过 $|\mu_k-\frac13|$。第六步开头会看到 $M(r)$ 关于 $r$ 连续递增，$r\to0$ 时趋于 $2$，且 $M(1)=3$、$M(4/3)\ge\frac72$。由 $\rho\ge3^{-1/2}$，数 $2/(1-\mu_k)$ 落在 $\bigl(\frac1{1-\rho},\frac2\rho\bigr)\subset\bigl[\frac{3+\sqrt3}2,2\sqrt3\bigr]$ 内，所以有 $r\in(0,\frac43)$ 使 $M(r)=2/(1-\mu_k)$。这时 $\mu_k=b/M$、$\mu_i+\mu_j=2/M$，权重正是第四步的形式，并且 $d\le\frac M2\cdot\frac{2|M-3|}{3M}=|M-3|/3$。因为 $\varkappa$ 在 $[0,1)$ 上递增，全部归结为：对 $q\in[2,3]$ 与满足 $\frac{3+\sqrt3}2\le M(r)\le2\sqrt3$ 的 $r>0$，

$$
\Bigl[1+\frac2M\Bigl(\varkappa\bigl(\tfrac{|M-3|}3\bigr)-1\Bigr)\Bigr]^q\le\frac MU .
$$

第六步证明这个不等式。记 $g=qh/2$、$\alpha=(h+1)/(h+2)=1-2^{-q}\in[\frac34,\frac78]$（于是 $a=1+\alpha$）、$\epsilon=q-2\in[0,1]$、$\tau=1.05\,(q+1)/(9q)\le0.175$，以及 $S=B-h(h+3)$、$V=h(h+3)-E$。那么

$$
M-3=\frac{S+V}E,\qquad M-U=\frac{S-\alpha V}E .
$$

先列出所需的事实。其一，$h\ge q$：$2^q-2-q$ 在 $q=2$ 处为零且导数为正。其二，直接计算得 $B(1)=E(1)=h(h+3)$、$B'(1)=g(h+1)$、$B'(0)=(q+1)h$，以及 $B''(r)=q(1+r)^{q-2}\bigl[h(q-1)-2-(q+1)r\bigr]+q(q+1)r^{q-1}$。由中值定理 $(1+r)^\epsilon-r^\epsilon\le\epsilon r^{\epsilon-1}$，所以 $r^{q-1}\ge(r-\epsilon)(1+r)^\epsilon$，从而 $B''(r)\ge q(q-1)(h-q)(1+r)^{q-2}\ge0$。又 $B(0)=2h>0$，因此 $B$ 是凸的、递增的正函数。其三，$\psi'>0$、$\psi''=q(q-1)\bigl[(1+u)^{q-2}-u^{q-2}\bigr]\ge0$、$\psi'''=q(q-1)(q-2)\bigl[(1+u)^{q-3}-u^{q-3}\bigr]\le0$，且 $\psi(0)=1$、$\psi(1)=h+1$、$\psi'(1)=g$、$\psi''(1)=q(q-1)(h-2)/4$。因此 $E$ 关于 $r$ 递减且 $E>h$，$M$ 关于 $r$ 连续递增，$r\to0$ 时 $B\to2h$、$E\to\infty$、$M\to2$，而 $M(1)=3$。其四，$M(4/3)\ge\frac72$：由切线，$B(4/3)\ge h(h+3)+g(h+1)/3\ge h(4h+10)/3$；由 $\psi$ 的凸性，$\psi(3/4)\le\frac14\psi(0)+\frac34\psi(1)=(3h+4)/4$，所以 $E(4/3)\le h(3h+10)/4$；于是 $B/E\ge\frac43(4h+10)/(3h+10)$，右边关于 $h$ 递增，在 $h=2$ 处等于 $\frac32$。特别地，$M(r)\le2\sqrt3$ 时 $r<\frac43$。其五，$\psi''(1)/(2\psi'(1))=(q-1)(h-2)/(4h)\ge\epsilon/3$：交叉相乘后它是 $2^q(5-q)\ge4(q+1)$；函数 $q\ln2+\ln(5-q)-\ln(q+1)-\ln4$ 在 $q=2$ 与 $q=3$ 处为零，二阶导数 $(q+1)^{-2}-(5-q)^{-2}\le0$，所以它在 $[2,3]$ 上非负。

记 $t=r-1$ 与 $\delta=t/r=1-1/r$；$r\le1$ 时令 $K=0$，$r\ge1$ 时令 $K=\epsilon/3$。由 $B$ 的凸性，$S\ge S_0=g(h+1)\,t$。又 $V=(h+2)\bigl[\psi(1)-\psi(1/r)\bigr]$：$r\le1$ 时由 $\psi$ 的凸性，$r\ge1$ 时由 $\psi'''\le0$（在 $[1/r,1]$ 上 $\psi''\ge\psi''(1)$）与事实五，都有 $V\le V_0=g(h+2)(\delta-K\delta^2)$。由 $\alpha(h+2)=h+1$ 与 $t-\delta=t^2/r$，

$$
\begin{aligned}
S_0-\alpha V_0&=g(h+1)\frac{t^2}r\Bigl(1+\frac Kr\Bigr)\ge0,\\
S_0+V_0&=g\,t\Bigl[(h+1)+\frac{h+2}r(1-K\delta)\Bigr],\\
h(h+3)-V_0&=g\Bigl[\frac{2(h+3)}q-(h+2)(\delta-K\delta^2)\Bigr].
\end{aligned}
$$

令 $\Gamma(\varsigma,v)=\bigl(h(h+3)-v\bigr)(\varsigma-\alpha v)-\tau(\varsigma+v)^2$，则 $\Gamma(S,V)=E^2\bigl[(M-U)-\tau(M-3)^2\bigr]$。我们证明：在 $M(r)\le2\sqrt3$ 的条件下 $\Gamma(S,V)\ge\Gamma(S_0,V)\ge\Gamma(S_0,V_0)\ge0$。对 $\varsigma\in[S_0,S]$，$\partial\Gamma/\partial\varsigma$ 在 $(\varsigma,V)$ 处等于 $E-2\tau(\varsigma+V)\ge E\bigl(1-2\tau\max(M-3,0)\bigr)>0$，因为 $2\tau(M-3)\le0.35\cdot0.47$。这给出第一个不等号。对 $v\in[V,V_0]$，$-\partial\Gamma/\partial v$ 在 $(S_0,v)$ 处等于 $(S_0-\alpha v)+\alpha\bigl(h(h+3)-v\bigr)+2\tau(S_0+v)$，其中第一项不小于 $S_0-\alpha V_0\ge0$。$r\ge1$ 时 $S_0\ge0$、$v\ge V\ge0$，并且 $v\le V_0<g(h+2)/4<h(h+3)$（因为 $\delta<\frac14$ 而 $h(h+3)=2g(h+3)/q\ge\frac23g(h+3)$），三项都非负。$r\le1$ 时 $v\le V_0\le0$ 且 $|S_0|=\alpha r|V_0|\le\alpha|v|$，所以后两项之和不小于 $\alpha h(h+3)+|v|\bigl[\alpha-2\tau(1+\alpha)\bigr]\ge0$，因为 $\alpha(1-2\tau)\ge0.75\cdot0.65>0.35\ge2\tau$。这给出第二个不等号。

剩下证明 $\Gamma(S_0,V_0)\ge0$。$t=0$ 时它为零；$t\ne0$ 时除以 $g^2t^2$。先看 $r\le1$，这时 $K=0$。乘以 $r^2$ 后，要证的是 $(h+1)\bigl[\frac{2(h+3)}q\,r+(h+2)(1-r)\bigr]-\tau\bigl[(h+1)r+(h+2)\bigr]^2\ge0$。左边是 $r$ 的凹函数，所以只需看 $r=0$ 与 $r=1$。在 $r=0$ 处它等于 $(h+2)^2(\alpha-\tau)>0$。在 $r=1$ 处，除以 $(h+2)^2$ 并乘以 $9q$ 后它是 $18\alpha(2-\alpha)-1.05\,(q+1)(1+\alpha)^2$；这里 $\alpha(2-\alpha)=1-4^{-q}\ge\frac{15}{16}$，所以它不小于 $16.875-1.05\cdot4\cdot(15/8)^2>2$。

再看 $1\le r<\frac43$。记 $u=1/r\in(\frac34,1]$，于是 $\delta=1-u$、$K=\epsilon/3\le\frac13$。除以 $(h+2)^2$ 后，要证的是 $\mathcal N(u)\ge\tau\,\mathcal D(u)^2$，其中

$$
\mathcal N(u)=\alpha\,u(1+Ku)\Bigl[\frac{2(2-\alpha)}q-\delta+K\delta^2\Bigr],\qquad
\mathcal D(u)=\alpha+u(1-K\delta).
$$

在 $[\frac34,1]$ 上 $\mathcal N/\mathcal D^2$ 关于 $u$ 递增。方括号不超过 $2(2-\alpha)/q\le\frac54$，不小于 $\frac23-\frac14$，对 $u$ 的导数是 $1-2K\delta\ge1-K/2$，所以 $\mathcal N'/\mathcal N\ge1+\frac K{1+K}+\frac45\bigl(1-\frac K2\bigr)\ge\frac95+\frac7{20}K$。另一方面 $0<\mathcal D'=1-K+2Ku\le1+K$，且 $\mathcal D\ge\mathcal D(\frac34)\ge\frac34+\frac34\cdot\frac{11}{12}=\frac{23}{16}$，所以 $2\mathcal D'/\mathcal D\le\frac{32}{23}(1+K)$。两者之差不小于 $\frac{47}{115}-\frac{479}{460}K$，在 $K\le\frac13$ 时为正。因此只需看 $u=\frac34$，这时

$$
\frac{\mathcal N}{\mathcal D^2}=\frac{\alpha}{\bigl(\alpha+\frac34(1-\frac\epsilon{12})\bigr)^2}\cdot\frac34\Bigl(1+\frac\epsilon4\Bigr)\Bigl[\frac{2(2-\alpha)}q-\frac14+\frac\epsilon{48}\Bigr].
$$

由 $2^q$ 的凸性，$2^q\le4(1+\epsilon)$，即 $\alpha\le\alpha_1=(3+4\epsilon)/(4(1+\epsilon))$。第一个因子在 $\alpha\ge\frac34(1-\frac\epsilon{12})$ 时关于 $\alpha$ 递减，方括号也关于 $\alpha$ 递减，所以把 $\alpha$ 换成 $\alpha_1$ 只会使右边变小。代入 $\alpha_1$ 与 $q=2+\epsilon$，有 $\mathcal D=(24+27\epsilon-\epsilon^2)/(16(1+\epsilon))$，方括号为 $(96+62\epsilon-9\epsilon^2+\epsilon^3)/(48(1+\epsilon)(2+\epsilon))$，$\tau=1.05\,(3+\epsilon)/(9(2+\epsilon))$。乘以 $9216(1+\epsilon)^2(2+\epsilon)$ 后，$\mathcal N\ge\tau\mathcal D^2$ 成为

$$
9(3+4\epsilon)(4+\epsilon)(96+62\epsilon-9\epsilon^2+\epsilon^3)\ge4.2\,(3+\epsilon)(24+27\epsilon-\epsilon^2)^2 ,
$$

左边减右边等于 $3110.4+4363.2\,\epsilon-937.8\,\epsilon^2-1378.8\,\epsilon^3+61.2\,\epsilon^4+31.8\,\epsilon^5$，在 $0\le\epsilon\le1$ 时不小于 $3110.4+(4363.2-2316.6)\epsilon>0$。

这样，在 $\frac{3+\sqrt3}2\le M\le2\sqrt3$ 时有 $M-U\ge\tau(M-3)^2$，特别地 $U\le M$。最后由它推出第五步的不等式。记 $d_*=|M-3|/3\le0.2114$，第五步已把问题化到 $d=d_*$ 的情形。二项式级数给出 $\varkappa(d_*)-1=\sum_{j\ge1}\binom{p'}{2j}d_*^{2j}$，其中 $\binom{p'}2=(q+1)/(2q^2)$，相邻系数之比 $(2j-p')(2j+1-p')/((2j+1)(2j+2))$ 在 $0$ 与 $1$ 之间，$j=1$ 时不超过 $\frac5{54}$（因为 $p'\ge\frac43$）。所以 $\varkappa(d_*)-1\le\frac{q+1}{2q^2}d_*^2\bigl[1+\frac5{54}\frac{d_*^2}{1-d_*^2}\bigr]\le1.005\,\frac{q+1}{2q^2}d_*^2$。令 $\xi=\frac2M(\varkappa(d_*)-1)$，则 $\xi\le1.005\,\frac{q+1}{9q^2}\cdot\frac{(M-3)^2}M$。这里 $(q+1)/q^2\le\frac34$，而 $(M-3)^2/M$ 在 $M\le3$ 时递减、$M\ge3$ 时递增，在区间两端分别小于 $0.17$ 与 $0.07$，所以 $\xi\le0.0143$。由中值定理，$(1+\xi)^q-1\le q\xi(1+\xi)^{q-1}\le1.0143^2\,q\xi$。于是

$$
U\bigl[(1+\xi)^q-1\bigr]\le M\cdot1.0143^2\,q\xi\le1.005\cdot1.0143^2\cdot\frac{q+1}{9q}(M-3)^2\le\tau(M-3)^2\le M-U ,
$$

即 $(1+\xi)^q\le M/U$（注意 $U>3-a>1$）。实空间一侧证毕。同 [E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten) 中的仿射包论证一样，由 Helly 定理可知，$3\le p\le4$ 时，落在 $L_p(m)$ 的同一个二维实仿射子空间内的有限多个点，在这个平面内有中心满足同一个界，无论点数多少。

条件 $p\le4$ 不能去掉。取三个支集互不相交、范数为一的函数 $x_1,x_2,x_3$，则 $\Delta_p=2$。对它们的仿射平面内任一点 $z=\sum_i\nu_ix_i$（$\sum_i\nu_i=1$）有 $\|x_i-z\|_p^p=|1-\nu_i|^p+\sum_{j\ne i}|\nu_j|^p$，三者的平均是 $\frac13\sum_i\bigl(|1-\nu_i|^p+2|\nu_i|^p\bigr)$。函数 $\nu\mapsto|1-\nu|^p+2|\nu|^p$ 是凸的，所以这个平均不小于它在 $\nu=\frac13$ 处的值 $(2^p+2)/3^p$。因此 $\max_i\|x_i-z\|_p^p\ge\frac{1+2^{p-1}}{3^p}\Delta_p$。$p>4$ 时 $3^{p/2}<1+2^{p-1}$，所以右边严格大于 $\Delta_p/(1+2^{p-1})$，而环境空间中仍有中心满足后一个界。于是对 $p\ge2$，任意三点都有三角形内的中心满足界 $\Delta_p/(1+2^{p-1})$，当且仅当 $p\le4$；其中 $2\le p<3$ 的情形见下一段推导，那里还证明 $p\ge4$ 时系数 $\frac{1+2^{p-1}}{3^p}$ 已经足够。

最后是矩阵一侧。这里用到一条文献结果，未在本书形式化：对同阶 Hermitian 矩阵 $H_1,H_2$，平面 $\mathbb R^2$ 上有一个正测度 $\mu_{H_1,H_2}$，使得对每个 $p>0$ 与一切实数 $y_1,y_2$ 有

$$
\operatorname{Tr}|y_1H_1+y_2H_2|^p=p(p+1)\int_{\mathbb R^2}|y_1u_1+y_2u_2|^p\,d\mu_{H_1,H_2}(u_1,u_2);
$$

由此，$S_p$ 中任意两个元素的张成等距于某个 $L_p(\mu)$ 的子空间（O. Heinävaara, *Tracial joint spectral measures*, [arXiv:2310.03227v1, Theorem 1.4 与 Corollary 1.5](https://arxiv.org/abs/2310.03227v1)）。设 $X_1,X_2,X_3$ 是同阶 Hermitian 矩阵，取 $H_1=X_1-X_3$、$H_2=X_2-X_3$。在实空间 $L_p(\mu_{H_1,H_2})$ 中取函数 $x_1=(p(p+1))^{1/p}u_1$、$x_2=(p(p+1))^{1/p}u_2$ 与 $x_3=0$。上式说明，各差 $x_i-x_j$ 的每个实线性组合的范数，都等于各差 $X_i-X_j$ 的同一组合的 Schatten 范数。对这三个函数用上面的结论，得到 $z=\sum_i\nu_ix_i$（$\nu_i\ge0$，$\sum_i\nu_i=1$）；再令 $Z=\sum_i\nu_iX_i$，则 $X_i-Z=\sum_j\nu_j(X_i-X_j)$ 的范数等于 $\|x_i-z\|_p$，所以 $\max_i\|X_i-Z\|_p^p\le\Delta_p(X)/(1+2^{p-1})$。一般的复矩阵换成 Hermitian 矩阵 $\begin{pmatrix}0&X\\X^*&0\end{pmatrix}$，这时 $Z$ 仍是同一形状，它的右上块是原列表的中心；过渡到 $S_p$ 的论证与 [E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten) 中指数二到三的情形相同。所以 $3\le p\le4$ 时 $J_3(S_p)^p\le1/(1+2^{p-1})$，而下界 $J_3(S_p)\ge J_3(L_p)$ 已在那段推导的末尾对每个 $p>1$ 得到。$p=3$ 与 $p=4$ 时这个等式已在 E.8.1.20.5 中不依赖文献证出；$3<p<4$ 时的等式依赖上述文献结果。

**中心限制在三角形内的三点情形：一切不小于二的指数（`手工推导`，矩阵一侧在 $p>3$ 时另用一条文献结果）。** 对实数 $p\ge2$，令

$$
t_p=\frac1{1+2^{p-1}}\quad(2\le p\le4),\qquad t_p=\frac{1+2^{p-1}}{3^p}\quad(p\ge4).
$$

两个表达式在 $p=4$ 时都等于 $1/9$。由 [E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten) 中对 $1+2^{p-1}-3^{p/2}$ 的符号的讨论，$t_p$ 总是两者中较大的一个。对任意正测度 $m$，实空间 $L_p(m)$ 中任意三个函数 $x_1,x_2,x_3$ 的三角形内有一点 $z$，使

$$
\max_i\|x_i-z\|_p^p\le t_p\,\Delta_p .
$$

在对一切 $m$ 都成立的系数中，$t_p$ 最小。$2\le p\le4$ 时这由 $J_3(L_p)^p=1/(1+2^{p-1})$ 得出；$p\ge4$ 时，三个范数相等且不为零、支集互不相交的函数取到等号：上文对它们的平均代价计算给出下界 $\frac{1+2^{p-1}}{3^p}\Delta_p$，而重心处三个代价都等于这个值。这段推导未形式化，不计入 Lean 验证。

先看 $2\le p\le3$。[E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten) 已给出仿射包内的中心，系数同为 $t_p$，对三个 Hermitian 矩阵也成立。下面的平面事实是经典的，它把中心移进三角形。设 $V$ 为二维实赋范空间，$x_1,\ldots,x_n\in V$，$\mathcal K$ 为它们的凸包。若某个 $z\in V$ 对每个 $i$ 满足 $\|x_i-z\|\le\varrho$，则 $\mathcal K$ 中也有这样的点。

证明如下。所有满足这些条件的 $z$ 组成紧凸集 $\mathcal B$。假设 $\mathcal B$ 与 $\mathcal K$ 不相交，取一条直线 $L$ 严格分离两者，设 $l\ne0$ 是它的方向。由 Hahn–Banach 定理，有范数为一的线性泛函 $f$ 满足 $f(l)=\|l\|$。取 $v\ne0$ 张成 $f$ 的核。因为 $f(l)\ne0$，$v$ 不与 $L$ 平行，并且对一切实数 $t,s$ 有 $\|tl+sv\|\ge|f(tl+sv)|=\|tl\|$。所以固定 $t$ 时，凸函数 $s\mapsto\|tl+sv\|$ 在 $s=0$ 处取最小值，从而在 $s\le0$ 时不增。取 $z\in\mathcal B$，沿 $v$ 的方向把它移到 $L$ 上，得 $z'=z-\sigma v\in L$，并选 $v$ 的符号使 $\sigma>0$。每个 $x_i$ 都严格位于 $L$ 的另一侧，所以 $x_i-z'=tl+sv$，其中 $s<0$，而 $x_i-z=tl+(s-\sigma)v$。由 $s-\sigma<s<0$ 得 $\|x_i-z'\|\le\|x_i-z\|\le\varrho$。这个 $v$ 对所有点是同一个，所以 $z'\in\mathcal B\cap L$，与严格分离矛盾。

三点的仿射包为二维时，把这个事实用于仿射包内的中心，就得到三角形内的中心。仿射包维数不超过一时，取距离最远的两点的中点，代价不超过 $2^{-p}\Delta_p\le t_p\Delta_p$。这一步只用到仿射包上的范数，所以对三个 Hermitian 矩阵同样成立，不需要文献结果。$3\le p\le4$ 时，上一段推导直接给出三角形内的中心。

现在设 $p\ge4$。以下记号只在这个证明中使用。记 $q=p-1\ge3$、$h=2^q-2\ge6$、$\varepsilon=2^{-q}\le\frac18$，以及 $D=\Delta_p^{1/p}$、$\rho=t_p^{1/p}$。由 $3^{p/2}\le1+2^{p-1}$ 得 $\rho\ge3^{-1/2}$。上一段推导的第一步对这个 $\rho$ 照样成立，所以只需证明：对任意满足 $\mu_i\ge0$、$\sum_i\mu_i=1$ 的权重，三角形内有 $z$ 使 $\sum_i\mu_i\|x_i-z\|_p\le\rho D$。若某个 $\mu_k\ge1-\rho$，取 $z=x_k$ 即可。否则与上一段推导的第五步相同，取 $k$ 使 $|\mu_k-\frac13|$ 最大，并令 $M=2/(1-\mu_k)$，则

$$
\frac{3+\sqrt3}2\le M\le2\sqrt3,\qquad \mu_k=\frac{M-2}M,\qquad \mu_i+\mu_j=\frac2M,\qquad d=\frac{|\mu_i-\mu_j|}{\mu_i+\mu_j}\le\frac{|M-3|}3 .
$$

第一步是逐点不等式。对 $r>0$ 令 $\beta=r/(2+r)$，$z=\frac{1-\beta}2(x_i+x_j)+\beta x_k$，并定义 $b$、$Y$、$Y_*$：

$$
\begin{aligned}
b&=\frac rh\bigl[(1+r)^q-1-r^q\bigr],\qquad (2+r)^pY=r^p+2^qb,\\
(2+r)^pY_*&=\tfrac12(2+r)\bigl[(1+r)^q+1\bigr]-\tfrac12r^p-2^{q-1}b .
\end{aligned}
$$

则对一切实数 $x_1,x_2,x_3$，

$$
|x_i-z|^p+|x_j-z|^p+b\,|x_k-z|^p\le Y\bigl(|x_i-x_k|^p+|x_j-x_k|^p\bigr)+Y_*|x_i-x_j|^p .
$$

与上一段推导的第二步一样，用 $\sigma=\frac12(x_i+x_j)-x_k$ 与 $t=\frac{x_i-x_j}{2\sigma}$ 表示各差，$\sigma\ne0$ 时它就是 $G(t)\ge b(1-\beta)^p$，其中

$$
G(t)=Y\bigl(|1+t|^p+|1-t|^p\bigr)+2^pY_*|t|^p-|\beta+t|^p-|\beta-t|^p .
$$

$\sigma=0$ 时它是 $2Y+2^pY_*\ge2$，把 $G(t)\ge b(1-\beta)^p$ 除以 $|t|^p$ 并令 $t\to\infty$ 即得。直接代入可知，$b,Y,Y_*$ 的取法使 $G(0)=G(1)=b(1-\beta)^p$ 且 $G'(1)=0$。

$G$ 是偶函数。令 $\varphi_1(s)=(1+s)^q+(1-s)^q$（$0<s\le1$），$\varphi_1(s)=(1+s)^q-(s-1)^q$（$s\ge1$），则对 $t>0$ 与 $s=1/t$，

$$
G'(t)=p\,t^q\,g(s),\qquad g(s)=2^pY_*+Y\varphi_1(s)-\varphi_1(\beta s).
$$

记 $\theta=q-1\ge2$ 与 $\lambda(s)=(1+s)^\theta-|1-s|^\theta>0$，则 $\varphi_1'=q\lambda$，所以

$$
g'(s)=q\,\lambda(s)\Bigl[Y-\beta\,\frac{\lambda(\beta s)}{\lambda(s)}\Bigr].
$$

先设 $p>4$，即 $\theta>2$。我们证明 $\upsilon(s)=s\lambda'(s)/\lambda(s)$ 在 $(0,\infty)$ 上严格递增。$0<s<1$ 时令 $s=\tanh y$，则 $\lambda=2\sinh(\theta y)/(\cosh y)^\theta$，由此

$$
\upsilon(s)=\frac{\theta\sinh y\,\cosh((\theta-1)y)}{\sinh(\theta y)}=\frac\theta2\Bigl[1-\frac{\sinh((\theta-2)y)}{\sinh(\theta y)}\Bigr].
$$

对 $0<a<c$，$\sinh(ay)/\sinh(cy)$ 的对数导数是 $a\coth(ay)-c\coth(cy)$，它为负，因为 $w\mapsto w\coth w$ 在 $w>0$ 时严格递增。所以 $\upsilon$ 在 $(0,1)$ 上严格递增。由 $\lambda(1/s)=s^{-\theta}\lambda(s)$ 得 $\upsilon(1/s)=\theta-\upsilon(s)$，所以它在 $(1,\infty)$ 上也严格递增；它在 $s=1$ 处连续，因为 $\lambda$ 连续可微。

于是 $\lambda(\beta s)/\lambda(s)$ 严格递减，$g'$ 至多变号一次，且只能由负变正，所以 $g$ 至多有两个零点。由 $G'(1)=0$，其中一个是 $s=1$。由 $G(0)=G(1)$ 与 Rolle 定理，$G'$ 在 $(0,1)$ 内有零点，所以另一个零点 $s_0>1$。因此 $g$ 在 $(0,1)$ 上为正，在 $(1,s_0)$ 上为负，在 $(s_0,\infty)$ 上为正。换回 $t$，$G$ 在 $[0,1/s_0]$ 上递增，在 $[1/s_0,1]$ 上递减，在 $[1,\infty)$ 上递增，最小值就是 $G(0)=G(1)$。$p=4$ 时固定 $r$ 并令 $p\downarrow4$，由连续性得同一不等式。

第二步是积分与 Hölder 不等式。$b$ 关于 $r$ 连续递增，从 $0$ 增到 $\infty$，且 $r=1$ 时 $b=1$，所以可取 $r$ 使 $2+b=M$。这时 $\mu_k=b/M$。显然 $Y>0$；第三步将证明此时 $Y_*>0$。对逐点不等式积分，得 $\|x_i-z\|_p^p+\|x_j-z\|_p^p+b\|x_k-z\|_p^p\le UD^p$，其中

$$
U=2Y+Y_*=\frac{\mathcal V}{(2+r)^p},\qquad \mathcal V=\tfrac12\bigl[3r^p+3\cdot2^qb+(2+r)\bigl((1+r)^q+1\bigr)\bigr].
$$

记 $s=r-1$、$B=(1+s/3)^{q+1}$ 与 $\widetilde U=U/t_p=\mathcal V/((2^q+1)B)$，后一等式由 $2+r=3(1+s/3)$ 得出。沿用 $p'=1+1/q$ 与 $\varkappa(d)=\frac12\bigl[(1+d)^{p'}+(1-d)^{p'}\bigr]$，上一段推导第四步的 Hölder 不等式给出 $\sum_l\mu_l\|x_l-z\|_p\le\rho D$，只要

$$
(1+\xi)^q\le\frac M{\widetilde U},\qquad \xi=\frac2M\Bigl(\varkappa\bigl(\tfrac{|M-3|}3\bigr)-1\Bigr).
$$

这里已用到 $\varkappa$ 的递增性。令 $y=b-1=M-3$ 与 $\tau=1.05\,(q+1)/(9q)\le\frac7{45}$。这个条件可由

$$
M-\widetilde U\ge\tau y^2
$$

推出，称它为标量不等式。事实上，记 $d_*=|y|/3$，则 $d_*^2\le0.0447$。在二项式级数 $\varkappa(d_*)-1=\sum_{j\ge1}\binom{p'}{2j}d_*^{2j}$ 中，$\binom{p'}2=(q+1)/(2q^2)$，第一个相邻系数之比是 $(2-p')(3-p')/12\le\frac16$，其后各比值都在 $0$ 与 $1$ 之间。所以

$$
\varkappa(d_*)-1\le\frac{q+1}{2q^2}\,d_*^2\Bigl[1+\frac16\cdot\frac{d_*^2}{1-d_*^2}\Bigr]\le1.0078\,\frac{q+1}{2q^2}\,d_*^2,\qquad
\xi\le1.0078\,\frac{q+1}{9q^2}\cdot\frac{y^2}M .
$$

在 $M$ 的范围内 $y^2/M\le0.17$，又 $(q-1)(q+1)\le q^2$，所以 $(q-1)\xi\le0.0192$，$(1+\xi)^q-1\le q\xi(1+\xi)^{q-1}\le q\xi e^{(q-1)\xi}\le1.0194\,q\xi$。标量不等式给出 $\widetilde U\le M$，故 $\widetilde U\bigl[(1+\xi)^q-1\bigr]\le1.0078\cdot1.0194\cdot\frac{q+1}{9q}y^2\le\tau y^2\le M-\widetilde U$，即所要的条件。

第三步改写标量不等式。$r$ 的范围由 $0.3660\le b\le1.46411$ 确定。令

$$
\alpha=\Bigl(\frac{1+r}2\Bigr)^q=\Bigl(1+\frac s2\Bigr)^q,\qquad \delta=\frac{1+r^q-2\alpha}h .
$$

由凸性 $\delta\ge0$。由 $r\le\bigl(\frac{1+r}2\bigr)^2$ 得 $r^q\le\alpha^2$，所以 $\delta\le(\alpha-1)^2/h$。在定义中消去 $r^q$，得

$$
b=r(\alpha-\delta),\qquad 2^{-q}\mathcal V=(1+2r)\alpha+\varepsilon(3b+1-r).
$$

特别地 $b\le r\alpha$，所以 $2^{-q}(2+r)^pY_*\ge\alpha-\frac r2\varepsilon r^q\ge\alpha\bigl(1-\frac{\varepsilon}2r\alpha\bigr)$。下面会看到 $r\alpha\le1.515$，故 $Y_*>0$。记 $N=2+b-\tau y^2$，标量不等式乘以 $(1+\varepsilon)B$ 后成为

$$
\mathcal J=(1+\varepsilon)NB-(1+2r)\alpha-\varepsilon(3b+1-r)\ge0 .
$$

再令 $g_*=r^{1/3}$、$w=(r\alpha)^{1/3}$、$u=(r\alpha^2)^{1/3}$，并记 $B=u(1+\zeta)$。直接展开得到三个恒等式：

$$
\begin{aligned}
\mathcal M&:=(2+r\alpha)u-(1+2r)\alpha=u\Bigl[(w-1)^2(w+2)-\frac{w(g_*-1)^2(1+2g_*)}{g_*^2}\Bigr],\\
&(2+r\alpha)u-3r\alpha-1+r=\mathcal M-s(\alpha-1),\\
B^3&=r\alpha^2(1+\chi_1)(1+\chi_2)^q,\qquad
\chi_1=\frac{s^2(\frac13+\frac s{27})}{1+s},\qquad
\chi_2=\frac{s^2(\frac1{12}+\frac s{27})}{(1+\frac s2)^2}.
\end{aligned}
$$

第三式给出 $\zeta\ge0$，所以 $(1+\varepsilon)(1+\zeta)\ge1+\varepsilon+\zeta$。由 $|y|\le0.6340$ 与 $\tau<1$ 有 $N=3+y-\tau y^2>0$。代入 $b=r\alpha-r\delta$，得

$$
\mathcal J\ge(1+\varepsilon)\bigl[\mathcal M-\tau y^2u\bigr]+\zeta Nu-r\delta u+\varepsilon r\delta(3-u)-\varepsilon s(\alpha-1).
$$

下面两种情形都会证明 $\mathcal M-\tau y^2u\ge0$ 与 $u\le3$，所以右边第一项的因子 $1+\varepsilon$ 与第四项都可以舍去。$s=0$ 时 $b=\alpha=B=1$，$\mathcal J=0$。

第四步处理 $s>0$。记 $x=qs/2\ge\frac32s$。函数 $(1+r)^q-1-r^q$ 关于 $r$ 是凸的，在 $r=1$ 处的切线给出 $b\ge r(1+x)\ge(1+s)(1+\frac32s)$。由 $b\le1.46411$ 得 $s<0.169$ 与 $x\le0.4642$，于是 $\alpha\le e^x<1.6$。又 $\alpha-\frac16(\alpha-1)^2\le\alpha-\delta=b/r\le1.46411$，左边在 $\alpha<4$ 时递增，所以 $\alpha\le1.507$；再由 $r\alpha=b+r\delta$ 得 $r\alpha\le1.515$，从而 $1\le w\le1.1486$，且 $1\le u\le3$。各项估计如下。

先估计 $\mathcal M-\tau y^2u$。由 $0\le y\le w^3-1$ 得 $y^2\le(w-1)^2(w^2+w+1)^2$；$w\ge1$ 时 $w+2-\frac7{45}(w^2+w+1)^2$ 递减，在 $w=1.1486$ 处不小于 $1.277$。由 $\alpha\ge r^{q/2}\ge r^{3/2}$ 得 $w\ge g_*^{5/2}\ge1+\frac52(g_*-1)$，而 $(1+2g_*)/g_*^2\le3$，所以 $w(g_*-1)^2(1+2g_*)/g_*^2\le1.1486\cdot3\cdot\frac4{25}(w-1)^2\le0.552\,(w-1)^2$。最后 $r\alpha\ge(1+s)(1+x)\ge1+x+s$，且 $w^2+w+1\le3.468$，所以 $w-1\ge(x+s)/3.468$。由 $1.277-0.552=0.725$ 得

$$
\mathcal M-\tau y^2u\ge0.0602\,u\,(x+s)^2=0.0602\,u\,x^2\Bigl(1+\frac2q\Bigr)^2 .
$$

再估计 $\zeta$。$\chi_1/s^2$ 与 $\chi_2/s^2$ 在 $0<s<0.169$ 上递减，分别不小于 $0.290$ 与 $0.076$，且 $\chi_1\le s^2/3<0.01$。由 $(1+\chi)^{1/3}\ge1+\frac\chi3-\frac{\chi^2}9$（$\chi\ge0$）与 Bernoulli 不等式 $(1+\chi_2)^{q/3}\ge1+\frac q3\chi_2$，得 $\zeta\ge(0.0945+0.0236\,q)s^2$。又 $0\le y<1$，所以 $N\ge3$。代入 $s=2x/q$ 得 $\zeta N\ge(1.134/q^2+0.283/q)x^2$。

最后，对数平均不超过算术平均，所以 $\alpha-1\le\frac{1+\alpha}2\ln\alpha\le\frac{1+\alpha}2x$。而 $\frac14r(1+\alpha)^2=\frac14\bigl(r+2r\alpha+(r\alpha)^2/r\bigr)\le1.582$，因为 $r+1.515^2/r$ 在 $1\le r<1.515$ 上递减。于是 $r\delta\le1.582\,x^2/h$，$\varepsilon s(\alpha-1)\le2.51\,\varepsilon x^2/q$。合起来，并利用 $u\ge1$，

$$
\frac{\mathcal J}{u\,x^2}\ge0.0602\Bigl(1+\frac2q\Bigr)^2+\frac{1.134}{q^2}+\frac{0.283}q-\frac{1.582}{2^q-2}-\frac{2.51}{q\,2^q}.
$$

乘以 $q^2$ 后，正的部分关于 $q$ 递增；$q\ge3$ 时 $q^2/(2^q-2)$ 与 $q/2^q$ 递减，因为 $2/q<\ln2$。在 $q=3$ 处，正的部分为 $3.488$，负的部分的绝对值不超过 $3.315$。所以 $\mathcal J>0$。

第五步处理 $s<0$。记 $\varsigma=-s>0$ 与 $\eta=1-\alpha>0$。由 $q\ge3$ 有 $0.3660\le b\le r\alpha\le r\bigl(\frac{1+r}2\bigr)^3$，而右边在 $r=0.65$ 处小于 $0.3650$，所以 $r>0.65$，$\varsigma<0.35$；并且 $\alpha\ge r\alpha\ge0.366$，$w<1$，$u<1$。记 $\kappa_1=1-w$。

先看 $\mathcal M-\tau y^2u$。由 $r\delta\le\eta^2/6$ 与 $\eta\le1-r\alpha=1-w^3$，得

$$
|y|=1-r\alpha+r\delta\le(1-w^3)\Bigl(1+\frac{1-w^3}6\Bigr)\le\kappa_1\Bigl(1+\frac{\kappa_1}2\Bigr)(3-3\kappa_1+\kappa_1^2)\le\kappa_1(3-1.5\kappa_1).
$$

所以 $\tau y^2\le\kappa_1^2(1.4-1.4\kappa_1+0.35\kappa_1^2)\le\kappa_1^2(1.4-\kappa_1)$，而 $w+2=3-\kappa_1$，故 $\kappa_1^2(w+2)-\tau y^2\ge1.6\,\kappa_1^2$。又 $\alpha^{1/3}\le\frac{1+r}2$ 给出 $w\le\frac12g_*(1+g_*^3)$，即 $\kappa_1\ge\frac12(1-g_*)(2+g_*+g_*^2+g_*^3)$。因此含 $g_*$ 的一项满足

$$
\frac{w(g_*-1)^2(1+2g_*)}{g_*^2}\le\frac{2(1+g_*^3)(1+2g_*)}{g_*(2+g_*+g_*^2+g_*^3)^2}\,\kappa_1^2\le0.573\,\kappa_1^2 .
$$

最后一步是因为这个分式在 $0.65^{1/3}\le g_*\le1$ 上递减：分子的对数导数不超过 $2.24$，分母的对数导数不小于 $2.99$；它在左端点小于 $0.573$。又 $\kappa_1\ge\frac13(1-r\alpha)=\frac13(\eta+\varsigma\alpha)$。由 $(1.6-0.573)/9\ge0.1141$ 得 $\mathcal M-\tau y^2u\ge0.1141\,u\,(\eta+0.366\,\varsigma)^2$。

再看其余各项。这时 $\varsigma^2/3\le\chi_1<0.061$，$\chi_2\ge\varsigma^2/12$。函数 $1+\frac\chi3-\frac{\chi^2}9$ 在 $0\le\chi\le1$ 上递增，把它用于 $\chi=\varsigma^2/3\le0.041$，得 $(1+\chi_1)^{1/3}\ge1+\frac{\varsigma^2}9\bigl(1-\frac{0.041}3\bigr)\ge1+0.1088\,\varsigma^2$；同前，$(1+\chi_2)^{q/3}\ge1+0.0277\,q\,\varsigma^2$。所以 $\zeta\ge(0.1088+0.0277\,q)\varsigma^2$。由 $y\ge-0.634$ 得 $N\ge2.303$。又 $r\delta\le\eta^2/h$，且 $u^3=(r\alpha)^2/r\ge b^2$ 给出 $u\ge0.5116$。

Bernoulli 不等式给出 $\eta\le q\varsigma/2$，所以可写 $\varsigma=2n\eta/q$，其中实数 $n\ge1$。由 $(1+a)^2\ge1+2a$（$a\ge0$），$(\eta+0.366\,\varsigma)^2=\eta^2(1+0.732\,n/q)^2\ge\eta^2(1+1.464\,n/q)$。又 $\varepsilon s(\alpha-1)=\varepsilon\varsigma\eta=2n\varepsilon\eta^2/q$，而 $2/0.5116\le3.91$。合起来，

$$
\frac{\mathcal J}{u\,\eta^2}\ge0.1141\Bigl(1+\frac{1.464\,n}q\Bigr)+n^2\Bigl(\frac1{q^2}+\frac{0.2548}q\Bigr)-\frac1{2^q-2}-\frac{3.91\,n}{q\,2^q}.
$$

右边对 $n$ 的导数在 $n\ge1$、$q\ge3$ 时为正，因为 $0.167+0.5096>3.91/8$。所以只需看 $n=1$。乘以 $q^2$ 后，正的部分递增，负的部分的绝对值递减；在 $q=3$ 处两者分别不小于 $3.29$ 与不超过 $2.97$。所以 $\mathcal J>0$。标量不等式对每个实数 $q\ge3$ 得证，$p\ge4$ 的结论随之成立。

落在 $L_p(m)$ 的同一个二维实仿射平面 $V$ 内的有限多个点，无论点数多少，在它们的凸包内都有中心满足同一个界 $t_p\Delta_p$（$p\ge2$）。各集合 $\{z\in V:\|x_i-z\|_p^p\le t_p\Delta_p\}$ 是凸集，由三点的结论，任意三个有公共点，所以由 Helly 定理它们全体有公共点；上面的平面事实再把这个公共点移进凸包。

矩阵一侧，对同阶的三个 Hermitian 矩阵，以及落在同一个二维实仿射平面内的有限多个 Hermitian 矩阵，同样的结论成立，Schatten 范数代替 $L_p(m)$ 的范数。$2\le p\le3$ 时这已由上面的推导得到，不需要文献结果。$p>3$ 时它依赖上文引用的嵌入定理，该定理未在本书形式化：三角形内的中心是 $\sum_i\nu_ix_i$ 的形状，上文的转移不加改动地把它变成矩阵三角形内的中心。阶数不加限制时，系数 $t_p$ 在矩阵一侧也不能减小，因为对角矩阵按范数实现两类极值点云：[E.8.1.20.3](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten) 的有序对点云，以及上文支集互不相交的三个函数。一般复矩阵照上文换成分块 Hermitian 矩阵。

环境空间中的中心只会使半径更小，所以对每个实数 $p\ge4$，

$$
3^{-p/2}\le J_3(S_p)^p\le\frac{1+2^{p-1}}{3^p}.
$$

上界依赖同一条文献结果。下界来自 [E.8.1.20.5](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten) 中三个 $2\times2$ 矩阵 $\Sigma_1,\Sigma_2,\Sigma_3$ 组成的等边三角形，不依赖它。$p=4$ 时两端都是 $1/9$；$p>4$ 时下界严格小于上界，$J_3(S_p)$ 在两者之间的位置这里没有确定。$p\to\infty$ 时，这个上界趋于 $\frac23$，下界始终是 $3^{-1/2}$；下一段的另一上界给出极限。以上推导均未形式化，不计入 Lean 验证。

**指数趋于无穷时的三点常数（`手工推导`，另有 `NUM` 证书）。** 以 $J_3(S_\infty)$ 记任意阶复矩阵在算子范数下的三点常数，则 $J_3(S_\infty)=3^{-1/2}$；对每个实数 $p\ge4$ 有 $J_3(S_p)^p\le\frac73\,3^{-p/2}$，不用文献结果，所以 $p\to\infty$ 时 $J_3(S_p)\to3^{-1/2}$，并且 $p\ge11$ 时这个上界小于 $(1+2^{p-1})/3^p$。证明从一条算子不等式开始。设 $E_1,E_2,E_3\ge0$ 且 $E_1+E_2+E_3=I$，对 $\{i,j,k\}=\{1,2,3\}$ 记 $N_k=E_i+E_j$、$D_k=E_i-E_j$ 与 $P_k=\frac19(3N_k^2-N_k+\frac13I-D_k^2)$。由 $-N_k\le D_k\le N_k\le I$ 与 Cauchy–Schwarz 不等式得 $D_k^2\le N_k$，于是 $0\le\frac13(N_k-\frac13I)^2\le P_k\le\frac7{27}I$；直接展开给出 $P_1+P_2+P_3=\frac13I$。对任意向量 $h_1,h_2,h_3$ 与 $u=\sum_iE_ih_i$，有 $\sum_i\langle h_i-u,E_i(h_i-u)\rangle\le\sum_k\langle h_i-h_j,P_k(h_i-h_j)\rangle$：平移后可写 $h_i=\omega^ia+\omega^{-i}b$，$\omega=e^{2\pi\mathrm i/3}$，再记 $g=\sum_i\omega^iE_i$ 与 $t=g-\frac23g^{*2}$，则 $9P_k=I-\omega^{-k}t-\omega^kt^*$，右边减左边等于 $\|ga\|^2+\|g^*b\|^2+\frac23\operatorname{Re}\langle ga,g^*b\rangle\ge0$。现在取 $r=p/2$ 与共轭指数 $r'$（$p=\infty$ 时 $r'=1$）。对偶公式把 $\max_i\|X_i-Z\|_p^2$ 写成 $\sum_i\operatorname{Tr}s_i|X_i-Z|^2$ 在凸紧集 $\{s_i\ge0,\ \sum_i\|s_i\|_{r'}\le1\}$ 上的最大值，这个和对 $Z$ 凸、对 $s$ 线性，由 Sion 极小极大定理，只需对每个固定的 $s$ 找一个中心。令 $R=\sum_is_i$，在 $R$ 的值域上取 $E_i=R^{-1/2}s_iR^{-1/2}$ 与 $Z=\sum_iX_iR^{1/2}E_iR^{-1/2}$，在其正交补上取 $Z=0$；算子不等式给出这个和不超过 $\max_{i<j}\|X_i-X_j\|_p^2\sum_k\|T_k\|_{r'}$，其中 $T_k=R^{1/2}P_kR^{1/2}\le\frac7{27}R$，$\sum_kT_k=\frac13R$，$\|R\|_{r'}\le1$。$p=\infty$ 时 $\sum_k\|T_k\|_1=\frac13\operatorname{Tr}R\le\frac13$。$4\le p<\infty$ 时 $0<r'-1\le1$，函数 $x\mapsto x^{r'-1}$ 算子单调，故 $\sum_k\operatorname{Tr}T_k^{r'}\le(\frac79)^{r'-1}\operatorname{Tr}(\frac13R)^{r'}$，再由 Hölder 不等式得 $\sum_k\|T_k\|_{r'}\le\frac13(\frac73)^{2/p}$。有限秩逼近把有限 $p$ 的界带到 $S_p$。下界用同一组 $\Sigma_i$：对每个 $Z$ 有 $6=\sum_i\operatorname{Tr}\Sigma_i(\Sigma_i-Z)\le2\sum_i\|\Sigma_i-Z\|_\infty$，而 $\|\Sigma_i-\Sigma_j\|_\infty=\sqrt3$。不过 $3^{-1/2}$ 不是每个 $p>4$ 处的值：$p=6,8,10,12,14,16$ 与 $p=18,20,24,32,40,64$ 时 $J_3(S_p)>3^{-1/2}$。$p$ 为偶数时，对 Hermitian 矩阵 $A_i$、和为一的权重 $m_i>0$、$B=\sum_im_iA_i^{p-1}$ 以及 $M\ge\max_i\|A_i\|_p$，由 $Z\mapsto\operatorname{Tr}(A_i-Z)^p$ 的凸性，每个中心都满足 $\max_i\|A_i-Z\|_p^p\ge\sum_im_i\operatorname{Tr}A_i^p-2pM\sum_{a,b}|B_{ab}|$（最优中心可取为 Hermitian 矩阵，且 $\|Z\|_p\le2M$）；对 $A_i$ 与 $m_i$ 都由整数给出的三阶实对称见证，右边与 $\operatorname{Tr}(A_i-A_j)^p$ 用精确整数运算比较，两套独立编写的程序给出相同的判定（`NUM`）。$p=6$ 时的见证与双侧界见下一段。有限的 $p>4$ 处 $J_3(S_p)$ 的精确值仍未确定。以上推导未形式化，不计入 Lean 验证。

**指数六时三点常数的双侧界（`手工推导`，证书核验为 `NUM`）。** $0.577376\le J_3(S_6)\le0.577888$，更精确地有 $1.000269\le27J_3(S_6)^6\le1.0056$。上界不用文献结果。先看下界。对三个矩阵 $X_i$ 记 $V=\min_Z\sum_i\|X_i-Z\|_6^6$ 与 $D=\sum_{i<j}\|X_i-X_j\|_6^6$，取 $Y_i=X_i\oplus X_{i+1}\oplus X_{i+2}$，下标模三。每个 $\|Y_i-Y_j\|_6^6$ 都等于 $D$；把任一中心压缩到对角块不增加范数，再对三个点取平均，得 $\max_i\|Y_i-W\|_6^6\ge V$。所以 $J_3(S_6)^6\ge V/D$。以 $10^{-12}$ 为单位，按 $(a_{11},a_{21},a_{22},a_{31},a_{32},a_{33})$ 的次序取实对称矩阵 $(562043256905,-265553338487,-322703870274,\pm10^{12},0,-403589981612)$ 与 $(-1126672083321,530175646512,613865363718,0,0,799713413040)$，精确整数运算给出 $27V/D\ge1.000269665$（`NUM`）。再看上界。由 Sion 极小极大定理，只需对每组权重 $\mu$ 找一个中心；加倍后可设 $X_i$ 为 Hermitian 矩阵。把排好序的权重组成的三角形分成 $29$ 个小三角形，每个小三角形用同一条中心规则：中心是三点平面上的一点加上 $tW$，$W$ 使一个显式四次迹函数取最小值，因而满足一个三次矩阵方程。在每个小三角形内，中心与 $\mu$ 无关，所以 $\sum_i\mu_i\operatorname{Tr}(X_i-Z)^6$ 对 $\mu$ 是仿射的，只需核对三个顶点。在每个顶点，模去这个三次方程后，$\sum_{i<j}\pi_{ij}\operatorname{Tr}(X_i-X_j)^6-\sum_i\mu_i\operatorname{Tr}(X_i-Z)^6$ 等于若干个 $\operatorname{Tr}Q^*Q$ 之和，每个 $Q$ 是长度为三的非交换单词的实线性组合，其中 $\pi_{ij}\ge0$ 且 $27\sum_{i<j}\pi_{ij}\le1.0056$。$87$ 份整数证书由两套独立编写的程序以精确运算核验（`NUM`）。精确值仍未确定；数值搜索没有找到大于 $0.5773762148$ 的值（`NUM`），这个值由上述构造中经数值优化的三阶矩阵生成的九阶列表达到。以上推导未形式化，不计入 Lean 验证。

**数值核验（`NUM`）。** 对区间 $[4,40]$ 内的全部实数 $p$ 与相应的全部 $r$，用向外舍入的区间算术核对了标量不等式，没有失败的区间；这是与上面的手工证明分开的检查，不是形式证明。$p$ 在 $4$ 与 $21$ 之间的 $2\times10^7$ 组随机实数三元组上，逐点不等式没有被违反。另外在 $p=2.5,3.5,4,5,6,8$ 处，对 $\ell_p^3,\ell_p^4,\ell_p^6$ 中的三点以及二阶、三阶 Hermitian 三元组作局部搜索，中心限制在三角形内，没有发现半径与直径之比的 $p$ 次幂超过 $t_p$ 的点云。
