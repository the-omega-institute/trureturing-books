# J.5.8 低保留率下的根标架正区：无穷多次回到平谱旁与一个平稳分布 {#sec-klein64-root-low-retention}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 结论 6 证明：在根标架上对角、在正区里的态，$2^{-3/2}\le c\le1$ 时对每一条门序列都不趋于平谱。「根标架旁的同步」第 2 条又证明 $\tfrac12<c<1$ 时这些态三个比的最大值的上极限不超过 $r_*$，第 3 条证明 $0.55\le c<1$ 时它们对每一条门序列同步；[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「保留率低于 0.55 时的根标架」第 3 条用计算机辅助的证明把同步推到 $0.51\le c<0.55$，那里的同步只是几乎必然的，并给出平稳分布的唯一与三行相等且为负的横向指数。$2^{-3/2}\le c\le\tfrac12$ 时 $g$ 在 $[0,1)$ 上没有不动点（第 1 条），J.5 只说正区仍不变，J.5.5 同一节第 4 条又说几乎必然 $\limsup_n\max_lr_l(n)=1$；这些态长时间在哪里，此外没有说。这一页回答这件事，并对 $2^{-3/2}<c<1$ 给出长时间分布的存在与它的尾。

答案如下。正区的闭包除了正区与它的面，还有三条平面族拼成的“三足”：每条足的一端是平谱，另一端是本征值为 $(\tfrac12,\tfrac12,0,0)$ 的压扁的态。$2^{-3/2}\le c\le\tfrac12$ 时，对每一条门序列 $\lvert\zeta(n)\rvert\ge\tfrac1{36}$ 无穷多次；而几乎必然地，每个比的上极限都是一，$\lvert\zeta(n)\rvert$ 的下极限是零：态无穷多次任意贴近某个压扁的态，也无穷多次任意接近平谱。$\tfrac12$ 是锐利的分界：$\tfrac12<c<1$ 时，对每一条门序列，态从某一拍起离三足与平谱都有正的距离（离平谱的距离对一切不是平谱的态公共的下界见 [J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood) 结论三）。$2^{-3/2}<c<1$ 时正区上有平稳概率，到三足与到平谱的尾都有幂次的上界；$2^{-3/2}<c<\tfrac12$ 时到三足的尾另有幂次的下界，并且同一条行序列下的任意两个初态几乎必然无穷多次任意接近。

没有证明的有：平稳概率是否唯一（$0.51\le c<0.55$ 时由 J.5.5 给出），$2^{-3/2}\le c<0.51$ 时的同步；$c=2^{-3/2}$ 时平稳概率是否存在；尾的精确指数（本页定义了一个候选尾指数，证明它夹在两个显式的指数之间，数值另列，尾恰为这个指数是猜想）。详见最后一节。

