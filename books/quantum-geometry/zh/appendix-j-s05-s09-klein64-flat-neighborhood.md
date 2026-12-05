# J.5.9 平谱旁：一拍的两侧界、下极限的四段与停留的时间 {#sec-klein64-flat-neighborhood}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)「尚未证明的部分」第一条问：保留标签时，顶点族之外哪些单叶的态的下极限 $\liminf_n\lvert\zeta(n)\rvert$ 为正。J.5 结论 4 第 4 条 (iv) 只说 $2\sqrt3-3\le c<1$ 时顶点族里 $p_0\ge x_+$ 的态对每一条门序列都离平谱至少 $\sqrt3\,x_+$；对一般的态，J.5 没有给出正的下界。这一页先证一条只依赖谱的“平方归一一步”的两侧界，由它得到一拍里 $\lvert\zeta\rvert$ 的两侧界，再回答这一问，并把 $0<c\le1$ 上的图像排成四段。

答案如下。$\tfrac12<c\le1$ 时，每个不是平谱的单叶的态，对每一条门序列都有 $\liminf_n\lvert\zeta(n)\rvert\ge z_\circ(c)>0$，常数不能改大：负极化的顶点族沿一类门序列取等，对行的马尔可夫链几乎必然 $\liminf_n\lvert\zeta(n)\rvert=z_\circ(c)$。$0<c\le\tfrac12$ 时，同一族几乎必然趋近平谱无穷多次，所以没有对一切态一致成立的正下界，只剩速度的下界：$c<\tfrac12$ 时 $\lvert\zeta(n)\rvert\ge\mathsf C_{\mathrm s}(2c)^n$，$c=\tfrac12$ 时 $\liminf_nn\lvert\zeta(n)\rvert\ge2\sqrt3$，都由同一族取等。由此，J.5.6 意义下有纯度门槛的保留率恰是 $(\tfrac12,1]$。分界以上（$2^{-3/2}<c\le1$），不是平谱的态在平谱的 $\varepsilon$ 邻域里停留的时间份额不超过 $\varepsilon$ 的一个显式幂次的常数倍；只支在一行上的态，$c<2\sqrt3-3$ 时这个份额另有幂次的下界。恰在分界 $c=2^{-3/2}$ 处反过来：只支在一行上的态几乎所有的拍都在平谱旁，前 $N$ 拍里离开平谱的 $\varepsilon$ 邻域的拍数的期望不超过 $\sqrt N$ 的常数倍，$0<\varepsilon<\sqrt3$ 时顶点族里恰是这个量级。

没有证明的有：$2\sqrt3-3\le c\le\tfrac12$ 时一般的态的下极限；$\tfrac12<c\le1$ 时对勒贝格几乎所有的态最好的下界；停留时间的尾的精确指数；分界处三行都不为零、又不在根标架正区里的态的长时间行为（根标架正区在分界处有平稳概率，J.5.8）。详见最后一节。

与 J.5 其余各处的关系：J.5 结论 4 第 4 条 (iii) 的常数 $c/(2\sqrt3-3)$ 是本页一拍上界的推论；J.5.3「量子比特族」第 4 条在量子比特族里用同一种“逐拍下界加一维映射”的论证给出 $\liminf\ge x_*$，本页结论三是它在一般的态上的类比，常数较小，因为谱更一般；本页的负极化顶点族就是 J.5.3「族里的态去哪里」中「顶点标架族」第 3 条里 $-\tfrac13\le p<0$ 的那一段。J.5.8「分界到 $\tfrac12$」第 2 条证明根标架正区的态在 $2^{-3/2}\le c\le\tfrac12$ 时几乎必然 $\liminf_n\lvert\zeta(n)\rvert=0$，本页结论五把它放进四段的图像里；J.5.8 对正区给出的尾的指数在数值上比本页结论七的大（没有证明），两者相容。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的推导：多数是手工推导，另用到四条文献结果（莱维零一律、鞅的强大数律、克雷洛夫—博戈留博夫定理、博雷尔—坎泰利引理），各处标明前提怎样满足；结论八里一步是计算机辅助的证明（区间算术）；解释与数值（`NUM`）分别标出。

**记号。** 沿用 J.5：$c=1-\eta$ 是保留率，$\Lambda=\ln2+\tfrac23\ln c$（「分界 $1-\eta=2^{-3/2}$」）；随动坐标、在第 $a$ 行的顶点标架上的去相干 $E_a$、当拍的行及其马尔可夫链（留在原行的概率 $\tfrac12$，换到另两行各 $\tfrac14$）、$a_n$、$d_b$、$\mu_{b,k}=d_b\zeta_{b,k}$、符号 $\epsilon$ 与一拍的式子（「随动坐标里的一拍」）；第 $a$ 行当拍的一拍 $F_a=\Theta\circ E_a$（结论 4 第 3 条）；系数 $\zeta=(\zeta_{b,k})$、纯度 $\tfrac14(1+\lvert\zeta\rvert^2)$（「九个矩阵的方阵」）；顶点族、它的极化 $p$、$\Psi(y)=2y(1+y)/(1+3y^2)$ 与 $\Phi_4=\Psi(c\,\cdot)$（「顶点族：只剩一个极化」）；$x_\pm$（结论 5）；$r_c$（结论 4 第 2 条）；正区（结论 6）。沿用 J.5.3：量子比特族与它的 $x_*$（「量子比特族」）；顶点标架族的 $\mathfrak r=\lambda_1/\lambda_0$ 与 $\mathfrak p=(1-\mathfrak r)/(1+3\mathfrak r)$（「顶点标架族」第 4 条）。第 $b$ 行的三个系数记为 $\zeta_b$，$\lvert\zeta_b\rvert$ 是它的范数。本页另引入的记号只在本页有效：函数 $\mathsf U_\pm$、$\mathsf L$、$\mathsf k$；常数 $z_\circ$、$\mathsf C_{\mathrm s}$；倾斜矩阵 $\mathsf N_\theta$、它的谱半径 $\varrho_{\mathrm f}(\theta)$ 与佩龙向量 $(\mathsf e_=,\mathsf e_{\ne})$；指数 $\theta_{\mathrm f}$、$\theta_{\mathrm r}$；李雅普诺夫函数 $\mathsf W$、常数 $\mathsf t,\mathsf T,\mathsf C_{\mathrm f},\mathsf C_{\mathrm r}$；马尔可夫链 $X_n$；平稳概率 $\pi$、它不给平谱质量的分量 $\pi'$ 与权重 $\mathsf w$；结论八的两状态链 $s_n$、$h$、$\mathsf u$、参数 $\beta=\tfrac25$ 与 $B$、李雅普诺夫函数 $\mathsf Y$、漂移 $\operatorname{dr}$、常数 $\mathsf q_s,\mathsf a_s,\mathsf D,\mathsf v,\mathsf b,\mathsf C_{\mathrm o}$、下界 $\mathsf m_\varepsilon$ 与计数 $\mathsf O_N(\varepsilon)$、$\mathsf O_N^+(\varepsilon)$。它们与 J.5.8 的 $\mathsf M_\theta,\mathsf R,(\mathsf h_=,\mathsf h_{\ne}),\theta_*,\theta^+,\mathsf V$ 等不是同一些量，J.5.2 的页内记号 $\mathsf L,\mathsf U,\mathsf k$ 也与本页的不是同一些量；本页的 $s_n$ 不是 J.5 的 $s=2a-1$，$h$ 不是 J.5 证明里的顶点。证明里临时用的 $\alpha,\beta',\mathsf d,u_1,u_2,S_2,S_4,\varepsilon_i,w_n,\mathsf r,C_1,C_3,\delta_1,\kappa,\omega,Z_n,M_n,K,\gamma$ 只在所在的那一段有效。

## 平方归一一步

**结论一（手工推导）：平方归一一步。** 记

$$
\mathsf U_\pm(z)=\frac{2z\,(1\pm z/\sqrt3)}{1+z^2},
$$

$\mathsf L(z)=\mathsf U_-(z)$（$0\le z\le1/\sqrt3$），$\mathsf L(z)=z$（$z>1/\sqrt3$）。$\mathsf U_+$ 在 $[0,\sqrt3]$ 上递增，$\mathsf U_-$ 在 $[0,1/\sqrt3]$ 上递增且 $\mathsf U_-(1/\sqrt3)=1/\sqrt3$，所以 $\mathsf L$ 连续、严格递增。设 $R$ 是一个单叶的态（$4\times4$ 实对称、半正定、迹为一），$z=\lvert\zeta(R)\rvert$，$z'=\lvert\zeta(\Theta(R))\rvert$。

1. $z'\le\mathsf U_+(z)$；取等当且仅当 $R$ 的谱是“一个较大、三个相等”$(A,b,b,b)$，$A\ge b$。
2. $z\le1/\sqrt3$ 时 $z'\ge\mathsf U_-(z)$；取等当且仅当谱是“三个相等、一个较小”$(a,a,a,b)$，$b\le a$。
3. 对一切 $z$，$z'\ge z$；取等当且仅当 $R$ 在它的支集上是平谱。
4. $z>1/\sqrt3$ 时，$z'$ 的最小值如下。$1/\sqrt3\le z\le1$ 时，$z'^2\ge\tfrac13+\dfrac{16(3z^2-1)\bigl(2-\sqrt{(3z^2-1)/8}\bigr)^2}{27(1+z^2)^2}$，极小的谱是 $(a,a,b,0)$，$b\le a$。$1\le z\le\sqrt3$ 时，$z'^2\ge1+\dfrac{16(z^2-1)}{(1+z^2)^2}$，极小的谱是 $(a,b,0,0)$，$b\le a$。连同第 2 条（$z\le1/\sqrt3$），$z'$ 的最小值不小于 $z$，取等恰在 $z=0,\ 1/\sqrt3,\ 1,\ \sqrt3$；例如 $z=0.8$ 时它是 $0.9447$。

下面只用到第 1–3 条。合起来就是：对一切 $z$，$\mathsf L(z)\le z'\le\mathsf U_+(z)$。

证明。$\mathsf U_\pm$ 的导数的分子是 $2(1\pm2z/\sqrt3-z^2)$，前者在 $[0,\sqrt3]$ 上、后者在 $[0,1/\sqrt3]$ 上不为负。记 $R$ 的本征值为 $\lambda_1,\dots,\lambda_4$，$S_2=\sum\lambda_i^2=\tfrac14(1+z^2)$，$S_4=\sum\lambda_i^4$。$\Theta(R)$ 的本征值是 $\lambda_i^2/S_2$，所以 $1+z'^2=4S_4/S_2^2$：$z$ 固定时，$z'$ 只依赖谱，是 $S_4$ 的严格增函数。可行集 $\{\lambda\ge0,\ \sum\lambda_i=1,\ \sum\lambda_i^2=S_2\}$ 是紧的，$S_4$ 在其上取到最大与最小。设一个极值点的支集是 $S$，有 $k$ 个元。

(a) 两值结构。若 $\lambda$ 在 $S$ 上不是常数，两个约束在 $S$ 所在的面上的梯度线性无关，拉格朗日条件是 $\mathsf d(\lambda_i)=0$（$i\in S$），$\mathsf d(x)=4x^3-2\beta'x-\alpha$。$\mathsf d$ 没有二次项，三根之和为零，所以 $\lambda$ 在 $S$ 上恰取两个值 $u_1<u_2$，并且 $\mathsf d(x)=4(x-u_1)(x-u_2)(x+u_1+u_2)$。于是 $\mathsf d'(u_1)<0<\mathsf d'(u_2)$，$\mathsf d(0)=4u_1u_2(u_1+u_2)>0$。