与 J.5 其余各处的关系：J.5 结论 4 第 2 条说，分界处及其上方不是平谱的单叶的态几乎必然无穷多次 $\lvert\zeta\rvert>r_c$，与这里的下极限为零合起来，正说明本征值不收敛；正区里的态三行的系数都不为零，下极限仍是零。[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 结论 4 第 4 条 (i) 说，$0<c<2\sqrt3-3$ 时对每个起始的行，在一个与初态无关的概率为一的事件上 $\liminf_n\sup_\tau\lvert\zeta(n;\tau)\rvert=0$（上确界取遍一切单叶的初态 $\tau$），所以 $2^{-3/2}\le c<2\sqrt3-3$ 时正区里的态的下极限为零也可由它得到（即同一条的 (ii)），本页「分界到 $\tfrac12$」第 2 条把这一点推到 $2\sqrt3-3\le c\le\tfrac12$；同一条的 (iv) 又说，$2\sqrt3-3\le c<1$ 时顶点族里 $p_0\ge x_+$ 的态对每一条门序列都有 $\lvert\zeta\rvert\ge\sqrt3\,x_+$，所以在 $2\sqrt3-3\le c\le\tfrac12$ 上，正区里的态与顶点族里的这些态长时间的行为不同。顶点标架上其余的态见 [J.5.6](appendix-j-s05-s06-klein64-vertex-family.md#sec-klein64-vertex-family)「顶点标架上其余的态」，本页不涉及。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导，另用到三条文献结果（莱维零一律、克雷洛夫—博戈留博夫定理、反向的法图引理），各处标明前提怎样满足；解释与数值（`NUM`）分别标出。

**记号。** 沿用 J.5：$c=1-\eta$ 是保留率，$\Lambda=\ln2+\tfrac23\ln c$（「分界 $1-\eta=2^{-3/2}$」）；随动坐标、当拍的行及其马尔可夫链（留在原行的概率 $\tfrac12$，换到另两行各 $\tfrac14$）、$a_n$、$d_b$（「随动坐标里的一拍」）；第 $a$ 行当拍的一拍 $F_a$ 与极限点的集合 $\Omega$（结论 4 第 3 条，本页在正区的闭包与三行的乘积上取）；系数 $\zeta$、三个模 $m_l$、$\mu=D\,m$、映射 $Q$ 与标号（「六个标架上的本征值」）；正区与它的不等式（结论 6）；比 $r_l=\lambda_l/\lambda_0$、$g$、$r_*$ 与 $r$ 坐标里的 $F_a$（「根标架旁的同步」）；平面族与 $\chi(y)=2y/(1+y^2)$（「顶点族：只剩一个极化」）；$\varkappa(y)=(1-y)/(1+y)$ 与符号 $\mathfrak s$（「顶点族的横向」）；带符号的比 $\varsigma$（[J.5.6](appendix-j-s05-s06-klein64-vertex-family.md#sec-klein64-vertex-family)「锐化的横向锥」）。对行的序列 $w=(w_1,\dots,w_k)$ 记 $F_w=F_{w_k}\circ\cdots\circ F_{w_1}$。本页另引入的记号只在本页有效：两模之和 $\mathsf s_l$ 与几何平均 $\mathsf p_l$；三足 $\mathfrak L_l$ 与 $\mathfrak L$；压扁的态 $\mathsf f_l$；平面族的比较轨道 $y_n$；成对的增量 $\mathsf b(l,j)$；马尔可夫链 $X_n$；$\alpha=(2c)^{-\theta}$ 与 $\beta_\theta=(2\sqrt c)^{-\theta}$（不是 J.5「顶点族的横向」的证明与 J.5.6 里 $v_\pm$ 下的分量 $\alpha,\beta$）；矩阵 $\mathsf M_\theta$、它的谱半径 $\mathsf R(\theta)$ 与佩龙向量 $(\mathsf h_=,\mathsf h_{\ne})$；指数 $\theta_*$、$\theta^+$；李雅普诺夫函数 $\mathsf V$、常数 $\mathsf a,\mathsf B,\mathsf C_\theta,\mathsf C'_\delta$ 与水平 $\mathsf u$；平稳概率 $\pi$；线性化的向量 $\mathsf x_n$ 与矩阵 $\mathsf A(y,j)$；压力 $\mathsf P_c(\theta)$ 与候选尾指数 $\theta_c$。本页的 $\theta$ 是指数，不是 J.5 数值一节里的倾斜角；证明里临时用的 $\delta,\delta',\mathsf q,\mathsf w,\mathsf S,f,e_n,r_0,C,L,\varepsilon$ 只在所在的那一段有效。

## 正区的闭包与三足

**设定。** 态在某个根标架上对角，在结论 6 的正区里，以最大本征值的向量作标号 $0$（正区里它唯一，「根标架旁的同步」第 2 条 (a) 的证明），三个模 $m_l>0$。三个模是那一列的三个系数各乘以 $\pm1$，所以 $\lvert m\rvert=\lvert\zeta\rvert$ 就是离平谱的距离。由 $m_l=\lambda_0+\lambda_l-\lambda_{l'}-\lambda_{l''}$ 与本征值之和为一，

$$
1+\sum_km_k=4\lambda_0,\qquad \sum_km_k-2m_l=1-4\lambda_l,\qquad 1-r_l=\frac{2\,\mathsf s_l}{1+\sum_km_k},\qquad \mathsf s_l=m_{l'}+m_{l''}.
$$

所以在模的坐标里，正区是 $\{m_l>0,\ \sum_km_k-2m_l\le1\}$，它的闭包把 $m_l>0$ 换成 $m_l\ge0$。记 $\mathsf p_l=\sqrt{m_{l'}m_{l''}}$；由 $1+\sum_km_k\le4$，$\mathsf p_l\le\tfrac12\mathsf s_l\le1-r_l$，又 $\mathsf p_l\le\lvert m\rvert$。

**正区的闭包与三足（手工推导）。** 设 $0<c<1$。对每一条门序列：

1. 正区在一拍下不变，标号 $0$ 的向量一直是最大本征值的向量，所在的根标架也不变（结论 6；「根标架旁的同步」第 2 条 (a) 的证明）。所以正区里的轨道永远不到达闭包的边界。
2. 闭包里的态分三种：正区；恰有一个模为零的面，一拍之后进入正区；三足 $\mathfrak L=\mathfrak L_1\cup\mathfrak L_2\cup\mathfrak L_3$，$\mathfrak L_l=\{m_{l'}=m_{l''}=0\}=\{r_l=1,\ r_{l'}=r_{l''}\}$。在 $\mathfrak L_l$ 上记 $y=m_l\in[0,1]$，则 $y=\varkappa(r_{l'})$；三条足交于平谱 $y=0$。
3. $\mathfrak L_l$ 是平面族：九个系数里只有第 $l$ 行、这一列的那一个不为零。它在每个 $F_a$ 下不变：$F_l$ 给 $y\mapsto\chi(y)$，$F_b$（$b\ne l$）给 $y\mapsto\chi(cy)$。
4. 压扁的态 $\mathsf f_l$ 是 $\mathfrak L_l$ 上 $y=1$ 的端点：第 $l$ 个比是一，另两个是零，本征值 $(\tfrac12,\tfrac12,0,0)$；在第 $l$ 行的顶点标架里，它支在两个槽上，对角元各 $\tfrac12$，没有相干。$F_l(\mathsf f_l)=\mathsf f_l$；$b\ne l$ 时 $F_b(\mathsf f_l)$ 是 $\mathfrak L_l$ 上 $y=2c/(1+c^2)$ 的点，另两个比是 $\varkappa(c)^2$。
5. $r_l(n)\to1$ 当且仅当 $\mathsf s_l(n)\to0$，即态趋近 $\mathfrak L_l$。
6. 影子估计。记 $\mathsf s=\mathsf s_l$，$y_n$ 为从 $m_l(0)$ 出发、按同一条行序列走平面族 $\mathfrak L_l$ 的轨道（$y_{n+1}=\chi(d_l\,y_n)$，$d_l$ 取当拍的值）。则每一拍
   - $\mathsf s'\le(1+\sqrt2)\,\mathsf s$；
   - $\lvert m_l'-\chi(d_l\,m_l)\rvert\le\mathsf s^2$；
   - 合起来，$\lvert m_l(n)-y_n\rvert\le\dfrac{(3+2\sqrt2)^n-2^n}{1+2\sqrt2}\,\mathsf s_l(0)^2$。

证明。第 1 条是 J.5 的原话。第 2 条：闭包里两个模为零时，由第二个恒等式相减得 $\lambda_{l'}=\lambda_{l''}$，由第三个得 $r_l=1$；恰有一个模 $m_l$ 为零时，$Q_l=2\mu_{l'}\mu_{l''}/(1+\lvert\mu\rvert^2)>0$，另两个模仍为正。$\mathfrak L_l$ 上 $\lambda_0=\lambda_l$、$\lambda_{l'}=\lambda_{l''}$，$y=2(\lambda_0-\lambda_{l'})$、$2\lambda_0+2\lambda_{l'}=1$，所以 $r_{l'}=(1-y)/(1+y)$。第 3 条：$\mu_{l'}=\mu_{l''}=0$ 时 $Q_{l'}=Q_{l''}=0$，$Q_l=\chi(\mu_l)$，$\mu_l=d_ly$。第 4 条：$y=1$ 给 $\lambda_0=\lambda_l=\tfrac12$；第 $l$ 行在这一列的矩阵在向量 $0$ 与向量 $l$ 上取同一个本征值，这两个向量张成的平面由第 $l$ 行顶点标架的两个向量张成（「根标架旁的同步」第 3 条的证明），所以 $\mathsf f_l$ 是那个平面上的投影的一半；代入 $F_b$，$\chi(c)=2c/(1+c^2)$，$\varkappa\bigl(2c/(1+c^2)\bigr)=\varkappa(c)^2$。第 5 条由第三个恒等式与 $1\le1+\sum_km_k\le4$。第 6 条：$\mathsf s'=2(1+\mu_l)(\mu_{l'}+\mu_{l''})/(1+\lvert\mu\rvert^2)\le2\max_{x\ge0}\tfrac{1+x}{1+x^2}\,\mathsf s=(1+\sqrt2)\,\mathsf s$，最大值在 $x=\sqrt2-1$ 处；

$$
m_l'-\chi(\mu_l)=\frac{2\mu_{l'}\mu_{l''}}{1+\lvert\mu\rvert^2}-\frac{2\mu_l\,(\mu_{l'}^2+\mu_{l''}^2)}{(1+\lvert\mu\rvert^2)(1+\mu_l^2)},
$$

两项都不为负，前者不超过 $\tfrac12\mathsf s^2$，后者不超过 $\mathsf s^2$（$2x/(1+x^2)\le1$），所以差的绝对值不超过 $\mathsf s^2$。$\chi$ 在 $[0,1]$ 上是 $2$-李普希茨的，$d_l\le1$，所以误差 $e_n=\lvert m_l(n)-y_n\rvert$ 满足 $e_{n+1}\le2e_n+(3+2\sqrt2)^n\mathsf s_l(0)^2$，$e_0=0$，求和即得。

**读法（解释，不是定理）。** 由第 6 条，一次深到 $\mathsf s_l\approx\varepsilon$ 的贴近，此后约 $\ln(1/\varepsilon)/\ln(3+2\sqrt2)$ 拍里模 $m_l$ 跟着平面族走：不当拍的行把 $y$ 换成 $\chi(cy)$，$c\le\tfrac12$ 时 $\chi(cy)<y$，态沿 $\mathfrak L_l$ 滑向平谱；随后某一行 $b$ 连续当拍，又把态带到 $\mathsf f_b$ 旁。标号与列始终不变。下一节的定理不依赖这幅图像。

**成对的不等式（手工推导）。** 设 $0<c<1$，态在正区里，当拍的行为 $j$。对每个 $l$，

$$
\ln\mathsf p_l'-\ln\mathsf p_l\ \ge\ \mathsf b(l,j)+\ln\frac{1+\mu_l}{1+\mu_l^2}-\bigl(\mu_{l'}^2+\mu_{l''}^2\bigr),\qquad \mathsf b(l,j)=\ln2c\ \ (j=l),\qquad \mathsf b(l,j)=\ln2\sqrt c\ \ (j\ne l).
$$

第二项不为负；三个 $\mathsf b(l,j)$ 之和是 $3\Lambda$。证明：$x,y,z\ge0$ 时 $(x+zy)(y+zx)=xy(1+z^2)+z(x^2+y^2)\ge xy(1+z)^2$（「根标架的横向」的证明里用过），取 $x=\mu_{l'}$、$y=\mu_{l''}$、$z=\mu_l$，得 $\mathsf p_l'\ge2\sqrt{d_{l'}d_{l''}}\,\mathsf p_l(1+\mu_l)/(1+\lvert\mu\rvert^2)$，$2\sqrt{d_{l'}d_{l''}}$ 在 $j=l$ 时是 $2c$，否则是 $2\sqrt c$；再用 $\ln(1+\lvert\mu\rvert^2)\le\ln(1+\mu_l^2)+\mu_{l'}^2+\mu_{l''}^2$。$\mu_l\le1$ 给出第二项不为负。

## 分界到 $\tfrac12$：无穷多次回到平谱旁

**结论（手工推导）。** 初态在根标架上对角、在正区里。

1. 设 $2^{-3/2}\le c\le1$。对每一条门序列，$\lvert\zeta(n)\rvert\ge\tfrac1{36}$ 对无穷多个 $n$ 成立。
2. 设 $2^{-3/2}\le c\le\tfrac12$。几乎必然：对每个 $l$，$\limsup_nr_l(n)=1$；$\liminf_n\lvert\zeta(n)\rvert=0$，即本征值无穷多次任意接近平谱；$\Omega$ 含某个 $(\mathsf f_a,a)$，对每个行的序列 $w$ 含 $(F_w\mathsf f_a,w_k)$，并含平谱。
3. 设 $2^{-3/2}<c<\tfrac12$。几乎必然 $\Omega$ 含 $(\mathsf f_1,1)$、$(\mathsf f_2,2)$、$(\mathsf f_3,3)$ 与平谱。
4. 对照：设 $\tfrac12<c<1$。对每一条门序列、每个 $\rho>r_*$，从某一拍起 $\max_lr_l\le\rho$，并且 $\min_lm_l\ge c^2(1-\rho)^2/32$。所以 $\Omega$ 离三足与平谱都有正的距离；在这一侧，贴近对每一条门序列都不发生，在 $2^{-3/2}\le c\le\tfrac12$ 一侧几乎必然发生，$\tfrac12$ 是锐利的分界。

$c=\tfrac12$ 时第 2 条仍是定理，但这件事发生得极稀，数值上看不见：那里 $g'(1)=1$，同一行连续当拍时 $1-r_a$ 只按拍数的 $-\tfrac12$ 次幂衰减，$y\mapsto\chi(y/2)$ 也只按 $-\tfrac12$ 次幂趋于零；要贴近到 $\varepsilon$，同一行要连续当拍约 $\varepsilon^{-2}$ 拍，这样一段的概率约为 $2^{-\varepsilon^{-2}}$（这是解释；数值见最后的数值一节）。

证明。第 1 条：设从某拍 $n_0$ 起一直 $\lvert m\rvert<\tfrac1{36}$，则 $\mu_{\max}<\tfrac1{36}$。由结论 6 的不等式、$\Lambda\ge0$、$x\le1$ 时 $\ln(1+x)\ge\tfrac12x$ 与 $3\ln(1+\lvert\mu\rvert^2)\le9\mu_{\max}^2$，$\mathsf S=\sum_l\ln m_l$ 每拍至少增加 $f(\mu_{\max})$，$f(x)=\tfrac12x-9x^2$。所以 $\mathsf S$ 从 $n_0$ 起不减；又 $m_k\le1$，$\ln m_l\ge\mathsf S\ge\mathsf S(n_0)$，$\mu_{\max}\ge c\,e^{\mathsf S(n_0)}$。$f$ 是凹函数，在 $[c\,e^{\mathsf S(n_0)},\tfrac1{36}]$ 上的最小值在端点取到，为正（$f(\tfrac1{36})=\tfrac1{144}$）。于是 $\mathsf S\to+\infty$，与 $\mathsf S\le0$ 矛盾。这就是结论 6 证明里的论证，只把“不趋于零”写成了显式的界。

第 2 条，分三步。(i) 一致的吸引。记 $a$ 为使 $r_a$ 最大的行，$\mathsf q=\max(r_b,r_{\bar b})/r_a\le1$（$r_a=0$ 时三个比都是零，记 $\mathsf q=0$）。第 $a$ 行当拍时，由 $r$ 坐标里 $F_a$ 的式子，$\sqrt{r_b'}\le2\max(r_b,r_{\bar b})/N$，$\sqrt{r_a'}=\bigl((1-c)+(1+c)r_a\bigr)/N$，所以 $\sqrt{\mathsf q'}\le\mathsf q\,\mathsf w(r_a)$，$\mathsf w(r)=2r/\bigl((1-c)+(1+c)r\bigr)\le1$；于是 $a$ 一直是比最大的行，$\mathsf q'\le\mathsf q^2$。一拍之后的 $\mathsf q$ 等于一，要求 $\mathsf q=1$、$r_a=1$ 且 $r_b=r_{\bar b}$，即三个比都是一，那是平谱。所以在 $\{\lvert m\rvert\ge\tfrac1{36}\}$ 与正区的闭包之交这个紧集上（对每个可取的 $a$），一拍之后的 $\mathsf q$ 有小于一的上界 $\bar{\mathsf q}$，$L$ 拍之后 $\mathsf q\le\bar{\mathsf q}^{\,2^{L-1}}$；又 $r_a\ge g^L(0)$，而 $c\le\tfrac12$ 时 $g(r)>r$ 在 $[0,1)$ 上成立（「根标架旁的同步」第 1 条），$g^L(0)\uparrow1$。所以 $F_a^L\to\mathsf f_a$ 在这个集合上一致成立。(ii) 零一律。由第 1 条，$\lvert m(n)\rvert\ge\tfrac1{36}$ 无穷多次；在这样的每一拍，给定此前的历史，接下来 $L$ 拍都是那一拍的 $a$ 的条件概率不小于 $\tfrac14\cdot2^{1-L}\ge4^{-L}$。由莱维零一律（文献结果，未在本书形式化；R. Durrett，*Probability: Theory and Examples*，第 5 版（2019），[10.1017/9781108591034](https://doi.org/10.1017/9781108591034)，鞅一章里的莱维零一律：滤子递增时，极限 $\sigma$ 代数里的事件的条件概率几乎必然收敛到它的示性函数。这里的滤子是行的历史，事件“第 $m$ 拍之后某个这样的拍接着 $L$ 拍的 $a$”由整条行序列决定，每一拍给定历史时它的条件概率不小于 $4^{-L}$，所以示性函数几乎必然为一），这对每个 $L$ 几乎必然无穷多次发生；$a$ 只有三个值，取一个对无穷多个 $L$ 出现的 $a$，由 (i) 得 $(\mathsf f_a,a)\in\Omega$。$\limsup r_l=1$ 同理：$r_l'=g(r_l)$ 与另两个比无关，连续 $L$ 拍当拍 $l$ 给出 $r_l\ge g^L(0)$，这样的段对每个 $l$、每个 $L$ 几乎必然无穷多次出现。(iii) 向前不变。J.5 结论 4 第 3 条 (a) 的论证只用到状态空间是紧的度量空间、$F_{a'}$ 连续与转移概率不小于 $\tfrac14$，在正区的闭包与三行的乘积上原样成立：几乎必然 $(x,a)\in\Omega$ 推出 $(F_{a'}x,a')\in\Omega$。于是 $(F_w\mathsf f_a,w_k)\in\Omega$。取 $b\ne a$，$F_b^k\mathsf f_a$ 在 $\mathfrak L_a$ 上，$y$ 从 $1$ 出发按 $y\mapsto\chi(cy)$ 走；$c\le\tfrac12$ 时 $\chi(cy)\le2cy\le y$，等号只在 $y=0$，所以 $y\to0$。$\Omega$ 是闭集，平谱在其中，$\liminf\lvert\zeta\rvert=0$。

第 3 条。由下一节第 1 条，$\sup_n\mathbb E\,\mathsf V(X_n)<\infty$，所以由马尔可夫不等式 $\Pr\bigl(\mathsf V(X_n)\le\mathsf u\bigr)\ge1-C/\mathsf u$；由反向的法图引理（文献结果，未在本书形式化；同一教材讲积分性质的一节里的法图引理，用于补集的示性函数：$\Pr(\limsup_nE_n)\ge\limsup_n\Pr(E_n)$，对任何事件列成立，没有别的前提），$\{\mathsf V\le\mathsf u\}$ 被无穷多次访问的概率不小于 $1-C/\mathsf u$；对 $\mathsf u$ 取并，几乎必然有某个 $\mathsf u$ 使轨道无穷多次落在 $\{\mathsf V\le\mathsf u\}$ 里，它是正区里的紧集（下一节）。$r$ 坐标里 $F_l$ 在 $\mathsf f_l$ 处的雅可比矩阵的本征值是 $g'(1)=2c$ 与两个 $0$（另两个比的像是它们的二次式），$c<\tfrac12$ 时 $\mathsf f_l$ 吸引一个邻域，在其上 $F_l^L\to\mathsf f_l$ 一致。在正区里 $F_l^L(x)\to\mathsf f_l$ 逐点成立：$r_l\to1$，所以 $\mathsf s_l\to0$，而 $m_l'\ge2m_l/(1+m_l^2+c^2\mathsf s_l^2)$ 使 $m_l\to1$。每一点有限拍内进入吸引邻域，由连续性它的一个邻域也如此，紧集有限覆盖，所以收敛在紧集上一致。再照 J.5 结论 4 第 3 条 (a) 的用法用莱维零一律：对固定的 $\mathsf u$、$L$ 与 $l$，在 $\{\mathsf V\le\mathsf u\}$ 的每一拍，给定此前的历史，接下来 $L$ 拍都是 $l$ 的条件概率不小于 $4^{-L}$，所以 $\{\mathsf V\le\mathsf u\}$ 被无穷多次访问时，“访问之后接着 $L$ 拍都是 $l$”也几乎必然无穷多次发生；对可数个 $\mathsf u$（取整数）与 $L$ 取交，由一致收敛，对每个 $l$ 得 $(\mathsf f_l,l)\in\Omega$。

第 4 条：由「根标架旁的同步」第 2 条 (a)，从某拍起 $\max_lr_l\le\rho$，于是由第一节的恒等式 $\mathsf s_l\ge\tfrac12(1-\rho)$，至多一个模小于 $\tfrac14(1-\rho)$。再走一拍，$1+\lvert\mu\rvert^2\le4$，$m_l'\ge\tfrac12(\mu_l+\mu_{l'}\mu_{l''})$：$m_l\ge\tfrac14(1-\rho)$ 时它不小于 $\tfrac18c(1-\rho)$，否则另两个模都不小于 $\tfrac14(1-\rho)$，它不小于 $\tfrac1{32}c^2(1-\rho)^2$，后者较小。

## 平稳概率与尾

**设定。** $X_n=(m(n),a_n)$ 是正区与三行的乘积上的马尔可夫链，$a_n$ 是第 $n$ 拍当拍的行。给定 $l$ 与上一拍的行 $p$，下一拍的行 $j$ 与 $l$ 相同的概率是 $\tfrac12$（$p=l$）或 $\tfrac14$（$p\ne l$）。记 $\alpha=(2c)^{-\theta}$，$\beta_\theta=(2\sqrt c)^{-\theta}$，

$$
\mathsf M_\theta=\begin{pmatrix}\tfrac12\alpha&\tfrac12\beta_\theta\\ \tfrac14\alpha&\tfrac34\beta_\theta\end{pmatrix},
$$

行与列按“这一行是不是 $l$”排（先“是”后“否”），$\mathsf R(\theta)$ 是它的谱半径，$(\mathsf h_=,\mathsf h_{\ne})$ 是正的佩龙向量。$\det(\mathsf M_\theta-I)=\tfrac14\alpha\beta_\theta-\tfrac12\alpha-\tfrac34\beta_\theta+1$。$\mathsf R(0)=1$，$\mathsf R'(0)=-\Lambda$（链的平稳分布下 $\mathsf b$ 的均值是 $\Lambda$）。设 $2^{-3/2}<c<1$：记 $\theta_*$ 为使 $\mathsf R(\theta)=1$ 的最小正数，即上面的行列式的最小正根；$c\ge\tfrac12$ 时 $\alpha\le1$、$\beta_\theta<1$，$\mathsf R<1$ 对一切 $\theta>0$ 成立，记 $\theta_*=\infty$。所以 $(0,\theta_*)$ 上 $\mathsf R<1$。记 $\theta^+=\ln2/\ln\frac1{2c}$（$c<\tfrac12$）。取 $\theta\in(0,\theta_*)$，令

$$
\mathsf V(m,p)=\sum_l\mathsf h_{[p=l]}\,\mathsf p_l^{-\theta},
$$

$\mathsf h_{[p=l]}$ 在 $p=l$ 时是 $\mathsf h_=$，否则是 $\mathsf h_{\ne}$。

**平稳概率与尾（手工推导）。** 设 $2^{-3/2}<c<1$，$\theta\in(0,\theta_*)$（$c\ge\tfrac12$ 时 $\theta>0$ 任取）。

1. 漂移。有 $\mathsf a<1$ 与 $\mathsf B<\infty$，使 $\mathbb E\bigl[\mathsf V(X_{n+1})\mid X_n\bigr]\le\mathsf a\,\mathsf V(X_n)+\mathsf B$。对每个 $\mathsf u$，$\{\mathsf V\le\mathsf u\}$ 是正区与三行的乘积里的紧集。
2. 存在。链至少有一个平稳概率 $\pi$。
3. 尾的上界。每个平稳概率都满足 $\int\mathsf V\,d\pi\le\mathsf B/(1-\mathsf a)$，所以对每个 $l$ 与 $\varepsilon>0$，
   $$
   \pi\{1-r_l<\varepsilon\}\le\mathsf C_\theta\,\varepsilon^\theta,\qquad \pi\{\lvert\zeta\rvert<\varepsilon\}\le\mathsf C_\theta\,\varepsilon^\theta,\qquad \mathsf C_\theta=\frac{\mathsf B}{(1-\mathsf a)\min(\mathsf h_=,\mathsf h_{\ne})}.
   $$
   对每个初态，$\limsup_n\Pr\{1-r_l(n)<\varepsilon\}$ 与 $\limsup_n\Pr\{\lvert\zeta(n)\rvert<\varepsilon\}$ 也不超过 $\mathsf C_\theta\varepsilon^\theta$，常数与初态无关。$\tfrac12\le c<1$ 时这对一切 $\theta>0$ 成立，尾比任何幂次都轻。
4. 尾的下界。设 $2^{-3/2}<c<\tfrac12$。对每个 $\delta>0$ 有 $\mathsf C'_\delta>0$，使对每个平稳概率 $\pi$、每个初态、每个 $l$ 与 $0<\varepsilon\le1$，$\pi\{1-r_l<\varepsilon\}$ 与 $\liminf_n\Pr\{1-r_l(n)<\varepsilon\}$ 都不小于 $\mathsf C'_\delta\,\varepsilon^{\theta^++\delta}$。
5. 弱同步。设 $2^{-3/2}<c<\tfrac12$。两个初态（各在某个根标架上对角、在正区里，各以最大本征值的向量作标号 $0$）在同一条行序列下，几乎必然 $\liminf_n\lVert r(n)-\tilde r(n)\rVert=0$。

所以 $2^{-3/2}<c<\tfrac12$ 时，平稳的态到三足的距离小于 $\varepsilon$ 的概率夹在 $\varepsilon^{\theta^++\delta}$ 与 $\varepsilon^{\theta}$（$\theta<\theta_*$）的常数倍之间。

证明。第 1 条，漂移。由成对的不等式，$\mathsf p_l'^{-\theta}\le\mathsf p_l^{-\theta}e^{-\theta\mathsf b(l,j)}e^{\theta(m_{l'}^2+m_{l''}^2)}$（$\mu\le m$），$e^{-\theta\mathsf b(l,j)}$ 是 $\alpha$ 或 $\beta_\theta$，按下一拍的行取平均就是 $\mathsf M_\theta$ 作用在佩龙向量上：

$$
\mathbb E\bigl[\mathsf h_{[j=l]}\,\mathsf p_l'^{-\theta}\bigr]\le\mathsf R(\theta)\,e^{\theta(m_{l'}^2+m_{l''}^2)}\,\mathsf h_{[p=l]}\,\mathsf p_l^{-\theta}.
$$

取 $\delta>0$ 使 $\mathsf R(\theta)e^{2\theta\delta^2}<1$，再取 $\delta'\in(0,\delta)$。对 $\mathsf V$ 的第 $l$ 项按三种情形处理。(i) $\max(m_{l'},m_{l''})<\delta$：上式给出压缩因子 $\mathsf R(\theta)e^{2\theta\delta^2}$。(ii) $m_{l'},m_{l''}$ 都不小于 $\delta'$，或较大的不小于 $\delta$、较小的小于 $\delta'$ 而 $m_l\ge\delta'$：由 $1+\lvert\mu\rvert^2\le4$，前者一拍之后两个模都不小于 $\tfrac12c\delta'$，后者一拍之后两个模分别不小于 $\tfrac12c\delta$ 与 $\tfrac12c^2\delta\delta'$，所以 $\mathsf p_l'$ 有只依赖 $c,\delta,\delta'$ 的正下界，这一项的条件期望有界。(iii) 较大的 $m_{l'}\ge\delta$，较小的 $m_{l''}<\delta'$，且 $m_l<\delta'$：这时取 $k=l'$，$\mathsf p_k=\sqrt{m_lm_{l''}}$ 的两个模都小于 $\delta$，第 $k$ 项落在情形 (i)；而 $\mathsf p_l^{-\theta}=(m_l/m_{l'})^{\theta/2}\mathsf p_k^{-\theta}\le(\delta'/\delta)^{\theta/2}\mathsf p_k^{-\theta}$，用上式与 $m_{l'}^2+m_{l''}^2\le2$，第 $l$ 项一拍之后的条件期望不超过 $\mathsf R(\theta)e^{2\theta}\tfrac{\max\mathsf h}{\min\mathsf h}(\delta'/\delta)^{\theta/2}$ 乘以第 $k$ 项。一个 $k$ 至多吸收两项，取 $\delta'$ 足够小，就得 $\mathsf a=\tfrac12\bigl(1+\mathsf R(\theta)e^{2\theta\delta^2}\bigr)$ 与某个 $\mathsf B$。紧：$\mathsf V\le\mathsf u$ 推出 $\mathsf p_l\ge(\min\mathsf h/\mathsf u)^{1/\theta}$，又 $m\le1$，所以每个模不小于 $(\min\mathsf h/\mathsf u)^{2/\theta}$；这是正区里的闭集，有界。

第 2 条：由克雷洛夫—博戈留博夫定理（文献结果，未在本书形式化；S. Meyn 与 R. L. Tweedie，*Markov Chains and Stochastic Stability*，第 2 版（2009），[10.1017/CBO9780511626630](https://doi.org/10.1017/CBO9780511626630)，第 12 章 *Invariance and tightness*：局部紧、可分的度量空间上的弱费勒链，若对某个初分布，前 $n$ 拍分布的平均是胎紧的，则有不变概率）。前提：正区是开集 $\{m>0\}$ 与闭集之交，局部紧、可分；$F_a$ 在其上连续，转移概率只依赖行，所以有费勒性；由第 1 条，$\mathbb E\,\mathsf V(X_n)\le\mathsf a^n\mathsf V(X_0)+\mathsf B/(1-\mathsf a)$ 有界，由马尔可夫不等式与 $\{\mathsf V\le\mathsf u\}$ 紧得胎紧。

第 3 条：对平稳的 $\pi$，$\int\min(\mathsf V,\mathsf u)\,d\pi=\int\mathbb E_x\min\bigl(\mathsf V(X_n),\mathsf u\bigr)\,d\pi\le\int\min\bigl(\mathsf u,\ \mathsf a^n\mathsf V+\mathsf B/(1-\mathsf a)\bigr)\,d\pi$；$\mathsf V$ 在正区上有限，由控制收敛令 $n\to\infty$，再令 $\mathsf u\to\infty$。尾：$1-r_l\ge\mathsf p_l$，$\lvert\zeta\rvert\ge\mathsf p_l$，$\mathsf V\ge\min\mathsf h\cdot\mathsf p_l^{-\theta}$，用马尔可夫不等式；对一般的初态用上面 $\mathbb E\,\mathsf V(X_n)$ 的界。

第 4 条：取 $\delta'>0$ 使 $\ln2/\ln\frac1{2c+\delta'}\le\theta^++\delta$。$g'(1)=2c$，所以有 $r_0<1$ 使 $1-g(r)\le(2c+\delta')(1-r)$ 在 $[r_0,1]$ 上成立。$r_l'=g(r_l)$ 与另两个比无关，从任何态出发，连续 $L$ 拍当拍 $l$ 之后 $1-r_l\le C(2c+\delta')^L$，$C$ 只依赖 $c,\delta'$。平稳概率的行的边缘是行链的平稳分布（均匀），所以最近 $L$ 拍都是 $l$ 的概率是 $\tfrac13\cdot2^{1-L}$；从任何初态出发，行链的分布收敛到均匀分布，这个概率的极限相同。取 $L$ 为使 $C(2c+\delta')^L<\varepsilon$ 的最小整数，$2^{-L}$ 不小于 $\varepsilon^{\ln2/\ln(1/(2c+\delta'))}$ 的常数倍，即得所说的下界。

第 5 条：对两条轨道用 $\mathsf V+\tilde{\mathsf V}$，同一个漂移成立（两者走同一行，期望是线性的），照第 3 条（上一节）的论证，几乎必然有 $\mathsf u$ 使两条轨道同时无穷多次落在 $\{\mathsf V\le\mathsf u\}$ 里；在这样的每一拍，接下来 $L$ 拍都是同一行 $l$ 的条件概率不小于 $4^{-L}$，由上一节第 3 条证明里的一致吸引，两条轨道同时进入 $\mathsf f_l$ 的任给邻域；再照上一节第 3 条证明里的用法用莱维零一律（同时访问的事件上它几乎必然无穷多次发生，对可数个 $\mathsf u$ 与 $L$ 取交）。

## 候选尾指数

**定义。** 设 $2^{-3/2}\le c<\tfrac12$。在 $\mathfrak L_l$ 旁把一拍线性化：记另两行为 $b,\bar b$，$\mathsf x=(m_b,m_{\bar b})$ 是离开足的方向，$y=m_l$。到一阶，

$$
\mathsf x_{n+1}=\mathsf A(y_n,a_{n+1})\,\mathsf x_n,\qquad \mathsf A(y,j)=\frac{2}{1+\mu^2}\begin{pmatrix}d_b&\mu\,d_{\bar b}\\ \mu\,d_b&d_{\bar b}\end{pmatrix},\qquad \mu=d_l\,y,\qquad y_{n+1}=\chi(\mu),
$$

$d$ 取第 $a_{n+1}$ 行当拍时的值。从 $y_0=1$、$\mathsf x_0=(1,1)$ 出发，起始的行取均匀分布，行按链抽取，记 $\lvert\cdot\rvert_1$ 为两个分量之和（就是 $\mathsf s_l$ 的线性化），令

$$
\mathsf P_c(\theta)=\limsup_{n\to\infty}\frac1n\ln\mathbb E\Bigl[\bigl(\lvert\mathsf x_n\rvert_1/\lvert\mathsf x_0\rvert_1\bigr)^{-\theta}\Bigr],\qquad \theta_c=\sup\{\theta\ge0:\ \mathsf P_c(\theta)\le0\}.
$$

称 $\theta_c$ 为候选尾指数。等价地写，记 $\varsigma=\tanh t=(\mathsf x_1-\mathsf x_2)/(\mathsf x_1+\mathsf x_2)$：当拍是第 $l$ 行时，$\ln\lvert\mathsf x\rvert_1$ 增加 $\ln\frac{2c(1+y)}{1+y^2}$，$\varsigma'=\varkappa(y)\varsigma$；当拍是 $b$（$\mathfrak s=1$）或 $\bar b$（$\mathfrak s=-1$）时，它增加 $\ln2\sqrt c+\ln\cosh(t+\mathfrak s\,\operatorname{artanh}\varkappa(c))-\ln\cosh t+\ln\frac{1+cy}{1+c^2y^2}$，$\varsigma'=\varkappa(cy)\tanh(t+\mathfrak s\,\operatorname{artanh}\varkappa(c))$。这与 J.5.6「锐化的横向锥」里 $\varsigma$ 的递推同形，那里的 $y$ 换成这里的 $\mu$。

**夹逼（手工推导）。** $2^{-3/2}<c<\tfrac12$ 时 $\theta_*\le\theta_c\le\theta^+$；上界在 $c=2^{-3/2}$ 时也成立。

证明。下界：线性化的一拍也满足成对的不等式（去掉平方项），即 $\sqrt{\mathsf x_1'\mathsf x_2'}\ge e^{\mathsf b(l,j)}\sqrt{\mathsf x_1\mathsf x_2}$，而 $\lvert\mathsf x\rvert_1\ge2\sqrt{\mathsf x_1\mathsf x_2}$；照漂移的算法，$\mathbb E\bigl[\mathsf h\,(\mathsf x_1\mathsf x_2)_n^{-\theta/2}\bigr]\le\mathsf R(\theta)^n\,\mathsf h\,(\mathsf x_1\mathsf x_2)_0^{-\theta/2}$，所以 $\mathsf P_c(\theta)\le\ln\mathsf R(\theta)\le0$ 对 $\theta\le\theta_*$ 成立。上界：行一直是 $l$ 时 $y\equiv1$，$\mathsf A(1,l)$ 把 $\lvert\mathsf x\rvert_1$ 乘以 $2c$；这条路径前 $n$ 拍的概率是 $\tfrac13\cdot2^{1-n}$，所以 $\mathsf P_c(\theta)\ge-\ln2+\theta\ln\frac1{2c}$，它在 $\theta>\theta^+$ 时为正。

**读法（解释，不是定理）。** 平稳的态贴近 $\mathfrak L_l$ 到 $\varepsilon$，要线性化的 $\lvert\mathsf x\rvert_1$ 在某段时间里缩小到 $\varepsilon$ 倍；$\mathsf P_c$ 是这种缩小的大偏差速率。成对的不等式只看 $\mathsf x_1\mathsf x_2$，给出 $\theta_*$；只走“一直当拍 $l$”这一条路径，给出 $\theta^+$。

## 数值（`NUM`）

- 候选尾指数。用克隆算法求 $\mathsf P_c$ 的根（$\mathsf P_c$ 的标准误约 $8\times10^{-5}$，根的误差约 $\pm0.005$）：$c=2^{-3/2},\ 0.38,\ 0.42,\ 0.46$ 时是 $1.703,\ 2.305,\ 3.872,\ 8.304$；后三个 $c$ 上 $\theta_*$ 是 $1.016,\ 3.075,\ 8.040$（分界处 $\mathsf R'(0)=0$，下界退化为 $0$），$\theta^+$ 是 $2,\ 2.526,\ 3.976,\ 8.313$。接近根时，倾斜之后的样本多半停在 $y=1$ 旁，即压扁的态旁（$y>0.999$ 的比例在分界处约六成，$c=0.46$ 时约百分之九十九）。平稳尾的局部斜率：$c=2^{-3/2}$ 时 $1.77,\ 1.71,\ 1.65,\ 1.76$（深度 $-\ln(1-\max_lr_l)$ 从 $2$ 到 $10$，每两个自然对数单位一段，$2.5\times10^8$ 个样本），$c=0.38$ 时 $2.36,\ 2.07$（样本少）；$c=2^{-3/2}$ 的斜率与上面的根相符。迭代都在模的对数里做（对数域求和，各项为正，没有相消），双精度，没有区间算术。
- 分界处的平稳性。$c=2^{-3/2}$，一千条链各 $2.5\times10^5$ 拍：八个时间窗里 $-\ln(1-\max_lr_l)$、$-\ln\lvert\zeta\rvert$ 与 $\sum_l\ln m_l$ 的各分位数相同，没有漂移。
- 下极限为零的机制。从 $m=(0.2,0.1,0.15)$ 出发，先走 $L$ 拍同一行 $a$，再走另一行 $b$，记 $\lvert\zeta\rvert$ 的最小值：$c=2^{-3/2}$、$L=10,\ 40,\ 160,\ 400$ 时是 $10^{-0.64},\ 10^{-2.15},\ 10^{-8.2},\ 10^{-20.2}$，约为 $L$ 拍之后的 $\mathsf s_a$ 的三分之一次幂；$L=400$ 时 $c=0.40,\ 0.45,\ 0.50$ 分别只到 $10^{-9.6},\ 10^{-2.6},\ 10^{-0.12}$。随机的行序列下（$50$ 条链各 $10^6$ 拍，去掉前一千拍），$\lvert\zeta\rvert$ 的运行最小值的中位数随时间缓慢下降：$c=2^{-3/2}$ 时从 $10^{-0.83}$（$10^4$ 拍）降到 $10^{-1.33}$（$10^6$ 拍），全体最小 $0.016$；$c=0.40,\ 0.45$ 时 $10^6$ 拍是 $10^{-0.54},\ 10^{-0.17}$；$c=0.49$ 时几乎不动。这与重尾而下极限为零的图像相符，与 J.5「尚未证明的部分」里四十万拍内不低于约 $0.04$ 的观察相容；数值本身不能证明下极限为零。
- 同步。四百条链各 $3\times10^4$ 拍，模的对数坐标里的最大李雅普诺夫指数在 $c=2^{-3/2},\ 0.38,\ 0.42,\ 0.46,\ 0.50,\ 0.501,\ 0.505,\ 0.51$ 是 $-0.286,\ -0.437,\ -0.676,\ -0.930,\ -1.194,\ -1.201,\ -1.229,\ -1.263$，链间标准差约 $0.01$，在 $\tfrac12$ 两侧连续；每个 $c$ 的四百对轨道在 $3\times10^4$ 拍之后逐位重合。
- 不等式的抽查。成对的不等式在二十万个态（含贴近三足、贴近平谱的态）上没有例外；$c=0.4$、$\theta=1$ 时 $\mathsf R(\theta)=0.96079$，在 $\mathsf V>10^2$ 的四十万个态上 $\mathbb E\,\mathsf V'/\mathsf V$ 的最大值就是这个数。

## 尚未证明的部分

- 尾的精确指数。猜想：$2^{-3/2}<c<\tfrac12$ 时 $\pi\{1-r_l<\varepsilon\}=\varepsilon^{\theta_c+o(1)}$。已证的只是夹逼 $\theta_*\le\theta_c\le\theta^+$ 与「平稳概率与尾」第 3、4 条的上下界；$\mathsf P_c$ 定义里的极限是否存在也没有证明。证明大概要一个贴着不变边界的、由马尔可夫链调制的矩阵乘积的尾定理；分界附近还要处理平谱旁的中性。
- 平稳概率是否唯一，以及 $2^{-3/2}\le c<0.51$ 时的同步（已有的是 $2^{-3/2}<c<\tfrac12$ 时的弱同步与上面的数值）。$0.51\le c<0.55$ 时几乎必然的同步与平稳分布的唯一由 J.5.5「保留率低于 0.55 时的根标架」第 3 条给出（计算机辅助的证明），对每一条门序列的同步在那里没有证明；$0.55\le c<1$ 时唯一应当由「根标架旁的同步」第 3 条的同步推出，本页没有写出这一步。
- $c=2^{-3/2}$ 时平稳概率是否存在（还是只有无穷的不变测度）：$\Lambda=0$ 使 $\mathsf R'(0)=0$，平谱旁的漂移是中性的，「平稳概率与尾」第 1 条的方法失效；数值支持存在。
- $c=2^{-3/2}$ 与 $c=\tfrac12$ 时三个压扁的态是否都在 $\Omega$ 里：已证的是某一个与平谱。$c=\tfrac12$ 时 $g'(1)=1$，压扁的态不再吸引一个邻域。
- $\tfrac12<c<0.51$：存在由「平稳概率与尾」第 2 条给出，离三足与平谱有正的距离由「分界到 $\tfrac12$」第 4 条给出；同步与唯一没有证明（$0.51\le c<0.55$ 时见上面第二条）。