(b) 二阶条件。在这个面上，拉格朗日函数的黑塞矩阵是 $\operatorname{diag}(\mathsf d'(\lambda_i))$。若 $u_1$ 出现在两个坐标 $i,j$ 上，切向量 $e_i-e_j$ 满足两个线性化的约束，二次型是 $2\mathsf d'(u_1)<0$，这一点不是极小；同理，$u_2$ 出现两次的点不是极大。所以极小点在支集上是“一个较小、其余相等”或平谱，极大点在支集上是“一个较大、其余相等”或平谱。

(c) 极小。支集为 $k$ 的型 $(b,a^{k-1})$（$0<b\le a$）写成 $a=\tfrac1k+u$，$b=\tfrac1k-(k-1)u$，则 $S_2=\tfrac1k+k(k-1)u^2$；它随 $u$ 严格增，取遍 $[\tfrac1k,\tfrac1{k-1})$（$k=1$ 时只是 $S_2=1$）。$k=4,3,2,1$ 的这些区间恰好分划 $[\tfrac14,1]$。所以对每个 $z$ 只有一个候选（不计排列），它就是极小：$0\le z<1/\sqrt3$ 时是 $(a,a,a,b)$，$1/\sqrt3\le z<1$ 时是 $(a,a,b,0)$，$1\le z<\sqrt3$ 时是 $(a,b,0,0)$；三个衔接点是秩三、秩二、秩一的平谱。把 $(a,b,0,0)$ 代入，$ab=\tfrac12(1-S_2)$，$S_4=S_2^2-\tfrac12(1-S_2)^2$，即得第 4 条的第二个式子；$(a,a,b,0)$ 同样代入得第一个。

(d) 极大。设极大点有零坐标 $j$，而它在支集上取两个值 $u_1<u_2$。取方向 $v_j=(u_2-u_1)t$，在一个取 $u_2$ 的坐标上 $v=u_1t$，在一个取 $u_1$ 的坐标上 $v=-u_2t$，其余为零。它满足 $\sum v_i=0$ 与 $\sum\lambda_iv_i=0$；在支集上 $4\lambda_i^3=2\beta'\lambda_i+\alpha$，所以 $dS_4=4\sum\lambda_i^3v_i=-\alpha v_j=\mathsf d(0)v_j>0$（$t>0$）。两个约束在 $S\cup\{j\}$ 上的梯度线性无关，所以有沿这个方向的可行曲线，这一点不是极大。若极大点在支集上是平谱而有零坐标，则 $z\in\{1/\sqrt3,1,\sqrt3\}$。$z=\sqrt3$ 时可行的只有纯态，它就是 $(A,0,0,0)$。另两个点直接比较：记 $\lambda_i=\tfrac14+\varepsilon_i$，$S_4=\tfrac1{64}+\tfrac3{32}z^2+\sum\varepsilon_i^3+\sum\varepsilon_i^4$。型 $(A,b,b,b)$ 的 $\sum\varepsilon_i^3+\sum\varepsilon_i^4=\tfrac{z^3}{8\sqrt3}+\tfrac{7z^4}{192}$；它在 $z=1$ 处大于 $(\tfrac12,\tfrac12,0,0)$ 的 $\tfrac1{64}$，在 $z=1/\sqrt3$ 处大于 $(\tfrac13,\tfrac13,\tfrac13,0)$ 的 $-\tfrac1{72}+\tfrac7{1728}$。所以极大点的支集是满的，形状是 $(A,b,b,b)$，$A\ge b$；这个型对一切 $z\in[0,\sqrt3]$ 都可行，极大的谱唯一。

(e) 代回。顶点族 $(1-p)I/4+p\,qq^{\!\top}$（$-\tfrac13\le p\le1$）的本征值是 $\tfrac14(1+3p)$ 与三重的 $\tfrac14(1-p)$，$\lvert\zeta\rvert=\sqrt3\lvert p\rvert$；平方归一把两者之比平方，得到同一族里的 $\Psi(p)$，这对 $-\tfrac13\le p\le1$ 都成立。$(A,b,b,b)$ 是 $p=z/\sqrt3$，$(a,a,a,b)$ 是 $p=-z/\sqrt3$（要求 $z\le1/\sqrt3$），所以两个极值分别是 $\sqrt3\,\Psi(z/\sqrt3)=\mathsf U_+(z)$ 与 $\sqrt3\,\lvert\Psi(-z/\sqrt3)\rvert=\mathsf U_-(z)$。第 3 条：由两次柯西—施瓦茨，$S_2^2\le S_3\le\sqrt{S_2S_4}$（$S_3=\sum\lambda_i^3$），所以 $S_4\ge S_2^3$，$1+z'^2\ge4S_2=1+z^2$；取等当且仅当 $\lambda$ 在支集上是常数。第 4 条的最小值不小于 $z$ 由第 3 条得到，取等恰在支集上是平谱的四个点；直接比较也可以：第二段里 $(1+z^2)^2(z'^2-z^2)=(z^2-1)(3-z^2)(z^2+5)$。

## 一拍的两侧界

**结论二（手工推导）：一拍的两侧界。** 对每个单叶的态 $\tau$、每一个当拍的行 $a$，记 $\zeta'=\zeta(F_a(\tau))$，

$$
\mathsf L\bigl(c\lvert\zeta\rvert\bigr)\le\mathsf L\bigl(\lvert\mu\rvert\bigr)\le\lvert\zeta'\rvert\le\mathsf U_+\bigl(\lvert\mu\rvert\bigr)\le\mathsf U_+\bigl(\lvert\zeta\rvert\bigr).
$$

最左与最右两个不等号分别在下面两种情形取等：$\lvert\mu\rvert=c\lvert\zeta\rvert$（即 $\zeta_a=0$ 或 $c=1$）；$\lvert\mu\rvert=\lvert\zeta\rvert$（即 $\zeta$ 只在第 $a$ 行上或 $c=1$）。中间两个按结论一第 1–3 条的条件对 $E_a(\tau)$ 的谱取等。特别地，$F_a$ 把不是平谱的态送到不是平谱的态。上界的一个推论是 J.5 结论 4 第 4 条 (iii) 的常数：只支在第 $b$ 行、当拍的行不是 $b$ 时 $\lvert\mu\rvert=c\lvert\zeta\rvert$，而 $\sup_{z>0}\mathsf U_+(z)/z=1+2/\sqrt3=1/(2\sqrt3-3)$。

证明。$E_a(\tau)=\tfrac14(I+\sum\mu_{b,k}P_{b,k})$ 仍是单叶的态，$\lvert\zeta(E_a(\tau))\rvert=\lvert\mu\rvert$，$\lvert\zeta'\rvert$ 是它平方归一之后的 $z'$。$\mu$ 保留第 $a$ 行、把另两行乘以 $c$，所以 $c\lvert\zeta\rvert\le\lvert\mu\rvert\le\lvert\zeta\rvert\le\sqrt3$。中间两个不等号是结论一（$\lvert\mu\rvert\le1/\sqrt3$ 时用第 2 条，否则用第 3 条）；两端用 $\mathsf L$ 与 $\mathsf U_+$ 的单调性，严格递增给出取等条件。

## 保留率高于 $\tfrac12$：对每一条门序列离开平谱

**结论三（手工推导）：$\tfrac12<c\le1$。** 记

$$
z_\circ(c)=\frac{\sqrt{c^2+6c-3}-c}{\sqrt3\,c},\qquad \mathsf k(z)=\mathsf L(cz).
$$

1. 对每个不是平谱的单叶的态、每个起始的行与每一条门序列，$\lvert\zeta(n)\rvert\ge\min\bigl(z_\circ,\mathsf k^n(\lvert\zeta(0)\rvert)\bigr)\ge\min\bigl(z_\circ,\lvert\zeta(0)\rvert\bigr)$ 对一切 $n$ 成立；右边随 $n$ 单调增到 $z_\circ$，所以 $\liminf_n\lvert\zeta(n)\rvert\ge z_\circ(c)>0$。$\lvert\zeta\rvert\ge z_\circ$ 的态此后一直如此。
2. 常数不能改大。负极化的顶点族 $\tau=(1-p)I/4+p\,qq^{\!\top}$（$-\tfrac13\le p<0$，$q$ 是第 $b$ 行的顶点标架里的一个顶点，$\lvert\zeta\rvert=\sqrt3\lvert p\rvert$）在一拍下不变：当拍的行是 $b$ 时 $p'=\Psi(p)$，否则 $p'=\Phi_4(p)=\Psi(cp)$；在当拍的行不是 $b$ 的每一拍，第 1 条的逐拍下界取等。沿当拍的行始终不是 $b$ 的门序列，$p_n$ 单调趋于 $x_-$，$\lvert\zeta(n)\rvert\to z_\circ=\sqrt3\lvert x_-\rvert$，$x_-$ 是 J.5 结论 5 里 $\Phi_4$ 的那个负的不动点。对行的马尔可夫链，几乎必然 $\liminf_n\lvert\zeta(n)\rvert=z_\circ$。
3. 端点。$z_\circ$ 递增，$z_\circ(\tfrac12)=0$，$c\downarrow\tfrac12$ 时 $z_\circ\sim4\sqrt3\,(c-\tfrac12)$；$z_\circ\le1/\sqrt3$，因为 $3(c-1)^2\ge0$，$c=1$ 时取等。$c=1$ 时 $z_\circ=1/\sqrt3$ 也由秩三的平谱 $(\tfrac13,\tfrac13,\tfrac13,0)$ 取到：它在 $\Theta$ 下不动。

**读法（解释，不是定理）。** $z_\circ$ 是对一切不是平谱的态成立的公共下界，它是最弱的那一个；个别的族下极限更大。顶点族里 $p_0\ge x_+$ 的态对每一条门序列离平谱不低于 $\sqrt3\,x_+$（J.5 结论 4 第 4 条 (iv)），而 $\sqrt3\,x_+-z_\circ=2/\sqrt3$ 恒成立；量子比特族对每一条门序列下极限不低于 $x_*$（J.5.3「量子比特族」第 4 条），$x_*>z_\circ$；根标架正区的态见 J.5 结论 6 与「根标架旁的同步」第 2 条。数值上，一般的随机态的下极限远大于 $z_\circ$（见「数值」）：取等只出现在负极化的顶点族上。

证明。第 1 条。由结论二，$\lvert\zeta(n+1)\rvert\ge\mathsf k(\lvert\zeta(n)\rvert)$，$\mathsf k$ 递增。$cz\le1/\sqrt3$ 时，

$$
\mathsf k(z)-z=\mathsf U_-(cz)-z=-\frac{z\,\bigl(c^2z^2+\tfrac2{\sqrt3}c^2z+1-2c\bigr)}{1+c^2z^2}.
$$

$c>\tfrac12$ 时括号里的二次式在 $z=0$ 处为负、在 $z\ge0$ 上递增，正根就是 $z_\circ$；$cz_\circ\le z_\circ\le1/\sqrt3$，所以这个式子在 $[0,z_\circ]$ 上成立：$\mathsf k(z_\circ)=z_\circ$，$\mathsf k(z)>z$（$0<z<z_\circ$）。记 $w_0=\min(z_\circ,\lvert\zeta(0)\rvert)>0$，$w_{n+1}=\mathsf k(w_n)$；$w_n$ 留在 $(0,z_\circ]$ 里、单调增，极限是 $\mathsf k$ 在 $(0,z_\circ]$ 上的不动点，只能是 $z_\circ$。归纳：$\lvert\zeta(n)\rvert\ge w_n$ 推出 $\lvert\zeta(n+1)\rvert\ge\mathsf k(\lvert\zeta(n)\rvert)\ge\mathsf k(w_n)=w_{n+1}$。$w_n=\min(z_\circ,\mathsf k^n(\lvert\zeta(0)\rvert))$。每一条门序列给出一条行序列，界对每一条行序列成立；随动坐标是正交共轭，不改 $\lvert\zeta\rvert$。

第 2 条。$\tau$ 的系数只在第 $b$ 行上，三个模都是 $p$，所以由 J.5「顶点族：只剩一个极化」，一拍之后仍在这一族里，极化如所说；$\Psi$ 在 $[-\tfrac13,1]$ 上的这个式子见结论一的证明 (e)。$\Psi$ 的导数的分子是 $2(1-y)(1+3y)\ge0$，$\Psi(-\tfrac13)=-\tfrac13$，$y<0$ 时 $\Psi(y)\le y$（因为 $(3y+1)(y-1)\le0$），所以这一族的 $p$ 留在 $[-\tfrac13,0)$ 里。当拍的行 $a$ 不是 $b$ 时 $\lvert\mu\rvert=c\lvert\zeta\rvert=\sqrt3c\lvert p\rvert\le1/\sqrt3$，$E_a(\tau)=(1-cp)I/4+cp\,qq^{\!\top}$ 的谱是“三个相等、一个较小”，由结论一第 2 条取等，所以 $\lvert\zeta'\rvert=\mathsf U_-(c\lvert\zeta\rvert)=\mathsf k(\lvert\zeta\rvert)$。$\Phi_4(y)-y$ 在 $y<0$ 上与 $3c^2y^2-2c^2y+1-2c$ 同号；它的负根是 $x_-$，而 $\sqrt3\lvert x_-\rvert=z_\circ$（直接代入）；$x_-\ge-\tfrac13$ 等价于 $3(c-1)^2\ge0$。$\Phi_4$ 递增，所以在 $[-\tfrac13,0)$ 上 $\Phi_4^n(p_0)$ 从两侧单调趋于 $x_-$。几乎必然的下极限：下界由第 1 条给出。上界：给定此前的历史，接下来连续 $N$ 拍当拍的行都不是 $b$ 的条件概率不小于 $\tfrac12(\tfrac34)^{N-1}$；由莱维零一律（文献结果，未在本书形式化；R. Durrett，*Probability: Theory and Examples*，第 5 版（2019），[10.1017/9781108591034](https://doi.org/10.1017/9781108591034)，鞅一章里的莱维零一律：滤子递增时，极限 $\sigma$ 代数里的事件的条件概率几乎必然收敛到它的示性函数。这里的滤子是行的历史，事件“第 $m$ 拍之后出现连续 $N$ 拍当拍的行都不是 $b$”由整条行序列决定，每一拍给定历史时它的条件概率不小于 $\tfrac12(\tfrac34)^{N-1}$，所以示性函数几乎必然为一），对每个 $N$ 这样的段几乎必然无穷多次出现。$\Psi$ 与 $\Phi_4$ 都递增、$p\ge-\tfrac13$，所以每段之后 $p\ge\Phi_4^N(-\tfrac13)$，即 $\lvert\zeta\rvert\le\sqrt3\lvert\Phi_4^N(-\tfrac13)\rvert$，它随 $N$ 趋于 $z_\circ$。

第 3 条。$z_\circ\le1/\sqrt3$ 等价于 $\sqrt{c^2+6c-3}\le2c$，即 $3(c-1)^2\ge0$。$c=\tfrac12$ 时 $\sqrt{c^2+6c-3}=\tfrac12=c$，对 $c$ 求导得 $z_\circ'(\tfrac12)=4\sqrt3$。秩三的平谱的 $\lvert\zeta\rvert=1/\sqrt3$。

## 保留率不高于 $\tfrac12$：只有速度

**结论四（手工推导）：$0<c\le\tfrac12$。**

1. 没有公共的正下界。结论三第 2 条的负极化顶点族，沿当拍的行始终不是 $b$ 的门序列趋于平谱；对行的马尔可夫链，它几乎必然 $\liminf_n\lvert\zeta(n)\rvert=0$。所以没有对一切不是平谱的态一致成立的正下界，结论三的门槛 $\tfrac12$ 在同一族里就是锐利的。这不是说一切态的下极限都为零：$2\sqrt3-3\le c\le\tfrac12$ 时顶点族里 $p_0\ge x_+$ 的态对每一条门序列都不低于 $\sqrt3\,x_+>0$（J.5 结论 4 第 4 条 (iv)）。
2. 速度，$0<c<\tfrac12$。对每个不是平谱的单叶的态、每个起始的行与每一条门序列，$\lvert\zeta(n)\rvert\ge\mathsf C_{\mathrm s}(2c)^n$，$\mathsf C_{\mathrm s}>0$ 只依赖 $c$ 与 $\lvert\zeta(0)\rvert$。
3. 速度，$c=\tfrac12$。对每个不是平谱的单叶的态、每个起始的行与每一条门序列，$\liminf_nn\lvert\zeta(n)\rvert\ge2\sqrt3$。
4. 第 2、3 条不能改进：负极化的顶点族沿第 1 条的门序列使 $\lvert\zeta(n)\rvert/(2c)^n\to\mathsf C_{\mathrm s}$（$c<\tfrac12$），$n\lvert\zeta(n)\rvert\to2\sqrt3$（$c=\tfrac12$）。

**读法（解释，不是定理）。** $c<2^{-3/2}$ 时，J.5 结论 4 第 1 条说任何单叶的态几乎必然落到平谱的一叶；平谱处线性化的九个指数都是 $\Lambda$（J.5 结论 3），线性化里每拍的衰减因子是 $e^\Lambda=2c^{2/3}$，大于 $2c$。$(2c)^n$ 是当拍的行一直不是那一行时的速率，即最坏的门序列下的速率，本页不由此推出几乎必然的衰减率。

证明。第 1 条：$c\le\tfrac12$ 时 $1-2c\ge0$，所以 $y<0$ 时 $3c^2y^2-2c^2y+1-2c>0$，$\Phi_4(y)>y$；$[-\tfrac13,0]$ 上 $\Phi_4$ 唯一的不动点是 $0$，$\Phi_4^N(-\tfrac13)\uparrow0$。再照结论三第 2 条的证明用莱维零一律。第 2 条：记 $w_0=\lvert\zeta(0)\rvert$，$w_{n+1}=\mathsf k(w_n)$，照结论三的归纳 $\lvert\zeta(n)\rvert\ge w_n$。$\mathsf L(y)\le2y$，所以 $\mathsf k(z)\le2cz$，$w_n\le(2c)^nw_0$，$\sum_nw_n<\infty$。比 $w_{n+1}/(2cw_n)$：$cw_n>1/\sqrt3$ 时是 $\tfrac12$，这样的 $n$ 只有有限个（$w_n\to0$）；$cw_n\le1/\sqrt3$ 时是 $(1-cw_n/\sqrt3)/(1+c^2w_n^2)$，它不小于 $\tfrac12$（这个函数随 $cw_n$ 递减，在 $1/\sqrt3$ 处是 $\tfrac12$），也不小于 $1-cw_n/\sqrt3-c^2w_n^2$。每个比都在 $[\tfrac12,1]$ 里，且 $\sum_n(cw_n/\sqrt3+c^2w_n^2)<\infty$，所以无穷乘积收敛到正数：$w_n/(2c)^n$ 单调降到 $\mathsf C_{\mathrm s}=w_0\prod_n\frac{w_{n+1}}{2cw_n}>0$。第 3 条：$c=\tfrac12$ 时 $\mathsf k(z)<z$（$z>0$），$w_n\downarrow0$；$z$ 小时 $\mathsf k(z)=z-z^2/(2\sqrt3)+O(z^3)$，所以 $1/w_{n+1}-1/w_n\to1/(2\sqrt3)$，$nw_n\to2\sqrt3$。第 4 条：这一族在当拍的行不是 $b$ 时使 $\lvert\zeta(n+1)\rvert=\mathsf k(\lvert\zeta(n)\rvert)$（结论三第 2 条的证明），所以 $\lvert\zeta(n)\rvert=w_n$。

## 下极限的四段

**结论五（引用与上面各条合起来）：$\liminf_n\lvert\zeta(n)\rvert$ 在 $0<c\le1$ 上的四段。** 都对权重全在一叶的态。

1. $0<c<2^{-3/2}$：任何态几乎必然落到平谱的一叶（J.5 结论 4 第 1 条）。
2. $2^{-3/2}\le c<2\sqrt3-3$：在一个与初态无关的概率为一的事件上，$\liminf_n\sup_\tau\lvert\zeta(n;\tau)\rvert=0$，一切态同时满足 $\liminf_n\lvert\zeta(n)\rvert=0$；不是平谱的态几乎必然 $\limsup_n\lvert\zeta(n)\rvert\ge r_c$（J.5 结论 4 第 2 条与第 4 条 (i)、(ii)）。
3. $2\sqrt3-3\le c\le\tfrac12$：两种行为并存。对每一条门序列离开平谱的：顶点族里 $p_0\ge x_+$ 的态（J.5 结论 4 第 4 条 (iv) 与结论 5 第 3 条），以及在一个顶点标架上对角、$\mathfrak p_0\ge x_+$ 的态（由 J.5.3「顶点标架族」第 4 条，$\mathfrak p_n\ge p_n\ge x_+$；$\lvert\zeta\rvert\ge\sqrt3\,\mathfrak p$ 见下一类）。几乎必然下极限为正的：顶点族里 $0<p_0<x_+$ 的态（J.5 结论 5 第 3 条），以及在一个顶点标架上对角、最大本征值单重的态（J.5.3「顶点标架族」第 4 条的 $\mathfrak p_n\ge p_n$ 与 J.5 结论 5 第 3 条给出几乎必然从某一拍起 $\mathfrak p_n\ge x_+$；又 $\lambda_0\ge1/(1+3\mathfrak r)$，由结论六证明里的不等式 $\lvert\zeta\rvert\ge(4\lambda_0-1)/\sqrt3\ge\sqrt3\,\mathfrak p$，所以下极限不小于 $\sqrt3\,x_+$）。几乎必然下极限为零的：负极化的顶点族（本页结论四第 1 条）、根标架正区的态（J.5.8「分界到 $\tfrac12$」第 2 条）、量子比特族与其中的平面族（J.5.3「量子比特族」第 5 条）。其余的态没有结论。
4. $\tfrac12<c\le1$：每个不是平谱的态对每一条门序列都有 $\liminf_n\lvert\zeta(n)\rvert\ge z_\circ(c)$，而且 $z_\circ$ 不能改大（本页结论三）。

所以“对一切不是平谱的态一致成立的正下界”恰在 $c>\tfrac12$ 时存在；第 3 段里它对个别的族存在、对另一些族几乎必然不存在。

## 纯度门槛

**结论六（手工推导）：纯度门槛。** 照 J.5.6「纯度门槛的下界」，称保留率 $c$ 有纯度门槛，若存在 $\lambda_{\mathrm a}<1$ 与 $\lambda_{\mathrm b}>\tfrac14$，使最大本征值不小于 $\lambda_{\mathrm a}$ 的每一个单叶的态，对每一条门序列、每一拍，最大本征值都不小于 $\lambda_{\mathrm b}$；$c_1^\sharp$ 是有纯度门槛的 $c$ 的下确界。

1. $\tfrac12<c\le1$ 时有纯度门槛，而且 $\lambda_{\mathrm a}$ 可以取 $(\tfrac14,1)$ 里的任何数，$\lambda_{\mathrm b}=\tfrac14(1+\hat z^2)$，$\hat z=\min\bigl(z_\circ(c),(4\lambda_{\mathrm a}-1)/\sqrt3\bigr)$。
2. $0<c\le\tfrac12$ 时没有纯度门槛。
3. 所以有纯度门槛的 $c$ 恰是区间 $(\tfrac12,1]$，$c_1^\sharp=\tfrac12$，下确界取不到。

对照：$c\ge c_1$ 时 J.5「从顶点到根的通道」第 7 条给的门槛更强（$\lambda_{\mathrm a}=\lambda_{\mathrm b}=\hat\lambda_+$）；这里范围推到 $\tfrac12$，代价是 $\lambda_{\mathrm b}$ 较小。

证明。第 1 条。最大本征值 $\lambda$ 满足 $\lambda\ge\sum_i\lambda_i^2=\tfrac14(1+\lvert\zeta\rvert^2)$；又 $\sum_i\lambda_i^2\ge\lambda^2+(1-\lambda)^2/3$（其余三个之和是 $1-\lambda$），所以 $\lvert\zeta\rvert^2=4\sum\lambda_i^2-1\ge(4\lambda-1)^2/3$。纯态的 $\lvert\zeta\rvert=\sqrt3$，与 $\lambda=1$ 一致。初态的最大本征值不小于 $\lambda_{\mathrm a}>\tfrac14$ 时 $\lvert\zeta(0)\rvert\ge(4\lambda_{\mathrm a}-1)/\sqrt3$，由结论三第 1 条，对每一条门序列、每一拍 $\lvert\zeta(n)\rvert\ge\hat z>0$，于是最大本征值不小于 $\tfrac14(1+\hat z^2)>\tfrac14$。第 2 条分两段。$0<c<2\sqrt3-3$：J.5.6「纯度门槛的下界」已证（轴顶点的纯态沿一条门序列趋于平谱）。$2^{-3/2}\le c\le\tfrac12$：取根标架的一个向量上的纯态，本征值 $(1,0,0,0)$；以这个向量作标号 $0$，三个模都是 $1$，最大与最小本征值之和 $1$ 大于中间两个之和 $0$，所以它在正区里。由 J.5.8「分界到 $\tfrac12$」第 2 条（那里的范围含 $c=\tfrac12$），几乎必然 $\liminf_n\lvert\zeta(n)\rvert=0$；概率为一的事件不空，所以存在一条门序列，沿它 $\lvert\zeta(n)\rvert$ 无穷多次任意小。$\tau=\tfrac14(I+\sum\zeta_{b,k}P_{b,k})$，$P_{b,k}$ 的本征值是 $\pm1$，所以最大本征值不超过 $\tfrac14(1+3\lvert\zeta\rvert)$，沿这条门序列无穷多次任意接近 $\tfrac14$：任何 $\lambda_{\mathrm b}>\tfrac14$ 都不行，而这个初态的最大本征值是 $1$，不小于任何 $\lambda_{\mathrm a}<1$。$2^{-3/2}<2\sqrt3-3$，两段合起来覆盖 $0<c\le\tfrac12$。第 3 条由前两条得到。

## 分界以上在平谱旁停留的时间

**设定。** $X_n=(\tau_n,a_n)$ 是单叶的态与三行的乘积上的马尔可夫链：$a_{n+1}$ 按行的链从 $a_n$ 走一步，$\tau_{n+1}=F_{a_{n+1}}(\tau_n)$；起始的行 $a_0$ 只决定第一拍的转移概率。对一行 $l$ 与当拍的行 $j$，记 $d_l(j)=1$（$j=l$）或 $c$（$j\ne l$）。对 $\theta\ge0$ 令

$$
\mathsf N_\theta=\begin{pmatrix}\tfrac12\,2^{-\theta}&\tfrac12\,(2c)^{-\theta}\\ \tfrac14\,2^{-\theta}&\tfrac34\,(2c)^{-\theta}\end{pmatrix},
$$

行与列按“这一行是不是 $l$”排（先“是”后“否”），$\varrho_{\mathrm f}(\theta)$ 是它的谱半径，$(\mathsf e_=,\mathsf e_{\ne})$ 是正的佩龙向量，它满足 $\sum_jP(a,j)\,\mathsf e_{[j=l]}\,(2d_l(j))^{-\theta}=\varrho_{\mathrm f}(\theta)\,\mathsf e_{[a=l]}$，$P$ 是行的链的转移概率，$\mathsf e_{[a=l]}$ 在 $a=l$ 时是 $\mathsf e_=$，否则是 $\mathsf e_{\ne}$。$\varrho_{\mathrm f}(0)=1$，$\varrho_{\mathrm f}'(0)=-\Lambda$。设 $2^{-3/2}<c\le1$。$c<\tfrac12$ 时 $\theta_{\mathrm f}$ 是方程 $(2c)^{-\theta}(3-2^{-\theta})=4-2^{1-\theta}$ 的唯一正根，$c\ge\tfrac12$ 时 $\theta_{\mathrm f}=\infty$；$\varrho_{\mathrm f}<1$ 在 $(0,\theta_{\mathrm f})$ 上成立。$c<\tfrac12$ 时另记 $\theta_{\mathrm r}=\ln\tfrac43/\ln\frac1{2c}$。$\theta_{\mathrm f}<\theta_{\mathrm r}$；$c\downarrow2^{-3/2}$ 时 $\theta_{\mathrm f}\to0$；$c\uparrow\tfrac12$ 时 $\theta_{\mathrm f}\to\infty$ 且 $\theta_{\mathrm f}/\theta_{\mathrm r}\to1$。取 $0<\theta<\theta_{\mathrm f}$，令

$$
\mathsf W(\tau,a)=\min_l\ \mathsf e_{[a=l]}\,\lvert\zeta_l\rvert^{-\theta},
$$

平谱处 $\mathsf W=+\infty$。

**结论七（手工推导）：分界以上的停留时间。** 设 $2^{-3/2}<c\le1$，$0<\theta<\theta_{\mathrm f}$。

1. 漂移。有只依赖 $c,\theta$ 的 $\mathsf t<1$ 与 $\mathsf T<\infty$，使对一切不是平谱的态与一切行 $a$，$\mathbb E\bigl[\mathsf W(X_{n+1})\mid X_n=(\tau,a)\bigr]\le\mathsf t\,\mathsf W(\tau,a)+\mathsf T$。
2. 矩与小球概率。有只依赖 $c,\theta$ 的 $\mathsf C_{\mathrm f}$，使对每个不是平谱的初态、每个起始的行与每个 $n$，$\mathbb E\lvert\zeta(n)\rvert^{-\theta}\le\mathsf C_{\mathrm f}\bigl(1+\mathsf t^n\lvert\zeta(0)\rvert^{-\theta}\bigr)$；从而 $\Pr\{\lvert\zeta(n)\rvert<\varepsilon\}\le\mathsf C_{\mathrm f}\,\varepsilon^\theta\bigl(1+\mathsf t^n\lvert\zeta(0)\rvert^{-\theta}\bigr)$。
3. 停留的份额。对每个不是平谱的初态与每个起始的行，几乎必然 $\limsup_N\tfrac1N\sum_{n<N}\lvert\zeta(n)\rvert^{-\theta}\le\mathsf C_{\mathrm f}$；所以在同一个概率为一的事件上，对一切 $\varepsilon>0$ 同时有：前 $N$ 拍里满足 $\lvert\zeta(n)\rvert<\varepsilon$ 的拍所占份额的上极限不超过 $\mathsf C_{\mathrm f}\,\varepsilon^\theta$。
4. 平稳概率。链在“不是平谱的单叶的态 $\times$ 三行”上至少有一个平稳概率。单叶的态 $\times$ 三行上的每个平稳概率都写成 $\pi=\mathsf w\,(\delta_{I/4}\otimes\text{均匀})+(1-\mathsf w)\,\pi'$，$0\le\mathsf w\le1$；$\mathsf w<1$ 时 $\pi'$ 是不给平谱质量的平稳概率，满足 $\int\mathsf W\,d\pi'\le\mathsf T/(1-\mathsf t)$，从而 $\pi'\{\lvert\zeta\rvert<\varepsilon\}\le\mathsf C_{\mathrm f}\,\varepsilon^\theta$；对一般的 $\pi$ 只能写 $\pi\{0<\lvert\zeta\rvert<\varepsilon\}\le(1-\mathsf w)\,\mathsf C_{\mathrm f}\,\varepsilon^\theta$。
5. $\tfrac12\le c\le1$ 时上面对一切 $\theta>0$ 成立，尾比任何幂次都轻。$\tfrac12<c\le1$ 时更强：由结论三，每条轨道从某一拍起 $\lvert\zeta(n)\rvert>z$（任给 $z<z_\circ$），$\pi'$ 支在 $\{\lvert\zeta\rvert\ge z_\circ\}$ 上。
6. $2^{-3/2}<c<2\sqrt3-3$ 时，对每个 $\delta>0$ 与每个不给平谱质量的平稳概率 $\pi'$，$0<\pi'\{\lvert\zeta\rvert<\delta\}\le\mathsf C_{\mathrm f}\,\delta^\theta$；满足 $\lvert\zeta(n)\rvert<\delta$ 的拍所占份额的下极限几乎必然为正（在一个与初态无关的事件上），上极限几乎必然不超过 $\mathsf C_{\mathrm f}\,\delta^\theta$。
7. 只支在一行上的态。$2^{-3/2}<c<2\sqrt3-3$。只支在第 $l$ 行上的态在每个 $F_a$ 下仍只支在第 $l$ 行（这对一切 $c$ 成立）。对这样的初态与 $0<\varepsilon\le1$，当 $n\ge n_0(\varepsilon)$ 时 $\Pr\{\lvert\zeta(n)\rvert<\varepsilon\}\ge\mathsf C_{\mathrm r}\,\varepsilon^{\theta_{\mathrm r}}$，其中 $n_0(\varepsilon)=O(\ln(1/\varepsilon))$，$\mathsf C_{\mathrm r}>0$ 只依赖 $c$。与第 2 条合起来：对每个 $\theta<\theta_{\mathrm f}$，$\limsup_n\Pr\{\lvert\zeta(n)\rvert<\varepsilon\}\le\mathsf C_{\mathrm f}\,\varepsilon^\theta$，同时 $\liminf_n\Pr\{\lvert\zeta(n)\rvert<\varepsilon\}\ge\mathsf C_{\mathrm r}\,\varepsilon^{\theta_{\mathrm r}}$。$2\sqrt3-3\le c<\tfrac12$ 时没有这样的下界：顶点族里 $p_0\ge x_+$ 的态只支在一行上，对每一条门序列都不进入 $\lvert\zeta\rvert<\sqrt3\,x_+$（J.5 结论 4 第 4 条 (iv)）。

**读法（解释，不是定理）。** J.5.8「平稳概率与尾」对根标架正区给出到平谱的尾的指数 $\theta_*$；本页的 $\theta_{\mathrm f}$ 对一切不是平谱的单叶的态成立；数值上它较小（「数值」，没有证明），两者相容。$c\downarrow2^{-3/2}$ 时 $\theta_{\mathrm f}$ 的一阶近似是 $2\Lambda/(\tfrac56\ln^22)\approx4.995\,\Lambda$（$\tfrac56\ln^22$ 是 $\ln(2d_l(a_n))$ 在行的链下的渐近方差），常数 $\mathsf C_{\mathrm f}$ 随之发散；分界处的情形见结论八。

指数的证明。$\det(I-\mathsf N_\theta)=1-\tfrac12x-\tfrac34y+\tfrac14xy$，$x=2^{-\theta}$，$y=(2c)^{-\theta}$，它为零就是上面的方程。$2\times2$ 正矩阵的较小本征值是实的，小于两个对角元，所以小于 $\tfrac12$；于是 $\det(I-\mathsf N_\theta)=0$ 当且仅当 $\varrho_{\mathrm f}(\theta)=1$。把方程写成 $g(\theta)=\theta\ln\frac1{2c}-\ln\frac{4-2x}{3-x}=0$；$\ln\frac{4-2x}{3-x}$ 对 $\theta$ 的导数是 $x\ln2/((2-x)(3-x))$，随 $\theta$ 递减，所以 $g$ 是凸的，$g(0)=0$，$g'(0)=\ln\frac1{2c}-\tfrac12\ln2=-\tfrac32\Lambda<0$，$c<\tfrac12$ 时 $g\to\infty$：正根恰有一个。$\varrho_{\mathrm f}$ 连续，$\varrho_{\mathrm f}'(0)=-\Lambda<0$（链的平稳分布 $(\tfrac13,\tfrac23)$ 下 $-\ln(2d)$ 的均值），在 $(0,\theta_{\mathrm f})$ 上不等于一，所以小于一。$c\ge\tfrac12$ 时两行的行和对 $\theta>0$ 都小于一。在 $\theta_{\mathrm r}$ 处对角元 $\tfrac34(2c)^{-\theta}=1$，而正矩阵的谱半径大于每个对角元，所以 $\varrho_{\mathrm f}(\theta_{\mathrm r})>1$，$\theta_{\mathrm f}<\theta_{\mathrm r}$。$c\downarrow2^{-3/2}$ 时 $g'(0)\to0$，而 $g''$ 在 $[0,1]$ 上有不依赖 $c$ 的正下界，所以 $\theta_{\mathrm f}\to0$。$c\uparrow\tfrac12$ 时 $\ln\frac1{2c}\to0$，$g(1)<0$，$\theta_{\mathrm f}>1$；$\ln\frac{4-2x}{3-x}$ 随 $\theta$ 递增，在 $\theta=1$ 处是 $\ln\tfrac65$，所以 $\theta_{\mathrm f}\ge\ln\tfrac65/\ln\frac1{2c}\to\infty$；再由方程，$\theta_{\mathrm f}\ln\frac1{2c}\to\ln\tfrac43$，即 $\theta_{\mathrm f}/\theta_{\mathrm r}\to1$。

证明。第 1 条。记 $\nu_b=\lvert\mu_b\rvert$。由一拍的式子，第 $l$ 行一拍之后的范数满足

$$
\lvert\zeta'_l\rvert\ge\frac{2\bigl(\nu_l-\nu_l^2/\sqrt3-\nu_{l'}\nu_{l''}\bigr)}{1+\lvert\mu\rvert^2},
$$

因为行内项 $(\mu_{l,k'}\mu_{l,k''})_k$ 的范数不超过 $\nu_l^2/\sqrt3$（$ab+bc+ca\le(a+b+c)^2/3$），跨行项 $(\epsilon_k\mu_{l',k}\mu_{l'',k})_k$ 的范数不超过 $\nu_{l'}\nu_{l''}$（柯西—施瓦茨）。设 $l_*$ 使 $\mathsf W$ 的最小值取到（不唯一时任取一个），$m=\lvert\zeta_{l_*}\rvert>0$，$\mathsf r=(\max\mathsf e/\min\mathsf e)^{1/\theta}$；由最小性，$\lvert\zeta_l\rvert\le\mathsf r\,m$ 对每个 $l$ 成立。下一拍的行为 $j$，$d=d_{l_*}(j)$，则 $\nu_{l_*}=dm\ge cm$，$1+\lvert\mu\rvert^2\le1+(1+2\mathsf r^2)m^2\le1+\sqrt3(1+2\mathsf r^2)m$（$m\le\sqrt3$），再用 $(1-x)/(1+y)\ge1-x-y$，得

$$
\lvert\zeta'_{l_*}\rvert\ge2dm\,(1-C_1m),\qquad C_1=\tfrac1{\sqrt3}+\frac{\mathsf r^2}c+\sqrt3\,(1+2\mathsf r^2).
$$

取 $\delta_1\le1/(2C_1)$ 使 $\mathsf t=\varrho_{\mathrm f}(\theta)(1-C_1\delta_1)^{-\theta}<1$。$m<\delta_1$ 时，$\mathsf W(X_{n+1})\le\mathsf e_{[j=l_*]}\lvert\zeta'_{l_*}\rvert^{-\theta}\le\mathsf e_{[j=l_*]}(2d_{l_*}(j))^{-\theta}m^{-\theta}(1-C_1m)^{-\theta}$，对 $j$ 取平均，由佩龙向量满足的式子得 $\mathbb E\,\mathsf W(X_{n+1})\le\mathsf t\,\mathsf W(\tau,a)$。$m\ge\delta_1$ 时 $\lvert\zeta\rvert\ge\delta_1$，由结论二 $\lvert\zeta'\rvert\ge\mathsf L(c\delta_1)$，某一行的范数不小于 $\lvert\zeta'\rvert/\sqrt3$，所以 $\mathsf W(X_{n+1})\le\mathsf T=\max\mathsf e\,\bigl(\mathsf L(c\delta_1)/\sqrt3\bigr)^{-\theta}$。常数的次序是 $\theta\to\mathsf e,\mathsf r\to C_1\to\delta_1\to\mathsf t,\mathsf T$，没有循环。由结论二，不是平谱的态一拍之后仍不是平谱，$+\infty$ 不进入任何一步；$c=1$ 也包含在内。

第 2 条。迭代第 1 条，$\mathbb E\,\mathsf W(X_n)\le\mathsf t^n\mathsf W(X_0)+\mathsf T/(1-\mathsf t)$。又 $\min\mathsf e\,\lvert\zeta\rvert^{-\theta}\le\min\mathsf e\,(\max_l\lvert\zeta_l\rvert)^{-\theta}\le\mathsf W\le\max\mathsf e\,(\lvert\zeta\rvert/\sqrt3)^{-\theta}$，取 $\mathsf C_{\mathrm f}=\max\bigl(3^{\theta/2}\max\mathsf e,\ \mathsf T/(1-\mathsf t)\bigr)/\min\mathsf e$，再用马尔可夫不等式。

第 3 条。记 $D_n=\mathsf W(X_n)-\mathbb E[\mathsf W(X_n)\mid X_{n-1}]$，它是鞅差。由第 1 条，$(1-\mathsf t)\tfrac1N\sum_{n<N}\mathsf W(X_n)\le\tfrac1N\sum_{n=1}^ND_n+\mathsf T+\mathsf W(X_0)/N$（丢掉了 $-\mathsf W(X_N)/N\le0$）。取 $\kappa\in(1,2]$ 使 $\kappa\theta<\theta_{\mathrm f}$；$\mathsf W^\kappa\le(\max\mathsf e)^\kappa3^{\kappa\theta/2}\lvert\zeta\rvert^{-\kappa\theta}$，对指数 $\kappa\theta$ 用第 2 条，$\mathbb E\,\mathsf W(X_n)^\kappa$ 对 $n$ 一致有界，又由琴生不等式 $\mathbb E\lvert D_n\rvert^\kappa\le2^\kappa\mathbb E\,\mathsf W(X_n)^\kappa$，所以 $\sum_nn^{-\kappa}\mathbb E\lvert D_n\rvert^\kappa<\infty$，从而 $\sum_nn^{-\kappa}\mathbb E\bigl[\lvert D_n\rvert^\kappa\mid X_{n-1}\bigr]<\infty$ 几乎必然。由鞅的强大数律（文献结果，未在本书形式化；P. Hall 与 C. C. Heyde，*Martingale Limit Theory and Its Application*（1980），鞅的强大数律：鞅差 $D_n$ 与 $1\le\kappa\le2$，若 $\sum_nn^{-\kappa}\mathbb E[\lvert D_n\rvert^\kappa\mid\mathcal F_{n-1}]<\infty$ 几乎必然，则 $\tfrac1N\sum_{n\le N}D_n\to0$ 几乎必然；前提如上所证），$\tfrac1N\sum D_n\to0$ 几乎必然。所以 $\limsup_N\tfrac1N\sum_{n<N}\mathsf W(X_n)\le\mathsf T/(1-\mathsf t)$，而 $\lvert\zeta\rvert^{-\theta}\le\mathsf W/\min\mathsf e$。在这个事件上，前 $N$ 拍里 $\lvert\zeta(n)\rvert<\varepsilon$ 的拍数不超过 $\varepsilon^\theta\sum_{n<N}\lvert\zeta(n)\rvert^{-\theta}$，对一切 $\varepsilon$ 同时成立。

第 4 条。存在：由克雷洛夫—博戈留博夫定理（文献结果，未在本书形式化；S. Meyn 与 R. L. Tweedie，*Markov Chains and Stochastic Stability*，第 2 版（2009），[10.1017/CBO9780511626630](https://doi.org/10.1017/CBO9780511626630)，第 12 章 *Invariance and tightness*：局部紧、可分的度量空间上的弱费勒链，若对某个初分布，前 $n$ 拍分布的平均是胎紧的，则有不变概率）。前提：单叶的态组成紧集，不是平谱的态是其中的开集，乘以三行之后局部紧、可分；$F_j$ 连续并保持这个集合（结论二），转移概率只依赖行，所以有弱费勒性；$\{\mathsf W\le K\}$ 在全部单叶的态上是闭的，并含于 $\{\max_l\lvert\zeta_l\rvert\ge(\min\mathsf e/K)^{1/\theta}\}$，所以是不含平谱的紧集；由第 2 条与马尔可夫不等式得胎紧。分解：平谱 $\times$ 三行是吸收的，它的补集一拍之后不进入平谱（结论二），所以 $\pi$ 在两部分上的限制各自平稳；平谱上的链就是行的链，唯一的平稳分布是均匀的。积分：$\int\min(\mathsf W,K)\,d\pi'=\int\mathbb E_x\min\bigl(\mathsf W(X_n),K\bigr)\,d\pi'\le\int\min\bigl(K,\ \mathsf t^n\mathsf W+\mathsf T/(1-\mathsf t)\bigr)\,d\pi'$；$\mathsf W<\infty$ 在 $\pi'$ 下几乎处处成立，由控制收敛令 $n\to\infty$，再令 $K\to\infty$。这里不用到遍历性。尾：$\pi'\{\lvert\zeta\rvert<\varepsilon\}\le\varepsilon^\theta\int\lvert\zeta\rvert^{-\theta}d\pi'$。

第 5 条。$c\ge\tfrac12$ 时 $\theta_{\mathrm f}=\infty$。$c>\tfrac12$ 时，对每个不是平谱的 $x$ 与 $z<z_\circ$，由结论三第 1 条，$n$ 足够大时 $\Pr_x\{\lvert\zeta(n)\rvert<z\}=0$；由平稳性与控制收敛，$\pi'\{\lvert\zeta\rvert<z\}=\lim_n\int\Pr_x\{\lvert\zeta(n)\rvert<z\}\,d\pi'=0$。

第 6 条。上界来自第 3、4 条。若 $\pi'\{\lvert\zeta\rvert<\delta\}=0$，由平稳性，对 $\pi'$ 几乎每个初态与每个 $n$，$\Pr_x\{\lvert\zeta(n)\rvert<\delta\}=0$；这与 J.5 结论 4 第 4 条 (i)（一切态几乎必然 $\liminf_n\lvert\zeta(n)\rvert=0$）矛盾。份额的下极限为正也是 J.5 结论 4 第 4 条 (i)。

第 7 条。不变性：只支在第 $l$ 行时，另两行的线性项与行内项都是零，跨行项 $\mu_{b',k}\mu_{b'',k}$ 里至少一个因子在零行上。当拍的行不是 $l$ 时 $\lvert\mu\rvert=c\lvert\zeta\rvert$，由结论二 $\lvert\zeta'\rvert\le\mathsf U_+(c\lvert\zeta\rvert)$，所以 $\lvert\zeta'\rvert\le\rho\lvert\zeta\rvert$，$\rho=c/(2\sqrt3-3)<1$，并且 $\lvert\zeta'\rvert\le2c\lvert\zeta\rvert(1+c\lvert\zeta\rvert/\sqrt3)$。连续 $k$ 拍当拍的行都不是 $l$ 时，从任何这样的态出发，$\lvert\zeta_i\rvert\le\sqrt3\rho^i$，$\lvert\zeta_k\rvert\le C_3(2c)^k$，$C_3=\sqrt3\prod_{i\ge0}(1+c\rho^i)<\infty$。取 $k=\bigl\lfloor\ln(C_3/\varepsilon)/\ln\frac1{2c}\bigr\rfloor+1$，则 $C_3(2c)^k<\varepsilon$。给定第 $n-k$ 拍之前的历史，接下来 $k$ 拍当拍的行都不是 $l$ 的条件概率不小于 $\tfrac12(\tfrac34)^{k-1}\ge\tfrac12C_3^{-\theta_{\mathrm r}}\varepsilon^{\theta_{\mathrm r}}$（用 $(\tfrac34)^k\ge\tfrac34(\varepsilon/C_3)^{\theta_{\mathrm r}}$）。所以 $\mathsf C_{\mathrm r}=\tfrac12C_3^{-\theta_{\mathrm r}}$，$n_0(\varepsilon)=k$。

## 分界处：只支在一行上的态几乎所有的拍都在平谱旁

**设定。** $c=2^{-3/2}$。固定顶点所在的行 $l$，记 $s_n$ 为“$a_n=l$”（记作 $=$）或“$a_n\ne l$”（记作 $\ne$）。由于 $\Pr(a_{n+1}=l\mid a_n)$ 只看 $a_n$ 是否等于 $l$，$s_n$ 自己是两状态的马尔可夫链：从 $=$ 出发到 $=$、$\ne$ 各 $\tfrac12$，从 $\ne$ 出发到 $=$ 是 $\tfrac14$、到 $\ne$ 是 $\tfrac34$；这就是 J.5「门把二十四胞的顶点互换」的两状态链。顶点族的极化是 $p_{n+1}=\Psi(d\,p_n)$，$d=d_{=}=1$（$s_{n+1}$ 是 $=$）或 $d=d_{\ne}=c$（$s_{n+1}$ 是 $\ne$）。记 $\mathsf O_N(\varepsilon)$ 与 $\mathsf O_N^+(\varepsilon)$ 为前 $N$ 拍（$0\le n<N$）里 $p_n\ge\varepsilon$ 与 $p_n>\varepsilon$ 的拍数。

**结论八（手工推导，其中一步是计算机辅助的证明）：分界处的顶点族与只支在一行上的态。** 设 $c=2^{-3/2}$。

1. $(p_n,a_n)$ 在 $(0,1]\times$三行上没有平稳概率；在 $[0,1]\times$三行上，唯一的平稳概率是 $\delta_0\otimes$均匀。
2. 对每个起始的行，有一个只由行序列决定、概率为一的事件，在它上面对一切 $l$、一切 $p_0\in(0,1]$ 与一切 $\varepsilon>0$ 同时有 $\tfrac1N\mathsf O_N(\varepsilon)\to0$。
3. 只支在第 $l$ 行上的任何单叶的态，沿同一条行序列逐路径有 $\lvert\zeta(n)\rvert\le\sqrt3\,p_n$，其中 $p_n$ 从 $p_0=\lvert\zeta(0)\rvert/\sqrt3$ 出发；每一步取等当且仅当那一拍的态在第 $l$ 行的正极化顶点族里（或是平谱）；$\lvert\zeta(n)\rvert=\sqrt3\,p_n$ 对一切 $n$ 成立，当且仅当初态在第 $l$ 行的正极化顶点族里（或是平谱），否则从第一拍起严格小于。所以在第 2 条的事件上，这些态满足 $\lvert\zeta(n)\rvert\ge\varepsilon$ 的拍所占份额对一切 $\varepsilon>0$ 都趋于零：几乎所有的拍都在平谱旁。
4. 定量，两侧。上界：对一切初态与 $N\ge1$，$\mathbb E\,\mathsf O_N(\varepsilon)\le\sqrt{\mathsf C_{\mathrm o}N}/\mathsf m_\varepsilon$，$\mathsf C_{\mathrm o}\le48.15$，$\mathsf m_\varepsilon=\min(0.007,\ 0.0518\,\varepsilon^{2/5})$；只支在一行上的态满足 $\lvert\zeta(n)\rvert\ge\varepsilon$ 的拍数的期望不超过 $\sqrt{\mathsf C_{\mathrm o}N}/\mathsf m_{\varepsilon/\sqrt3}$。下界：对一切 $p_0\in(0,1]$ 与起始的行，

   $$
   \mathbb E\,\mathsf O_N^+\bigl(\tfrac13\bigr)\ge\frac1{\ln2}\Bigl(\frac{(\tfrac34)^{3/2}\ln2\cdot N^{3/2}}{2\sqrt{3N^2+4N^{3/2}+\tfrac94N}}-\ln\frac1{p_0}-h(s_0)\Bigr),
   $$

   右边的主项是 $\tfrac3{16}\sqrt N$。所以期望占位恰为 $\sqrt N$ 的量级。更大的门槛：$\Psi(\tfrac13)=\tfrac23$，$\Psi(\tfrac23)=\tfrac{20}{21}$，$\mathbb E\,\mathsf O_{N+1}^+(\tfrac23)$ 不小于上式右边的 $\tfrac14$，$\mathbb E\,\mathsf O_{N+2}^+(\tfrac{20}{21})$ 不小于它的 $\tfrac18$。一般地，$\Psi$ 在 $(0,1)$ 上满足 $\Psi(y)>y$，所以 $\Psi^k(\tfrac13)\uparrow1$；对每个 $k\ge1$，$\mathbb E\,\mathsf O_{N+k}^+\bigl(\Psi^k(\tfrac13)\bigr)$ 不小于上式右边的 $2^{-(k+1)}$（从 $p_n>\tfrac13$ 出发，接下来 $k$ 拍当拍的行都是 $l$ 的条件概率不小于 $\tfrac14\cdot2^{-(k-1)}$）。所以对每个固定的 $0<\varepsilon<1$，期望占位 $\mathbb E\,\mathsf O_N(\varepsilon)$ 都是 $\sqrt N$ 的量级。
5. 最大本征值重数不小于 $2$ 的只支在一行上的态，对每一条门序列，最大本征值都不超过 $\tfrac12$（负极化的顶点族不超过 $\tfrac13$），永不接近纯态。最大本征值单重的只支在一行上的态反过来：对每个起始的行，几乎必然最大本征值的上极限是 $1$，即无穷多次任意接近纯态；与第 3 条合起来，同一条轨道几乎所有的拍都在平谱旁，又无穷多次任意接近纯态。

**李雅普诺夫函数。** 记 $\omega(y)=\ln\frac{1+y}{1+3y^2}$，于是 $\ln\Psi(y)=\ln(2y)+\omega(y)$；$0\le y\le\tfrac13$ 时 $0\le\omega(y)\le\ln(1+y)\le y$。令

$$
\mathsf Y(p,s)=-\ln p+h(s)+B\,\mathsf u(s)\,p^{\beta},\qquad h(=)=0,\ h(\ne)=\tfrac12\ln2,\quad \beta=\tfrac25,\ B=\tfrac{13}5,\ \mathsf u(=)=1,\ \mathsf u(\ne)=\tfrac{43}{50}.
$$

$p\in(0,1]$ 时 $\mathsf Y\ge0$。记 $\operatorname{dr}(p,s)=\mathbb E[\mathsf Y(X_1)-\mathsf Y(X_0)\mid X_0=(p,s)]$，这一节里 $X_n=(p_n,s_n)$。线性部分是鞅差：$-\ln p'=-\ln p-\ln(2d')-\omega(d'p)$，而 $\sum_{s'}P(s,s')\bigl(-\ln(2d_{s'})+h(s')\bigr)-h(s)=0$——从 $=$ 出发是 $\tfrac12(-\ln2)+\tfrac12(\tfrac12\ln2+\tfrac12\ln2)=0$，从 $\ne$ 出发是 $\tfrac14(-\ln2)+\tfrac34(\tfrac12\ln2+\tfrac12\ln2)-\tfrac12\ln2=0$。这两式用到 $-\ln(2c)=\tfrac12\ln2$，只在 $c=2^{-3/2}$ 成立，这就是分界的特征（$\Lambda=0$）。所以

$$
\operatorname{dr}(p,s)=-\sum_{s'}P(s,s')\,\omega(d_{s'}p)+B\,p^\beta\Bigl[\sum_{s'}P(s,s')\,\mathsf u(s')\,(2d_{s'})^\beta\Bigl(\frac{1+d_{s'}p}{1+3d_{s'}^2p^2}\Bigr)^{\beta}-\mathsf u(s)\Bigr].
$$

记 $\mathsf q_s=\sum_{s'}P(s,s')\,\mathsf u(s')(2d_{s'})^\beta/\mathsf u(s)-1$；$\mathsf q_==0.0340906\ldots$，$\mathsf q_{\ne}=0.0364908\ldots$，都为正。

**小 $p$（手工推导）。** 设 $0<p\le2^{-7}$。由 $\omega(y)\le y$ 与 $\bigl((1+y)/(1+3y^2)\bigr)^\beta\ge1$（$y\le\tfrac13$），$\operatorname{dr}(p,s)\ge-\bar d_sp+B\,\mathsf u(s)\,\mathsf q_s\,p^\beta\ge\mathsf a_sp^\beta$，其中 $\bar d_==\tfrac12(1+c)$，$\bar d_{\ne}=\tfrac14+\tfrac34c$，$\mathsf a_s=B\,\mathsf u(s)\,\mathsf q_s-2^{-7(1-\beta)}\bar d_s$；$\mathsf a_==0.05181\ldots$，$\mathsf a_{\ne}=0.05356\ldots$。所以在 $(0,2^{-7}]$ 上 $\operatorname{dr}\ge0.0518\,p^{2/5}>0$。

**紧区间（计算机辅助的证明）。** 对 $s$ 取 $=$、$\ne$ 与一切 $p\in[2^{-7},1]$，$\operatorname{dr}(p,s)\ge0.007$。被估计的函数就是上面 $\operatorname{dr}$ 的式子，$p^\beta$ 作为公因子提出，$-\ln p+\ln p'$ 展开成 $-\ln(2d)-\omega(dp)$，避免大数相减；参数 $\beta,B,\mathsf u$ 都是有理数，$c=1/(2\sqrt2)$ 与 $\ln2$ 以区间进入，每一步运算向外舍入。从 $[2^{-7},1]$ 开始自适应二分，区间下界不小于 $0.007$ 的盒子被接受；端点都是二进制有理数，二分是精确的。程序核对：首尾端点是 $2^{-7}$ 与 $1$，相邻盒子的端点逐个衔接，长度之和精确等于 $1-2^{-7}$，所以覆盖完整。$s$ 是 $=$ 时用 $133$ 个盒子，最小下界 $0.0070214$，在 $[0.06789,0.06982]$；$s$ 是 $\ne$ 时用 $100$ 个盒子，最小下界 $0.0070005$，在 $[0.05045,0.05432]$。两套独立的实现得出同样的结论：一套用多精度区间算术（$100$ 位二进制，向外舍入）；另一套用精确的有理区间，每步向外舍入到 $140$ 位，$\ln$ 由反双曲正切级数加显式余项界给出，$\exp$ 由泰勒展开加余项界给出，$\sqrt2$ 由整数开方夹逼；两者的盒子数与最小下界相同。浮点上，$\operatorname{dr}$ 在这个区间上的最小值约为 $0.0083$（$=$，在 $p\approx0.056$）与 $0.0084$（$\ne$，在左端点 $p=2^{-7}$）。

合起来，$\mathsf Y$ 处处是下鞅，并且 $p\ge\varepsilon$ 时 $\operatorname{dr}(p,s)\ge\mathsf m_\varepsilon$。

**常数（手工推导）。** 增量：$\ln(p'/p)\in[\ln c,\ln(1+2/\sqrt3)]$（$\Psi(y)\ge y$，$\Psi(y)/y\le1+2/\sqrt3$），$\lvert\ln c\rvert=\tfrac32\ln2$ 较大；$\lvert h'-h\rvert\le\tfrac12\ln2$；$B\mathsf u\,p^\beta\in[0,B]$。所以 $\lvert\mathsf Y(X_1)-\mathsf Y(X_0)\rvert\le\mathsf D=2\ln2+B\approx3.9863$。方差：一拍的两个分支的概率 $q$ 都在 $[\tfrac14,\tfrac34]$，增量在两支上取 $x_=,x_{\ne}$ 时，$\mathbb E\Delta^2\ge q(1-q)(x_=-x_{\ne})^2\ge\tfrac3{16}(x_=-x_{\ne})^2$。$p\le2^{-7}$ 时 $x_=-x_{\ne}=-2\ln2-\omega(p)+\omega(cp)+B\bigl(\Psi(p)^\beta-\mathsf u(\ne)\Psi(cp)^\beta\bigr)$，绝对值不小于 $2\ln2-2^{-7}-B\bigl((1+2/\sqrt3)2^{-7}\bigr)^\beta=0.8709\ldots$，所以 $\mathbb E\Delta^2\ge0.142$；$p\ge2^{-7}$ 时 $\mathbb E\Delta^2\ge\operatorname{dr}^2\ge0.007^2$。所以 $\mathbb E\Delta^2\ge\mathsf v=4.9\times10^{-5}$ 处处成立。乘积：$(0,\tfrac13]$ 上 $-\mathbb E\,\omega\le0$，$\bigl((1+y)/(1+3y^2)\bigr)^\beta\le e^{\beta p}$，所以 $\operatorname{dr}\le Bc_1p^\beta$，$c_1=(1+\max_s\mathsf q_s)e^{\beta/3}-1$；又 $\mathsf Y\le-\ln p+\tfrac12\ln2+B$，$\sup_p(-\ln p)p^\beta=1/(e\beta)$，所以 $\mathsf Y\operatorname{dr}\le Bc_1\bigl(1/(e\beta)+(\tfrac12\ln2+B)3^{-\beta}\bigr)\le1.351$；$[\tfrac13,1]$ 上 $\mathsf Y\operatorname{dr}\le(\ln3+\tfrac12\ln2+B)\mathsf D\le16.126$。记 $\mathsf b=16.126$，$\mathsf C_{\mathrm o}=2\mathsf b+\mathsf D^2\le48.15$。

**没有平稳概率的引理（手工推导）。** 设 $X_n$ 是可测空间 $S$ 上的马尔可夫链，$\mathsf Y:S\to[0,\infty)$ 可测，对一切 $x$：$\lvert\mathsf Y(X_1)-\mathsf Y(X_0)\rvert\le\mathsf D$（对 $X_1$ 的每个可能的值），$\mathbb E_x[\mathsf Y(X_1)-\mathsf Y(X_0)]\ge0$，$\mathbb E_x[(\mathsf Y(X_1)-\mathsf Y(X_0))^2]\ge\mathsf v>0$。则这条链没有平稳概率。

证明。设 $\pi$ 是平稳概率。对 $K>\mathsf D$ 令 $f_K=\min(\mathsf Y,K)^2$，它有界，所以 $\int(\mathbb E_xf_K(X_1)-f_K(x))\,d\pi=0$。逐点分三种情形：$\mathsf Y(x)\le K-\mathsf D$ 时 $\mathsf Y(X_1)\le K$，差是 $2\mathsf Y(x)\,\mathbb E_x\Delta+\mathbb E_x\Delta^2\ge\mathsf v$；$\mathsf Y(x)\ge K+\mathsf D$ 时两端都截在 $K$，差为零；其余情形，$\min(\cdot,K)$ 是 $1$-利普希茨的，两端截断后都不超过 $K$，差不小于 $-2K\mathsf D$。所以 $0\ge\mathsf v\,\pi\{\mathsf Y\le K-\mathsf D\}-2K\mathsf D\,\pi\{K-\mathsf D<\mathsf Y<K+\mathsf D\}$。取 $K_j=2j\mathsf D$，区间 $((2j-1)\mathsf D,(2j+1)\mathsf D)$ 两两不交，它们的 $\pi$ 质量 $\alpha_j$ 满足 $\sum_j\alpha_j\le1$，所以 $\liminf_jj\alpha_j=0$（否则从某个 $j$ 起 $\alpha_j\ge\gamma/j$，和发散）。沿这个子列 $K_j\alpha_j\to0$；$\mathsf Y$ 处处有限，$\pi\{\mathsf Y\le K_j-\mathsf D\}\to1$，得 $\mathsf v\le0$，矛盾。这里不需要 $\int\mathsf Y\,d\pi<\infty$。

证明。第 1 条。在 $(0,1]\times$三行上用上面的引理（$\mathsf Y$ 只通过 $s$ 依赖行，它在 $(p,a)$ 链与 $(p,s)$ 链上的条件期望相同；$\mathsf Y$ 连续，一拍只有两个分支，增量界对每个分支成立）。$\{0\}\times$三行与 $(0,1]\times$三行都是吸收的（$\Psi(0)=0$，$p>0$ 推出 $\Psi(dp)>0$），所以 $[0,1]\times$三行上的平稳概率在 $(0,1]\times$三行上的限制若不为零，归一之后仍是平稳概率，矛盾；它全部落在 $p=0$ 上，那里的链就是行的链，平稳分布唯一，是均匀的。

第 4 条的上界。记 $\mathsf Y_n=\mathsf Y(X_n)$。$\mathbb E[\mathsf Y_{n+1}^2-\mathsf Y_n^2\mid X_n]=2\mathsf Y_n\operatorname{dr}(X_n)+\mathbb E[\Delta_n^2\mid X_n]\le2\mathsf b+\mathsf D^2=\mathsf C_{\mathrm o}$，所以 $\mathbb E\,\mathsf Y_N^2\le\mathsf Y_0^2+\mathsf C_{\mathrm o}N$；又 $\mathbb E\,\mathsf Y_N-\mathsf Y_0=\mathbb E\sum_{n<N}\operatorname{dr}(X_n)\ge\mathsf m_\varepsilon\,\mathbb E\,\mathsf O_N(\varepsilon)$，而 $\mathbb E\,\mathsf Y_N\le\sqrt{\mathsf Y_0^2+\mathsf C_{\mathrm o}N}\le\mathsf Y_0+\sqrt{\mathsf C_{\mathrm o}N}$。界对初态一致。只支在一行上的态由第 3 条换成 $p_n\ge\varepsilon/\sqrt3$。

第 2 条。固定 $l$ 与起始的行，取 $p_0=1$。$\sum_{n<N}\operatorname{dr}(X_n)=\mathsf Y_N-\mathsf Y_0-M_N$，$M_N$ 是增量不超过 $2\mathsf D$ 的鞅，$\mathbb E M_N^2\le4\mathsf D^2N$。由切比雪夫不等式，$\Pr\{\mathsf Y_{j^2}>\gamma j^2\}\le(\mathsf Y_0^2+\mathsf C_{\mathrm o}j^2)/(\gamma^2j^4)$ 与 $\Pr\{\lvert M_{j^2}\rvert>\gamma j^2\}\le4\mathsf D^2/(\gamma^2j^2)$ 对 $j$ 可和；由博雷尔—坎泰利引理（文献结果，未在本书形式化；R. Durrett，*Probability: Theory and Examples*，第 5 版（2019），[10.1017/9781108591034](https://doi.org/10.1017/9781108591034)，第一博雷尔—坎泰利引理：概率之和有限的一列事件几乎必然只发生有限个；取 $\gamma=1/i$ 可数个），几乎必然 $\mathsf Y_{j^2}/j^2\to0$、$M_{j^2}/j^2\to0$。在这个事件上，对一切 $\varepsilon$ 同时有 $\mathsf O_{j^2}(\varepsilon)\le\mathsf m_\varepsilon^{-1}\sum_{n<j^2}\operatorname{dr}(X_n)=o(j^2)$；$\mathsf O_N(\varepsilon)$ 对 $N$ 不减，$j^2\le N<(j+1)^2$ 时 $\mathsf O_N(\varepsilon)/N\le\mathsf O_{(j+1)^2}(\varepsilon)/j^2\to0$。$\Psi$ 在 $[0,1]$ 上递增，所以沿同一条行序列 $p_n$ 对 $p_0$ 单调，$p_n\le p_n^{(1)}$（从 $p_0=1$ 出发的那一条）；$p_n^{(1)}$ 只由行序列决定。对三个 $l$ 取交即得。

第 3 条。不变性见结论七第 7 条的证明。$\lvert\mu\rvert=d\lvert\zeta\rvert$，由结论二与结论一第 1 条，$\lvert\zeta'\rvert\le\mathsf U_+(d\lvert\zeta\rvert)$，取等的条件如所说；$\lvert\zeta\rvert\le\sqrt3$，$\mathsf U_+$ 在 $[0,\sqrt3]$ 上递增，$\mathsf U_+(\sqrt3y)=\sqrt3\,\Psi(y)$。归纳：$\lvert\zeta(n)\rvert\le\sqrt3p_n$ 推出 $\lvert\zeta(n+1)\rvert\le\mathsf U_+(d\sqrt3p_n)=\sqrt3\,\Psi(dp_n)=\sqrt3p_{n+1}$。两条轨道用同一条行序列，这是逐路径的比较。

第 4 条的下界。记 $Z_n=\ln p_n-h(s_n)\le0$，$M_n$ 是增量为 $\ln(2d_{s_{n+1}})-h(s_{n+1})+h(s_n)$ 的鞅：从 $=$ 到 $=$ 是 $+\ln2$，到 $\ne$ 是 $-\ln2$；从 $\ne$ 到 $=$ 是 $+\tfrac32\ln2$，到 $\ne$ 是 $-\tfrac12\ln2$；条件均值为零，条件方差在 $[\tfrac34\ln^22,\ln^22]$ 里，增量不超过 $\tfrac32\ln2$。则 $Z_n=Z_0+M_n+\sum_{k<n}\omega(d_{s_{k+1}}p_k)$。$\omega(y)<0$ 只在 $y>\tfrac13$ 时发生，这要求 $p_k>\tfrac13$，而且 $\omega\ge-\ln2$ 在 $[0,1]$ 上成立（等价于 $(3y+1)(y-1)\le0$）。由 $Z_n\le0$，逐路径

$$
\ln2\cdot\mathsf O_n^+\bigl(\tfrac13\bigr)\ge\ln p_0-h(s_0)+M_n.
$$

左边不为负，所以 $\ln2\cdot\mathbb E\,\mathsf O_N^+(\tfrac13)\ge\mathbb E M_N^{+}+\ln p_0-h(s_0)$，$\mathbb E M_N^{+}=\tfrac12\mathbb E\lvert M_N\rvert$。由赫尔德不等式（$M^2=\lvert M\rvert^{2/3}\lvert M\rvert^{4/3}$），$\mathbb E\lvert M_N\rvert\ge(\mathbb E M_N^2)^{3/2}/(\mathbb E M_N^4)^{1/2}$。$\mathbb E M_N^2\ge\tfrac34\ln^22\cdot N$。四阶矩：$\mathbb E[M_{n+1}^4-M_n^4\mid\mathcal F_n]\le6\ln^22\cdot M_n^2+4\lvert M_n\rvert\,\mathbb E[\lvert\Delta M\rvert^3\mid\mathcal F_n]+\mathbb E[(\Delta M)^4\mid\mathcal F_n]$，后两项用 $\lvert\Delta M\rvert\le\tfrac32\ln2$ 与条件方差不超过 $\ln^22$ 估计，再用 $\mathbb E M_n^2\le\ln^22\cdot n$、$\mathbb E\lvert M_n\rvert\le\ln2\cdot\sqrt n$ 与 $\sum_{n<N}\sqrt n\le\tfrac23N^{3/2}$ 求和，得 $\mathbb E M_N^4\le\ln^42\,\bigl(3N^2+4N^{3/2}+\tfrac94N\bigr)$。代入即得所说的式子；$N\to\infty$ 时主项是 $\tfrac12(\tfrac34)^{3/2}/\sqrt3\cdot\sqrt N=\tfrac3{16}\sqrt N$。更大的门槛：当前在第 $l$ 行时接下来 $k$ 拍都在第 $l$ 行的条件概率是 $2^{-k}$，不在时是 $2^{-(k+1)}$，都不小于 $2^{-(k+1)}$；这 $k$ 拍里 $p$ 按 $\Psi$ 走，$\Psi$ 递增，$n\mapsto n+k$ 是单射，所以每次 $p_n>\tfrac13$ 之后 $p_{n+k}>\Psi^k(\tfrac13)$ 的条件概率不小于 $2^{-(k+1)}$。

第 5 条。这样的态在第 $l$ 行的顶点标架上对角（J.5「九个矩阵的方阵」第 3 条）。由 J.5「六个标架上的本征值」，一拍在这个标架里把本征值换成 $\lambda_i$（当拍的行是 $l$）或 $c\lambda_i+\tfrac14(1-c)$（否则），再平方、归一，两步都保持本征值的大小次序与相等关系。所以最大本征值的重数永远不小于 $2$，它不超过 $\tfrac12$；负极化的顶点族的最大本征值是三重的 $\tfrac14(1-p)\le\tfrac13$。最大本征值单重时，按大小记本征值 $\lambda_0>\lambda_1\ge\lambda_2\ge\lambda_3$，$\mathfrak r=\lambda_1/\lambda_0<1$，$\mathfrak p=(1-\mathfrak r)/(1+3\mathfrak r)\in(0,1]$。由 J.5.3「族里的态去哪里」中「顶点标架族」第 4 条，沿同一条门序列 $\mathfrak p_n\ge p_n$，$p_n$ 是从 $p_0=\mathfrak p_0$ 出发的顶点族的极化；由 J.5 结论 5 第 4 条，几乎必然 $\limsup_np_n=1$，所以 $\limsup_n\mathfrak p_n=1$，即 $\liminf_n\mathfrak r_n=0$。又 $1=\sum_i\lambda_i\le\lambda_0(1+3\mathfrak r)$，所以 $\lambda_0(n)\ge1/(1+3\mathfrak r_n)$，$\limsup_n\lambda_0(n)=1$；$\lambda_0$ 的本征向量在随动坐标里不动（同一节第 1 条），态沿一个子列趋于它的纯态。

**读法（解释，不是定理）。** $c$ 略大于 $2^{-3/2}$ 时 $\Lambda>0$，$-\ln p+h$ 的线性部分有负的漂移 $-\Lambda$ 的量级，而修正项只贡献 $O(p^\beta)$，在小 $p$ 处压不住：$\mathsf Y$ 不再是下鞅，这与结论七给出的平稳概率不矛盾。三行都不为零的态没有这样的一维约化：线性化里三个行的乘子之积每拍恰是 $8c^2=1$（J.5「分界 $1-\eta=2^{-3/2}$」），三行的对数在线性化里是一个平面上零漂移的游动，单独一个对数不能同时控制它们的和与差。根标架正区上，三张面把轨道弹回，[J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)「恰在分界处：正区上仍有平稳概率」把和与差合进一个李雅普诺夫函数，证明那里在分界处有平稳概率，与本节只支在一行上的态正相反；其余三行都不为零的态没有证明。

**与本页其余部分及 J.5 的关系（解释，不是定理）。** 结论七说 $c>2^{-3/2}$ 时 $\lvert\zeta\rvert^{-\theta}$ 的时间平均有界，在平谱旁停留的时间份额随 $\varepsilon$ 按幂次变小；恰在分界处反过来，只支在一行上的态离开平谱的时间份额为零。两者不矛盾：结论七的 $\theta_{\mathrm f}\to0$，常数在 $c\downarrow2^{-3/2}$ 时发散。J.5 结论 5 第 4 条说分界处顶点族几乎必然 $\limsup_np_n=1$，结论 4 第 2 条说不是平谱的态几乎必然无穷多次 $\lvert\zeta\rvert>r_c$：离开平谱的拍有无穷多个，但期望个数只有 $\sqrt N$ 的量级。J.5 结论 4 第 4 条 (i) 说的近平谱的拍有正的频率，对只支在一行上的态在分界处加强为频率趋于一。在分界处，最大本征值单重的只支在一行上的态几乎所有的拍都在平谱旁，同时又无穷多次任意接近纯态（结论八第 3、5 条）。

## 数值（`NUM`）

- 一拍的两侧比值。二十六万个单叶的态（秩一到秩四、近平谱、两类极值谱放在随机标架里、三个顶点标架上的随机谱），三种当拍的行：$\min\lvert\zeta'\rvert/\mathsf L(c\lvert\zeta\rvert)$ 在 $c=0.45,\ 0.5,\ 0.55,\ 0.7,\ 0.9$ 时是 $1.000037,\ 1.000042,\ 1.000048,\ 1.000068,\ 1.000031$，$c=1$ 时是 $1$（样本里含取等的谱）；$\max\lvert\zeta'\rvert/\mathsf U_+(\lvert\zeta\rvert)$ 都不超过 $1$。负极化的顶点族在当拍的行不是它那一行时与 $\mathsf L(c\lvert\zeta\rvert)$ 的差不超过 $3\times10^{-16}$。
- 负极化的顶点族趋于 $z_\circ$。沿当拍的行始终不是它那一行的门序列，两万拍，四个初态：$\sqrt3\lvert p_n\rvert$ 在 $c=0.55,\ 0.7,\ 0.9,\ 1$ 时与 $z_\circ=0.237457588977,\ 0.494871659305,\ 0.571992001120,\ 0.577350269190$ 在十二位上一致。行的马尔可夫链四十万拍的后半段最小值与 $z_\circ$ 之比：$c=0.7,\ 0.9,\ 1$ 时到十位都是 $1$，$c=0.55$ 时是 $1.00077$。$c\downarrow\tfrac12$ 时收缩极慢，需要很长的“不是那一行”的段，所以没有用贴近 $\tfrac12$ 的 $c$ 去核对下极限。
- 一般的态远离 $z_\circ$。六百六十个态（秩一到秩四与秩八的随机态、近平谱、极值谱、顶点标架上的随机谱），八百拍，三种取行的方式（马尔可夫链、每拍取使 $\lvert\zeta'\rvert$ 最小的行、避开系数最大的行）：逐拍的界 $\lvert\zeta(n)\rvert\ge\min(z_\circ,\mathsf k^n(\lvert\zeta(0)\rvert))$ 没有一次违反；第三百拍以后的最小值，$c=0.55,\ 0.7,\ 0.9$ 时约为 $1.29,\ 1.62,\ 1.73$，对应的 $z_\circ$ 是 $0.2375,\ 0.4949,\ 0.5720$。
- 速度。负极化的顶点族沿“始终不是那一行”：$c=0.45$、$p_0=-\tfrac13$ 时 $\lvert\zeta(n)\rvert/(2c)^n\to0.2027$；$c=\tfrac12$ 时 $n=10^6$ 处 $n\lvert\zeta(n)\rvert=3.4639$，$2\sqrt3=3.4641$。
- 指数。$c=0.36,\ 0.38,\ 0.40,\ 0.42,\ 0.44,\ 0.46,\ 0.48$ 时，$\theta_{\mathrm f}$ 是 $0.063,\ 0.300,\ 0.623,\ 1.092,\ 1.837,\ 3.227,\ 7.016$，$\theta_{\mathrm r}$ 是 $0.876,\ 1.048,\ 1.289,\ 1.650,\ 2.250,\ 3.450,\ 7.047$。在 $2^{-3/2}<c<\tfrac12$ 的四百点网格上，J.5.8 的 $\theta_*$ 与 $\theta_{\mathrm f}$ 之比最小是 $2.41$（在 $c\to\tfrac12$ 一端），即网格上处处 $\theta_*>\theta_{\mathrm f}$。
- 停留时间的尾。平稳化之后（去掉前百分之十），只支在一行上的态：$c=0.38$（$3.6\times10^7$ 个样本）时 $\Pr\{\lvert\zeta\rvert<\varepsilon\}$ 在 $\varepsilon=10^{-1},\ 10^{-3},\ 10^{-6},\ 10^{-9},\ 10^{-12}$ 是 $0.213,\ 0.050,\ 6.4\times10^{-3},\ 7.5\times10^{-4},\ 9.1\times10^{-5}$，局部斜率在 $\varepsilon\in[10^{-12},10^{-2}]$ 上是 $0.29$–$0.32$；$c=0.42$（$4.3\times10^8$ 个样本）时局部斜率从 $1.25$ 降到约 $1.1$。都与 $\theta_{\mathrm f}$ 相合。一般的态与根标架正区的态，$c=0.38$ 时 $\Pr\{\lvert\zeta\rvert<0.1\}$ 分别约为 $1.3\times10^{-7}$ 与 $1.1\times10^{-7}$，远轻于 $\theta_{\mathrm f}$ 给出的尾。
- 分界处的占位。四百条路径，初态 $p_0=1$，对数域迭代：$\varepsilon=0.1$ 时 $\tfrac1N\mathsf O_N(\varepsilon)\cdot\sqrt N$ 在 $N=10^4,\ 10^5,\ 10^6$ 是 $12.1,\ 12.8,\ 12.8$，$\varepsilon=0.01$ 时是 $18.0,\ 19.3,\ 19.3$，比例乘 $\sqrt N$ 是平的；$\varepsilon=\tfrac13$、$N=10^5$ 时约为 $7.8$，结论八第 4 条的下界 $0.19$ 松约四十倍，$\varepsilon=0.1$ 时上界的常数是 $\sqrt{48.15}/0.007\approx991$。只支在一行上的态的最大本征值（结论八第 5 条的两种情形）：$(0.4,0.39,0.2,0.01)$ 走二十万拍，最大本征值的上确界到 $1.0$（浮点下与 $1$ 不可分）；$(0.4,0.4,0.2,0)$ 是 $0.5$。
- 以上都是浮点计算，不是区间算术；结论八里区间算术的一步见那里。

## 尚未证明的部分

- $2\sqrt3-3\le c\le\tfrac12$ 时，不在结论五第 3 段所列各族里的态，下极限是零还是正。已知下极限为正的只有顶点族与一个顶点标架上最大本征值单重的态；J.5.6 把顶点族横向失稳的手工推导推到 $c>c_{\mathrm A}\approx0.5720$，从 $2\sqrt3-3$ 附近到 $c_{\mathrm A}$ 只有区间算术的数值下界，所以这一段上连顶点族的横向失稳也没有证明。猜测一般的态的下极限是零，没有证明。
- $\tfrac12<c\le1$ 时，一般的态实际的下极限远大于 $z_\circ$（「数值」），对勒贝格几乎所有的初态最好的下界没有求出。
- 停留时间的尾的精确指数。猜测：只支在一行上的态的尾指数恰为 $\theta_{\mathrm f}$；一般的态的尾严格轻于 $\theta_{\mathrm f}$。已证的只是结论七第 2、7 条的上下界；$\theta_*>\theta_{\mathrm f}$ 只有网格上的数值。
- 分界 $c=2^{-3/2}$ 处：本页只对只支在一行上的态有结论（结论八）。根标架正区在分界处有平稳概率（J.5.8「恰在分界处：正区上仍有平稳概率」），与只支在一行上的态形成对照：线性化里三个行模之积每拍恰好乘以 $8c^2=1$，只支在一行上的态没有这个约束。其余三行都不为零的态（不在任何根标架正区里的）长时间的分布没有证明。占位的期望里 $\sqrt N$ 前的常数（$\varepsilon=\tfrac13$）只夹在约 $0.19$ 与约 $990$ 之间，精确值没有求出。
