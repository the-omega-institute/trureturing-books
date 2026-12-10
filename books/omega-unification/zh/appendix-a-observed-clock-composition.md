# 由正交路径复合读数标定时间

## 能否从带噪的复合读数标定可加时间？ {#ou-observed-clock-composition-inverse}

`MODEL / ARGUED`。把原始报告和有限时间范围均归一化到 $[0,1]$。未知递增标定 $H$ 满足 $H(0)=0,H(1)=1$，双 Lipschitz 斜率界为 $0<m<1<M$。正交合成的原始报告为
$$
\Phi_H(y,z)=H^{-1}\!\bigl(\min\{H(y)+H(z),1\}\bigr).
$$
时间达到上界时报告饱和。若所有 $(y,z)$ 的原始报告误差至多为 $\epsilon$，则标定的最坏一致误差为 $\Theta(\epsilon)$。

对两个相容标定令 $G=H_2\circ H_1^{-1}$，取 $d=1-3M\epsilon$。在 $H_1$ 的时间坐标中，若 $x+y\le d$，第一个理想报告距离饱和端点至少为 $3\epsilon$，故两个候选均未饱和。将第二标定施于原始报告得到 $|G(x+y)-G(x)-G(y)|\le2M\epsilon$。母页的[有限区间可加稳定性界](appendix-a-two-shape-tangent-clocks.md#ou-clock-free-finite-calibration)给出 $|G(x)-xG(d)/d|\le4M\epsilon$。再由 $G(1)=1$ 与 Lipschitz 上界，把误差延伸到整个区间。下界取 $H_1(y)=y$ 与 $H_2(y)=y+a y(1-y)$。两者的标定差为 $a/4$，而截断与逆函数的 Lipschitz 界使复合报告差至多为 $O(a)$。令 $a$ 为 $\epsilon$ 的小常数倍，两者可给出相同中点报告。

若只读等长两段，得到 $D_2(y)=\Phi_H(y,y)$。再假设 $[H']_\alpha\le\Lambda$，其中 $\Lambda>0$、$0<\alpha\le1$。相容候选在 $2x\le d$ 内满足 $|G(2x)-2G(x)|\le2M\epsilon$。令 $A=G'(0)$，倒推 $k$ 次并用 $G(x)=Ax+O(x^{1+\alpha})$，得到一致误差
$$
|G(x)-Ax|\le C(2^k\epsilon+2^{-k\alpha})\qquad(0\le x\le d).
$$
令 $2^k$ 与 $\epsilon^{-1/(1+\alpha)}$ 同阶，再利用端点归一化，可得最坏误差 $O(\epsilon^{\alpha/(1+\alpha)})$。

为见其锐利，取 $H_2(y)=y+a y\chi(y/\tau)\sin(2\pi\log_2 y)$，在零点连续延拓。光滑截断 $\chi$ 在 $[0,1]$ 为零、在 $[2,\infty)$ 为一，$a$ 取 $\tau^\alpha$ 的小常数倍。扰动导数幅度为 $O(a)$，其 $\alpha$-Hölder 常数为 $O(a\tau^{-\alpha})$，故标定满足先验。当 $y\ge2\tau$ 且未饱和时，倍增不改变正弦因子。其余倍增差至多为 $O(a\tau)$，且 $H_2(1/2)=1/2$ 保证两倍增读数同时饱和。相对于 $H_1(y)=y$，标定差在某个固定点至少为 $ca$。令 $a\tau$ 与 $\epsilon$ 同阶就得到匹配下界。若只保留双 Lipschitz 先验，去掉截断并取固定小幅度，就得到同一个精确倍增报告的两个不同标定。

## 有限次复合读数能达到怎样的精度？ {#ou-observed-clock-finite-query-minimax}

`ARGUED`。允许在任意两个原始输入处查询 $\Phi_H$，总预算为 $T$ 次，每次绝对误差至多为 $\epsilon$。在原双 Lipschitz 先验下，足够小的噪声给出最优最坏一致误差 $\Theta(T^{-1}+\epsilon)$。

取 $2q\le T$ 的最大二幂 $q=2^k$，设 $h=1/q$ 与 $E=\epsilon+h$。预算很小或 $E$ 超过固定阈值时，标定值有界已给出所需量级。在原始坐标 $i/q$ 上取 $q+1$ 个倍增报告。真实倍增映射的 Lipschitz 常数至多为 $2M/m$。对任意目标 $y$，先令 $y'=\min(y,1-AE)$，其中 $A>2+2M/m$ 固定。在网格里选择倍增报告最接近 $y'$ 的点 $J(y)$。精确半时原像 $H^{-1}(H(y')/2)$ 距某个网格点至多 $h$，故所选报告与 $y'$ 至多相差 $\epsilon+(2M/m)h$。其真实倍增报告比饱和点低，因为 $y'$ 留有 $AE$ 余量。将报告换回时间后得到
$$
H(J(y))=\tfrac12 H(y)+O(E).
$$
所有目标都用同一张倍增表，无需继续查询。

设 $c=J(1)$，故 $H(c)=1/2+O(E)$。从原始节点零开始。若一个现有节点 $y$ 的预定时间为 $t$，以 $J(y)$ 和截到单位区间的复合报告 $\widetilde\Phi_H(c,J(y))$ 作为两子节点。它们的预定时间为 $t/2$ 与 $(1+t)/2$，实际时间误差各至多为父节点误差的一半加 $O(E)$。因此第 $k$ 层给出所有 $j/q$ 的原始节点，统一误差 $O(E)$。每个父节点只需查询右子节点，总计 $q-1$ 次，连同倍增表共 $2q$ 次。并入已知端点 $1$，对任意原始输入选最近节点并输出其预定时间。理想原始网格的间距至多 $1/(mq)$，每个构造节点距理想点为 $O(E)$，故得到所称上界。

下界在恒等标定上运行任一确定性策略。标记每次查询的两个原始输入及精确截断输出，再加上两端点，至多 $3T+2$ 个点会被标记。在最长的相邻空隙内给恒等函数加一个帐篷形扰动，空隙之外保持不变。把斜率选在 $[m,M]$ 内，扰动高度仍为 $\Omega(T^{-1})$。原查询的输入与输出都为新标定的不动点，因此整个自适应报告序列仍可相同。上文完整报告中的共同中点构造给出另一项 $\Omega(\epsilon)$，合起来达到所称量级。

## 任意两段读数能把有限查询精度提高到什么程度？ {#ou-observed-clock-finite-smooth-binary}

`ARGUED`。允许查询任意两个原始输入的复合读数，每次误差至多为 $\epsilon$。在同一 $C^{1,\alpha}$ 标定先验下，用 $T$ 次查询估计 $H$ 的最坏均匀误差为 $\Theta(T^{-1-\alpha}+\epsilon)$。估计局部换算速率 $H'$ 的最坏均匀误差为 $\Theta(T^{-\alpha}+\epsilon^{\alpha/(1+\alpha)})$，且速率估计的查询可一次确定。

仍用上文生成二分节点的方法。选二次幂 $q$，令 $2q\le T$，并令 $h=1/q$ 与 $\max(T^{-1},K\epsilon)$ 同阶，其中 $K$ 为足够大的固定常数。先在 $q+1$ 个均匀原始节点上读倍增映射。取最后一个报告值至多为 $1-Bh$ 的节点 $x_*$，其中 $B>1$ 固定。真实倍增映射在饱和点 $a=H^{-1}(1/2)$ 左侧导数有固定正下界，故 $x_*<a$ 且 $a-x_*=O(h)$。小于 $a$ 的相邻观测仍严格递增，因为真实增量至少为 $2mh/M$，而读数误差至多为 $h/K$。用零点的已知读数 $0$，将到 $x_*$ 为止的观测分段线性插值，再沿最后一段外推到报告值 $1$。

在 $[0,a]$ 把这条分段直线与未饱和的倍增映射比较。网格内的误差为 $O(\epsilon+h^{1+\alpha})$。最后一段只外推 $O(h)$，所以两端误差的系数有界，平滑余项仍为 $O(h^{1+\alpha})$。分段直线斜率有正下界，取反函数便得到折半操作 $J$，有
$$
|J(y)-H^{-1}(H(y)/2)|\le C(\epsilon+h^{1+\alpha})\qquad(0\le y\le1).
$$
用 $J$ 和原始参考 $J(1)$ 生成 $q$ 个二分原始节点。每层将父节点的时间误差减半，再加 $O(\epsilon+h^{1+\alpha})$。因此各节点的时间误差仍为这一级别。补上精确端点 $1$，按原始位置排序，在重复位置保留任一对应值。最大间距为 $O(h+\epsilon+h^{1+\alpha})$，对目标时间做分段线性插值即得所述误差界。共用 $q+1$ 次倍增读数和 $q-1$ 次两段复合读数。

直接估计速率时，固定短段 $s$，其量级为 $\max(T^{-1},\epsilon^{1/(1+\alpha)})$，在 $[0,1-As]$ 均匀取 $T$ 个长段 $z$，其中 $A>2M/m$。真实复合输出 $w$ 未饱和，且 $w-z$ 与 $s$ 同阶。由 $H(w)-H(z)=H(s)$，分别在 $z$ 和 $0$ 作一阶展开。以观测 $\widetilde w$ 代替 $w$ 后得到
$$
\frac{H'(z)}{H'(0)}=\frac{s}{\widetilde w-z}+O(s^\alpha+\epsilon/s).
$$
在长段网格间和靠近 $1$ 的末段用 Hölder 界延伸，以估计比值的积分归一化。因为 $\int_0^1 H'=1$，这给出所述 $H'$ 误差界。

预算下界在恒等标定运行的记录中标记每次查询的两个输入和一个输出。连同端点，留下长度至少为 $1/(3T+1)$ 的间隙。在间隙内放置符合先验的光滑凸起，幅度为长度的 $1+\alpha$ 次幂乘以小常数。完整自适应记录保持一致，标定差与速率差分别达到对应预算项。噪声下界用宽度 $\epsilon^{1/(1+\alpha)}$、幅度 $c\epsilon$ 的凸起。若 $\|H-\mathrm{id}\|_\infty\le c\epsilon$，其逆也满足同一界，故截断复合读数与恒等标定至多相差 $3c\epsilon$。小常数 $c$ 允许共同中点记录，同时给出幅度 $\epsilon$ 级的标定差与 $\epsilon^{\alpha/(1+\alpha)}$ 级的速率差。

## 再读取等长三段会怎样？ {#ou-observed-clock-two-three-multiplicity}

`ARGUED`。现在只用 $D_q(y)=H^{-1}(\min\{qH(y),1\})$ 的 $q=2,3$ 两条观测函数，沿用双 Lipschitz 界 $0<m<1<M$。令 $\omega=\log_2 3-1$，$q_j$ 是其连分数收敛分母。精确报告唯一确定标定。对足够小的正噪声，取 $q_j\le\epsilon^{-1/2}<q_{j+1}$，最坏一致误差的量级为
$$
\min\{q_j^{-1},\,\epsilon q_{j+1}\}.
$$

沿用 $G,d$。因 $t\le d$ 保证两个报告都未饱和，$|G(t)-qG(t/q)|\le2M\epsilon$。令 $f(u)=G(d2^{-u})/(d2^{-u})$，在固定的有界 $u$ 区间中，平移 $1$ 或 $\log_2 3$ 使 $f$ 改变量至多为 $O(\epsilon)$。在 $[0,1]$ 减去 $u(f(1)-f(0))$ 后，周期延拓为 Lipschitz 函数 $F$。一次三倍平移与最多两次倍增平移给出 $|F(u+\omega)-F(u)|=O(\epsilon)$。对任一收敛分母 $q_i$，头 $q_i$ 个转点和均匀网格对应，偏移至多为 $1/q_{i+1}$。于是 $F$ 的振幅至多为 $C(q_i\epsilon+q_i^{-1})$。由 $G(1)=1$，$F(0)=1+O(\epsilon)$。用倍增关系向小尺度伸延，几何级数只增加 $O(\epsilon)$。对正噪声，在所夹的两个分母 $q_j,q_{j+1}$ 中取较优界。精确情形让分母趋于无穷，因为 $2$ 与 $3$ 的正整数幂无法相等。

下界取 $H_2(y)=y[1+a\sin(2\pi q_j\log_2 y)]$，其中 $a$ 为上述量级的小常数倍。扰动的导数有界且 $aq_j$ 足够小，所以保持原双 Lipschitz 界。倍增报告与恒等标定完全相同。未饱和的三倍比较中，标定差的缺陷至多为 $C a\|q_j\omega\|_{\mathbb R/\mathbb Z}$。在饱和处用单调性，把可能的差控制在 $y=1/3$ 的同阶缺陷。经逆函数转换，三倍原始报告差至多为 $C a/q_{j+1}$，故可用同一含噪报告。取 $y=2^{-1/(4q_j)}$，标定差仍与 $a$ 同阶。

## 有限次等长两段读数能达到怎样的精度？ {#ou-observed-clock-finite-doubling}

`ARGUED`。只允许在 $T$ 个原始输入处读取倍增映射，误差至多为 $\epsilon$，并沿用 $[H']_\alpha\le\Lambda$ 的先验。足够大的预算和小噪声下，最坏一致误差为 $\Theta(T^{-1-\alpha}+\epsilon^{\alpha/(1+\alpha)})$。上界使用固定网格，下界允许自适应选点。

设 $\tau=\max\{\epsilon^{1/(1+\alpha)},T^{-(1+\alpha)/\alpha}\}$。把原始坐标分成带 $I_j=[2^{-j-1},2^{-j}]$，直到最小已测坐标不超过 $\tau/(2M)$。在第 $j$ 条带内等分为 $n_j=\max\{1,\lfloor cT2^{-\gamma j}\rfloor\}$ 项，其中 $\gamma=\alpha/[2(1+\alpha)]$，$c>0$ 充分小。几何级数与 $O(\log T)$ 个端点保证不超过预算。第 $j$ 条带内的网格间距满足 $h_j\le C T^{-1}2^{-j(1-\gamma)}$。

对两个相容标定取 $G=H_2\circ H_1^{-1}$。未饱和时，$D_H=H^{-1}\circ2H$ 的导数及其 Hölder 常数一致有界。设 $d=1-A(\epsilon+1/T)$，其中 $A$ 为固定大常数。若 $t=2H_1(y)\le d$，$D_1(y)$ 与饱和端点至少相差 $(1-d)/M$。原始坐标的右网格端点只使该报告改变 $O(1/T)$，而两个候选在该端点的报告相差至多 $2\epsilon$。因此两个映射在该小区间均未饱和。对两端报告作线性插值，得到 $|D_1(y)-D_2(y)|\le2\epsilon+C h_j^{1+\alpha}$，从而
$$
|G(t)-2G(t/2)|\le C(\epsilon+h_j^{1+\alpha}).
$$

对 $t\le d$ 连续折半，直到末时刻在 $(\tau/2,\tau]$。每个已用原始坐标 $y_k=H_1^{-1}(t/2^k)$ 都位于已测范围。它所在的带号 $j$ 与 $k-\log_2 t$ 只差有界常数。逐项放大插值误差时，$2^{k-1}h_j^{1+\alpha}$ 至多为 $CT^{-1-\alpha}2^{-j\alpha/2}$，故总和仍是 $O(T^{-1-\alpha})$。噪声项总共为 $O(\epsilon/\tau)$。以 $B=G'(0)$ 作零点泰勒估计，末时刻的余项放大后至多为 $O(\tau^\alpha)$。对 $t\le\tau$ 可直接用同一泰勒估计。这给出 $[0,d]$ 上 $G(t)-Bt$ 的统一误差 $U=O(T^{-1-\alpha}+\epsilon^{\alpha/(1+\alpha)})$。

在饱和端点设 $\ell=1-d$。二阶差分 $G(1)-2G(1-\ell)+G(1-2\ell)$ 至多为 $O(\ell^{1+\alpha})$。内侧两项已经落在上述区间，由 $G(1)=1$ 得 $|1-B|=O(U+\ell^{1+\alpha})$。最后在 $[d,1]$ 插值，延伸同一误差量级。

连续倍增报告的截断扰动给出噪声下界。对半径预算项，在恒等标定上运行任一确定性策略，标记各原始输入和精确倍增输出以及两端点。相邻标记之间有长度至少 $1/(2T+1)$ 的空隙。在其中加入振幅为 $c h^{1+\alpha}$ 的光滑扰动，其中 $h$ 是空隙长度、$c$ 充分小。扰动满足导数先验，固定全部已测输入和输出，所以两个候选可共享完整的自适应记录。

## 小读数更精确时，倍增标定误差怎样改变？ {#ou-observed-clock-scale-dependent-doubling}

`ARGUED`。保持上文 $C^{1,\alpha}$ 标定先验。现在在原始输入 $y$ 处，倍增报告误差至多为 $\epsilon y^b$，其中 $b\ge0$ 固定。最坏一致标定误差的量级为
$$
\begin{cases}
\epsilon^{\alpha/(1+\alpha-b)},&0\le b<1,\\
\epsilon\log(1/\epsilon),&b=1,\\
\epsilon,&b>1.
\end{cases}
$$

仍取 $G=H_2\circ H_1^{-1}$。在 $t\le1-3M\epsilon$ 时，原始输入 $y=H_1^{-1}(t/2)$ 的两个报告均未饱和，且 $y\le t/(2m)$。所以 $|G(t)-2G(t/2)|\le C\epsilon t^b$。令 $B=G'(0)$，连续折半 $k$ 次给出
$$
|G(t)-Bt|
\le C\epsilon t^b\sum_{j=0}^{k-1}2^{j(1-b)}
   +C t^{1+\alpha}2^{-k\alpha}.
$$
若 $b<1$，取 $2^k$ 与 $\epsilon^{-1/(1+\alpha-b)}$ 同阶。若 $b=1$，取 $k$ 与 $\log(1/\epsilon)/\alpha$ 同阶。若 $b>1$，让 $k$ 趋于无穷。由 $G(1)=1$ 和末端小区间的 Lipschitz 界，同一量级扩展到全带。

当 $b<1$，沿用截断正弦扰动，取 $\tau=\epsilon^{1/(1+\alpha-b)}$，振幅 $a$ 为 $\tau^\alpha$ 的小常数倍。倍增缺陷只出现在 $y$ 与 $\tau$ 同阶的区间，至多为 $O(a\tau)$，可使原始报告差小于 $2\epsilon y^b$。固定内点的标定差仍与 $a$ 同阶。

在 $b=1$ 时，设 $\tau=\epsilon^{1/\alpha}$，令光滑函数 $\chi_1$ 在 $s\le0$ 处为零，在 $s\ge1$ 处等于 $s$，一、二阶导数有界。给恒等标定加上
$$
g(y)=c\epsilon y\chi_1(\log_2(y/\tau))\sin(2\pi\log_2 y).
$$
倍增只改变 $\chi_1$ 的参数一个单位，故缺陷为 $O(c\epsilon y)$。在 $y\ge\tau$ 处，$|g'(y)|\le Cc\epsilon(1+\log(y/\tau))$，且 $|g''(y)|$ 再多一个 $1/y$ 因子。比较两点时，若间距不超过较大点的一半，用二阶导数界，否则用一阶导数的幅度界。两种估计都把 $[g']_\alpha$ 界在 $Cc\epsilon\tau^{-\alpha}=Cc$ 内。取小的固定 $c$，保持先验，并在固定内点得到 $\epsilon\log(1/\epsilon)$ 量级的标定差。

当 $b>1$，只在 $(1/4,3/8)$ 内加固定光滑凸起的 $c\epsilon$ 倍。受影响的倍增输入均在 $y\ge1/8$，故原始报告差仍可控制在 $2\epsilon y^b$ 内。三个构造都固定 $1/2$ 和 $1$，从而在同一个输入处开始饱和。各用共同中点报告，得到匹配的最坏下界。

## 有限网格能否保持同一尺度噪声界？ {#ou-observed-clock-finite-scale-dependent-doubling}

`ARGUED`。将上述连续报告限制为 $T$ 次倍增查询。记 $r_b(\epsilon)$ 为上一节的三种噪声量级，取 $r_b(0)=0$。最坏一致误差为 $\Theta(T^{-1-\alpha}+r_b(\epsilon))$，下界允许以历史选择后续输入。

仍用[倍增的分带网格](#ou-observed-clock-finite-doubling)。最小代表时间取 $\tau=\max\{\epsilon^{1/(1+\alpha-b)},T^{-(1+\alpha)/\alpha}\}$（$b<1$），或 $\tau=\max\{\epsilon^{1/\alpha},T^{-(1+\alpha)/\alpha}\}$（$b\ge1$）。同一网格小区间的两端原始坐标与内部点相差至多一个固定倍数，所以内插的噪声项是 $O(\epsilon y^b)$。内插余项仍为 $O(h_j^{1+\alpha})$，且饱和端的安全余量保持有效。

按倍增关系折半，放大后的内插误差仍和为 $O(T^{-1-\alpha})$。噪声项的倍率随折半层数为 $2^{j(1-b)}$。于是在 $b<1$、$b=1$、$b>1$ 时，总噪声分别为 $O(\epsilon\tau^{-(1-b)})$、$O(\epsilon\log(1/\tau))$、$O(\epsilon)$。末时刻的泰勒余项为 $O(\tau^\alpha)$，而饱和端用二阶外推。合并得到所称上界。连续报告的共同中点扰动给出 $r_b(\epsilon)$ 的下界，保持全部已测输入与输出不动的光滑凸起给出 $T^{-1-\alpha}$ 的下界。

## 能从等长复合读数恢复局部时率吗？ {#ou-observed-clock-local-rate}

`ARGUED`。在标定坐标中，$H'(y)$ 是每单位原始读数对应的局部可加时间。归一化只给出 $\int_0^1 H'(y)\,dy=1$，容许各处的换算速率不同。记 $\beta=\alpha/(1+\alpha)$。从倍增映射恢复 $H'$，若每次误差至多为 $\epsilon y^b$，则完整读数的最坏均匀误差在 $b>0$ 时为 $\Theta(\epsilon^\beta)$，在 $b=0$ 时为 $\Theta(\epsilon^\beta\log(1/\epsilon))$。用 $T$ 次查询时，各加 $T^{-\alpha}$。两个结论都允许含两段的任意固定有限段数表。绝对噪声下先给出二次幂段数的显式构造，再处理一般段数。

对两个相容标定设 $G=H_2\circ H_1^{-1}$、$E(t)=G(t)-2G(t/2)$。[分带网格](#ou-observed-clock-finite-scale-dependent-doubling)给出 $\tau\le v\le d$ 上
$$
|E(v)|\le C\bigl(\epsilon v^b+T^{-1-\alpha}v^p\bigr),
\qquad p=1+\alpha/2,
$$
其中 $\tau$ 是前述底部时刻，$d=1-O(\epsilon+T^{-1})$。完整读数时去掉预算项。两函数 $G'$ 与 $E'$ 都有统一的 $\alpha$-Hölder 界。对 $2\tau\le t\le d$，取 $h=(\epsilon t^b+T^{-1-\alpha}t^p)^{1/(1+\alpha)}$。若 $h\le t/2$，在 $[t-h,t]$ 作向后差分和一阶 Taylor 估计。若 $h>t/2$，直接用 $|E'(t)|=|G'(t)-G'(t/2)|\le C t^\alpha$。两者均给出
$$
|E'(t)|\le C\bigl(\epsilon^\beta t^{b\beta}+T^{-\alpha}t^{p\beta}\bigr).
$$
沿折半轨道累加到 $[\tau,2\tau)$，再以 $O(\tau^\alpha)$ 的误差换成 $G'(0)$。网格项作几何求和。$b>0$ 时噪声项也作几何求和，$b=0$ 时有 $O(\log(1/\epsilon))$ 个噪声项。若噪声为零，直接去掉噪声项。完整读数且噪声为零时，由 $E'=0$ 及折半到零可知 $G'\equiv 1$。饱和端外推另耗 $O((1-d)^\alpha)$，与底部误差一样落在所给界内。因 $\int_0^1G'(t)\,dt=1$，可将比较基准从 $G'(0)$ 换成 $1$，再用链式法则得到两标定导数的差。

当 $b>0$，取 $h=\epsilon^{1/(1+\alpha)}$，在恒等标定的 $3/8$ 附近放一个宽度 $2h$、幅度 $c\epsilon$ 的光滑凸起。其导数相差 $\Omega(\epsilon^\beta)$。对于固定有限段数表，任何受影响的输入均离零有固定距离。所有截断后的缺差至多为 $O(c\epsilon)$，故取足够小的固定 $c$ 即可让两标定共享中点读数。

当 $b=0$，对数项来自同一折半轨道累积的导数缺差。仍取 $h=\epsilon^{1/(1+\alpha)}$。取 $t_*=3/4$，并在 $t_j=t_*/2^j$ 周围各放一个宽度 $2h$ 的光滑扰动，直到最后一个中心 $t_J\in[16h,32h)$。具体令
$$
E_0(t)=c\epsilon\sum_{j=0}^{J}\psi((t-t_j)/h),
\qquad
g(t)=\sum_{\ell\ge0}2^\ell E_0(t/2^\ell),
$$
其中 $\psi$ 光滑、支撑在 $(-1,1)$ 且 $\psi'(0)=1$。和式在整个区间上一致有限。各支撑互离，因此 $\|E_0\|_\infty\le Cc\epsilon$、$[E_0']_\alpha\le Cc$，后者可用距离 $h$ 处的一阶、二阶导数估计拼接。链式法则给出 $[g']_\alpha\le Cc\sum_{\ell\ge0}2^{-\ell\alpha}$，而 $\|g'\|_\infty=O(c\epsilon^\beta\log(1/\epsilon))$。小常数 $c$ 使 $H(y)=y+g(y)$ 满足先验。每段支撑与所有 $2^{-\ell}$ 至少相隔 $t_j/3-h$，故 $g$ 固定端点与所有二的负幂。倍增缺差恰为 $E_0$，而 $2^n$ 段的未截断缺差是 $n$ 项加权和，量级仍为 $O_n(c\epsilon)$。两标定的饱和阈值重合。取共同中点读数，仍有 $g'(t_*)=c\epsilon^\beta(J+1)$，因为每次折半都落在一个支撑的中心。

预算下界沿用固定查询输入和输出的间隙构造。宽度为 $h_0\ge1/(2T+1)$ 的间隙内，幅度为小常数乘以 $h_0^{1+\alpha}$ 的光滑凸起保留完整记录，并使导数相差 $\Omega(T^{-\alpha})$。

## 为何固定的复合段数仍保留绝对噪声的时率对数项？ {#ou-observed-clock-absolute-rate-library}

`ARGUED`。对含两段的任意固定整数段数表，绝对读数误差 $\epsilon$ 下恢复 $H'$ 的最坏均匀误差仍为 $\Theta(\epsilon^\beta\log(1/\epsilon))$，有限预算再加 $T^{-\alpha}$。上界和预算下界沿用[局部时率界](#ou-observed-clock-local-rate)。噪声下界需要让不同复合段数的扰动缺差同时很小。

设 $p_1,\ldots,p_d$ 是段数表里出现的奇素数，$\omega_i=\log_2 p_i$。每个 $\log_2 q$ 在模 $1$ 下等于 $u_q\cdot\omega$，其中 $u_q$ 是固定整数向量。取 $t_*=r/2^v\in(1/2,1)$，$r$ 是未出现在表中的奇素数，记 $x_*=\log_2 t_*$。当 $\|n\|_\infty\le N$ 时，圆周上的点 $x_*+n\cdot\omega$ 两两相距至少 $c_0(1+N)^{-D}$，并与 $0$ 及所有 $-\log_2 q$ 保持同阶的最小距离。实际上，取最近的整数校正后，距离乘以 $\log 2$ 就是固定素数对数的整数线性形式，系数大小为 $O(1+N)$。素因子唯一分解保证线性形式非零，与固定点的比较还保留了 $r$ 的非零系数。于是得到上述多项式下界。[对数线性形式下界](https://doi.org/10.1515/crll.1993.442.19)

取 $h=\epsilon^{1/(1+\alpha)}$，以及 $a_j=2^{-j-4}$ 从 $j=0$ 到最后一个 $a_j\ge h^\theta$ 的指标 $J$，其中 $0<\theta<1/(2D+1)$ 固定。令 $N_j=\lceil a_j^{-2}\rceil$、$\rho_j=h/a_j$。在第 $j$ 个尺度，以 $x_*+n\cdot\omega$ 为中心，放置半宽 $\rho_j$ 的周期复制光滑凸起。凸起轮廓 $\psi$ 支撑在 $(-1,1)$，且 $\psi(0)=0$、$\psi'(0)=1$。令第 $n$ 项的幅度为 $(\epsilon/a_j)(1-\|n\|_\infty/N_j)_+$，记和为 $P_j$。因 $h/a_j^{2D+1}=o(1)$，即使将指标盒扩展固定距离，各支撑也互不相交，且避开所有固定点。由此有
$$
\|P_j\|_\infty\le C\epsilon/a_j,\qquad
\|P_j'\|_\infty\le C\epsilon/h,\qquad
\|P_j''\|_\infty\le C\epsilon a_j/h^2.
$$
平移 $\log_2 q$ 只将指标移动 $u_q$。任一位置只落在一个扩展盒内的支撑上，该项权重的变化至多为 $\|u_q\|_\infty/N_j$。所以平移前后的上确界差至多为 $C_q\epsilon a_j$。若段数表无奇素因子，每个尺度只有一个中心，平移差为零。

取在 $s\le1$ 时为零、在 $s\ge2$ 时为一的光滑截断 $\chi$。设 $H(y)=y+c\sum_j g_j(y)$，其中 $g_j(y)=y\chi(y/a_j)P_j(\log_2 y)$ 在 $y>0$，并设 $g_j(0)=0$。所有 $g_j$ 在 $1$ 与 $1/q$ 为零。在 $t_*$ 所有截断都为一，中心凸起对 $g_j'(t_*)$ 的贡献都是 $\epsilon/(h\log 2)$，总速率差因此为 $\Theta(\epsilon^\beta\log(1/\epsilon))$。

写 $B=\epsilon/h=h^\alpha$。微分得到 $\|g_j'\|_\infty\le CB$ 和 $|g_j''(y)|\le CB a_j/(hy)$，其中截断的导数只在 $y$ 与 $a_j$ 同阶时出现。对 $0\le u<v$，只有 $a_j\le v$ 的项会贡献导数差。若 $v-u<v/2$，一阶及二阶导数界给出
$$
|g_j'(v)-g_j'(u)|\le C(a_j/v)^\alpha(v-u)^\alpha .
$$
较远时用 $h\le a_j$ 和 $\|g_j'\|_\infty$ 仍得同一界。系数关于 $j$ 作几何求和，故扰动的导数 Hölder 半范数为 $O(c)$。导数本身的大小至多 $O(cB(J+1))=o(1)$。取小的固定 $c$ 即符合标定先验。

对 $qy\le1$，将 $g_j(qy)-qg_j(y)$ 分为角坐标平移项与截断变化项。平移项至多 $C_q\epsilon a_j$，可直接求和。截断变化只发生在 $y/2<a_j<qy$，对固定 $y$ 只有 $O_q(1)$ 个尺度，每项为 $O_q(\epsilon)$。因此未截断复合缺差为 $O_q(c\epsilon)$。各饱和阈值相同，截断后的原始读数差由逆映射的 Lipschitz 界控制。取小的固定 $c$，所有段数都可在同一对标定之间共享中点读数。

## 选定一个更大的复合段数时，局部时率会更容易恢复吗？ {#ou-observed-clock-single-count-rate}

`ARGUED`。观测只用一个选定的等长段数 $q\ge2$。单次误差至多为 $\epsilon y^b$，并保留同一光滑标定先验。记 $\delta=\epsilon q^{-b}$。用 $T$ 次读数恢复局部速率 $H'$ 的最坏均匀误差为
$$
\Theta\!\left(T^{-\alpha}+R_{q,b}(\epsilon)\right),\qquad
R_{q,b}(\epsilon)=
\begin{cases}
\epsilon^\beta\left(1+\dfrac{\log(1/\epsilon)}{\log q}\right),& b=0,\\[4pt]
\delta^\beta,& b>0 .
\end{cases}
$$
令 $R_{q,b}(0)=0$。完整读数去掉预算项。常数对整数 $q\ge2$ 一致。绝对噪声下，较大的 $q$ 减少沿尺度向零追溯的次数。正指数下，较短的原始输入本身也降低读数误差。

仍令 $G=H_2\circ H_1^{-1}$，并改用 $E_q(t)=G(t)-qG(t/q)$。在 $y=H_1^{-1}(t/q)$，第一标定的饱和余量至少为 $(1-t)/M$，两原始输出至多相差 $C\delta t^b$。所以 $t\le d=1-C\delta$ 时两者都未饱和，并有 $|E_q(t)|\le C\delta t^b$。有限查询改在缩放原始坐标 $x=qy$ 上使用分带网格。其上端取 $\min(2/m,q)$，超出饱和点；未饱和段的导数与导数的 Hölder 界都对 $q$ 一致。网格下探至不大于 $\tau/(2M)$，其中 $\tau=\max(T^{-1},\delta^{1/(1+\alpha)})$，完整读数时去掉 $T^{-1}$。因 $qH_1^{-1}(t/q)$ 与 $t$ 同阶，$\tau\le t\le1-C(\delta+T^{-1})$ 上有
$$
|E_q(t)|\le C\bigl(\delta t^b+T^{-1-\alpha}t^{1+\alpha/2}\bigr).
$$
网格仅用 $O(\log T)$ 个尺度带，与段数 $q$ 无关。

在 $t\ge2\tau$ 的区间内，对 $E_q$ 作向后差分，用[局部时率估计](#ou-observed-clock-local-rate)的一阶余项界，得到 $C(\delta^\beta t^{b\beta}+T^{-\alpha}t^{(1+\alpha/2)\beta})$ 的导数界。再沿 $t,t/q,t/q^2,\ldots$ 追溯到第一个不超过 $2\tau$ 的时刻。最后一步可跨过 $\tau$，因为只需比较该处导数与 $G'(0)$，花费 $O(\tau^\alpha)$。预算项与 $b>0$ 的噪声项均作几何求和。$b=0$ 时有 $O(1+\log(1/\epsilon)/\log q)$ 项。饱和端的延伸误差与底部误差均落在目标量级内。最后用 $\int_0^1G'=1$ 和链式法则得到 $H'$ 的界。

绝对噪声的下界沿用局部时率构造，将中心改为 $t_j=(3/4)q^{-j}$，保留全部 $t_j\ge16h$，其中 $h=\epsilon^{1/(1+\alpha)}$。令 $E_0$ 为这些中心上的宽度 $2h$、幅度 $c\epsilon$ 的光滑扰动之和，中心导数均为 $c\epsilon/h$。定义 $g(t)=\sum_{\ell\ge0}q^\ell E_0(t/q^\ell)$。各支撑互离，且避开所有 $q^{-\ell}$，所以恒等标定与 $y+g(y)$ 的饱和阈值一致。导数的 Hölder 半范数由 $Cc\sum_{\ell\ge0}q^{-\ell\alpha}$ 控制。未截断复合缺差是 $E_0$，故小的固定 $c$ 允许中点读数。$g'(3/4)$ 把每个中心的导数贡献相加，项数与 $1+\log(1/\epsilon)/\log q$ 同阶。

正指数时，在 $(1/4,1/2)$ 内放置幅度 $c\delta$、宽度与 $\delta^{1/(1+\alpha)}$ 同阶的光滑凸起。任何受影响的输入满足 $y\ge1/(4q)$。当 $q\ge8$ 且输入位于凸起支撑内，两标定都已饱和。其余未饱和输入的标定扰动发生在求逆输出时，原始差为 $O(c\delta)$。$q<8$ 的固定倍数也可计入这一界。足够小的 $c$ 使中点读数符合 $\epsilon y^b$ 误差，而导数差为 $\Omega(\delta^\beta)$。预算下界仍用固定恒等记录中所有输入和输出的间隙凸起。

正指数时，若每次可在 $2,\ldots,Q$ 之间自适应选择段数，最优量级仍为 $\Theta(T^{-\alpha}+(\epsilon Q^{-b})^\beta)$。上界取 $q=Q$。下界在同一位置放幅度 $c\epsilon Q^{-b}$ 的凸起。由于 $\epsilon Q^{-b}\le\epsilon q^{-b}$，上述对 $q$ 一致的截断估计让这对标定共享所有段数的中点读数。预算下界也保留自适应选择的段数与原始输入。

若仪器只接收素数段数，在绝对误差下，令目标段数 $Q$ 至少为 $1/\epsilon$ 的某个固定正幂，就能使对数比值有界。由临界线定理 [@thm-ou-ch03-imported-rh] 应用前文的[素数区间估计](#ou-observed-clock-adapted-repeat-counts)，可在 $[Q,Q+C\sqrt Q\log^2 Q]$ 选取素数段数，超出目标的相对量为 $O(Q^{-1/2}\log^2 Q)$。该区间估计用于选素数段数，时率误差界对所有整数段数成立。

## 同一个段数怎样改变总时标定的误差？ {#ou-observed-clock-single-count-calibration}

`ARGUED`。保持单一复合段数 $q$，仍记 $\delta=\epsilon q^{-b}$。对 $H$ 本身的最坏均匀误差为 $\Theta(T^{-1-\alpha}+S)$，其中
$$
S=\sum_{j\ge0}\min\{\delta q^{j(1-b)},q^{-j\alpha}\}.
$$
常数对 $q\ge2$ 一致，完整读数不含预算项。和式比较每个尺度的读数误差与原点处的正则性界。$b>1$ 时 $S$ 与 $\delta$ 同阶。$b=1$ 时 $S$ 与 $\delta(1+\log(1/\delta)/\log q)$ 同阶，零噪声取零。$b<1$ 时 $S$ 与
$$
\inf_{k\ge1}\bigl(\delta q^{(k-1)(1-b)}+q^{-k\alpha}\bigr)
$$
同阶。交界前一列几何增长，交界后另一列几何衰减。任选切分点可用两边的最大项控制整段和式，在实际交界切分即得匹配量级。

上界在缩放原始坐标中沿用单段数的分带估计，底部改取 $\tau=T^{-(1+\alpha)/\alpha}$。由 $E_q(0)=E_q'(0)=0$ 与统一的 Hölder 界，始终有 $|E_q(t)|\le Ct^{1+\alpha}$。将它与网格界合并，在 $\tau\le t\le d=1-C(\delta+T^{-1})$ 得
$$
|E_q(t)|\le C\!\left[\min\{\delta t^b,t^{1+\alpha}\}
                     +T^{-1-\alpha}t^{1+\alpha/2}\right].
$$
令 $B=G'(0)$。把 $G(t)-Bt$ 沿 $t/q^j$ 逐级展开，每级放大 $q^j$。噪声与正则性项相加至多为 $CS$，网格项作几何求和。越过底部后，最后的放大 Taylor 余项至多为 $Ct\tau^\alpha=O(T^{-1-\alpha})$。完整读数可直接追溯到零。用 $1,1-\ell,1-2\ell$ 处的二阶差分控制 $1-B$，其中 $\ell=1-d$，再用插值补上饱和端。额外余项为 $O(\ell^{1+\alpha})$，可计入 $\delta+T^{-1-\alpha}$。预算有界时直接用标定的统一范围。

下界把尺度缺差布置在 $t_j=(3/4)q^{-j}$ 处。取固定 $0<\eta<1/16$ 和支撑在 $(-1,1)$、中心值为一的非负光滑函数 $\psi$。记 $a_j=\min(\delta t_j^b,t_j^{1+\alpha})$。取 $N$ 使 $S$ 的前 $N+1$ 项至少贡献一半，设
$$
E_0(t)=c\sum_{j=0}^N a_j\psi\!\left(\frac{t-t_j}{\eta t_j}\right),
\qquad
g(t)=\sum_{\ell\ge0}q^\ell E_0(t/q^\ell).
$$
各支撑互离且避开所有 $q^{-\ell}$。$E_0$ 在零的邻域为零，故后一和式在整个区间上一致有限。逐支撑微分得 $|E_0'|\le Cct^\alpha$ 和 $|E_0''|\le Cct^{\alpha-1}$。近点对用二阶导数界，远点对用一阶导数界，即得 $[E_0']_\alpha\le Cc$。缩放后导数半范数乘以 $q^{-\ell\alpha}$，故 $y+g(y)$ 满足先验。两个饱和阈值重合，未截断缺差 $E_0(qy)$ 至多为 $Cc\epsilon y^b$，所以小的固定 $c$ 允许中点读数。$g(3/4)$ 等于 $c\sum_{j=0}^N q^j a_j$，达到 $S$ 的量级。有限查询的另一项来自固定所有查询输入和输出的间隙凸起。

## 增加若干复合段数后，怎样估计标定误差？ {#ou-observed-clock-repeat-library}

`ARGUED`。除倍增外，固定观测 $D_{m_i}$，$i=1,\ldots,d$，其中各 $m_i\ge2$。保留归一化和严格的双 Lipschitz 上下界。写 $\omega_i=\log_2 m_i\bmod1$、$\lambda_k=\max_i\|k\omega_i\|_{\mathbb R/\mathbb Z}$。对小的正噪声 $\epsilon$，定义
$$
\Delta(\epsilon)=\sup_{k\ge1}\min\{k^{-1},\epsilon/\lambda_k\},
$$
其中 $\lambda_k=0$ 时第二项为 $+\infty$。标定的最坏一致误差为 $\Theta(\Delta(\epsilon))$。这把误差直接归结到各段数的对数能否同时接近同一个有理分母。

如上比较两个相容标定，得到对数时间上的周期函数 $F$，总 Lipschitz 常数有界，且 $F(0)=1+O(\epsilon)$。第 $i$ 个复合段数给出 $|F(t+\omega_i)-F(t)|\le C\epsilon$。因此任一整数向量 $n$ 所给平移 $n\cdot\omega$ 改变 $F$ 至多 $C\epsilon\|n\|_1$。

令 $\delta=\Delta(\epsilon)$。将格 $\{(n,n\cdot\omega+z):n\in\mathbb Z^d,z\in\mathbb Z\}$ 的头 $d$ 个坐标乘以 $\epsilon/\delta$、末坐标乘以 $1/\delta$。对偶向量为 $((\delta/\epsilon)(p-k\omega),\delta k)$。若 $k\ne0$，由 $\delta$ 的定义，$|\delta k|\ge1$ 与 $(\delta/\epsilon)\lambda_{|k|}\ge1$ 至少有一个成立。若 $k=0$，非零对偶向量的长度至少为 $\delta/\epsilon\ge1$。[欧氏格的覆盖半径转移不等式](https://doi.org/10.1007/BF01445125)遂把缩放后格的覆盖半径界在 $(d+1)/2$ 以内。对任意目标 $t$，把缩放格点与 $(0,t/\delta)$ 比较，得到 $\|n\|_1\le C_d\delta/\epsilon$ 且 $\|n\cdot\omega-t\|_{\mathbb R/\mathbb Z}\le C_d\delta$。平移误差与余下的 Lipschitz 误差都至多为 $O(\delta)$。最后按倍增关系伸到小尺度，并用端点 Lipschitz 界，得到整个时间带的同阶上界。

下界仍取 $H_2(y)=y[1+a\sin(2\pi k\log_2 y)]$、$H_1(y)=y$，其中 $a$ 为 $\min(k^{-1},\epsilon/\lambda_k)$ 的小常数倍。各复合段数的原始报告差至多为 $C_i a\|k\omega_i\|_{\mathbb R/\mathbb Z}$。饱和附近由单调性把差控制在 $1/m_i$ 的同阶缺陷。小常数保证所有报告都能共用中点，而标定差在固定相位处与 $a$ 同阶。对 $k$ 取上确界得到匹配下界。

若至少一个 $\omega_i$ 无理，则 $\Delta(\epsilon)$ 随噪声趋零而趋零，故精确标定唯一。若全有理，则共同分母给出精确对数周期歧义。若已有丢番图下界 $\lambda_k\ge c k^{-1/d}$，优化上式给出 $\epsilon^{d/(d+1)}$。同时丢番图逼近给出匹配的通用下界，因为可取 $k\lesssim\epsilon^{-d/(d+1)}$ 且 $\lambda_k\lesssim\epsilon^{1/(d+1)}$。

## 固定的复合段数能消去相对噪声的对数损失吗？ {#ou-observed-clock-critical-repeat-library}

`ARGUED`。保持 $C^{1,\alpha}$ 标定先验，固定一个含两段在内的有限段数表 $\{q_i\}_{i=1}^d$。每个原始输入 $y$ 的读数误差至多为 $\epsilon y^b$。当 $b=1$ 时，即使能完整读取表内每种复合映射，最坏均匀标定误差仍为 $\Theta(\epsilon\log(1/\epsilon))$。当 $b>1$ 时，误差为 $\Theta(\epsilon)$。若总共只读 $T$ 次，在这两个量级上各加 $T^{-1-\alpha}$。所有常数允许依赖固定段数表。上界直接使用两段的[完整读数](#ou-observed-clock-scale-dependent-doubling)或[分带网格](#ou-observed-clock-finite-scale-dependent-doubling)。

对 $b=1$，每个等长段数在对数坐标中对应一次平移。频率可以随精度改变，使这些平移同时接近整周期。设 $\tau=\epsilon^{1/(2\alpha)}$、$L=\log_2(1/\tau)$、$Q=\lceil L\rceil$。在 $d$ 维单位环面上，用 $Q^d$ 个等边长小盒划分 $Q^d+1$ 个点 $j(\log_2 q_i)_{i=1}^d$，其中 $0\le j\le Q^d$。同盒两点的下标差给出 $1\le k\le Q^d$，且所有 $\|k\log_2 q_i\|_{\mathbb R/\mathbb Z}\le 1/Q$。取上文临界倍增构造中的光滑函数 $\chi_1$，将恒等标定扰动为 $H(y)=y+g(y)$，其中 $g(0)=0$，并在 $y>0$ 时令
$$
g(y)=c\epsilon y\chi_1(\log_2(y/\tau))\sin(2\pi k\log_2 y).
$$
扰动在 $y\le\tau$ 时为零，且 $g(1)=0$。直接微分给出 $|g'|\le Cc\epsilon(1+L)(1+k)$ 及 $|g''|\le Cc\epsilon(1+L)(1+k)^2/\tau$。相距至多 $\tau$ 的两点用二阶导数估计，相距更远的两点用一阶导数估计。因此 $[g']_\alpha\le Cc\epsilon(1+L)(1+k)^2\tau^{-\alpha}=o(1)$，标定满足先验。正弦在 $[1/2,1]$ 内取到 $1$，该处的扰动至少为 $c\epsilon(L-1)/2$。

若 $0<y\le1/q_i$，把 $g(q_i y)-q_i g(y)$ 除以 $c\epsilon q_i y$。其中斜坡因子的变化至多为 $C\log_2 q_i$，正弦因子的变化至多为 $2\pi/Q$，斜坡的大小至多为 $C(1+L)$。因而绝对复合缺差至多为 $C_i c\epsilon y$。由于 $H(q_i y)\le1$，截断 $q_i H(y)$ 只会减小这项缺差。若 $y>1/q_i$，恒等标定的输出已经饱和。由单调性，另一标定在截断前离饱和的正缺口至多为 $y=1/q_i$ 处的缺差。再用 $H^{-1}$ 的 Lipschitz 界并取足够小的固定 $c$，每种段数的两个原始输出都相差至多 $2\epsilon y$。取输出中点，两种标定便有共同的完整读数。

若 $b>1$，改用幅度为 $c\epsilon$、支撑在 $(1/4,3/8)$ 的固定光滑凸起。任何受影响的输入都有 $y\ge1/(4\max_i q_i)$，故足够小的 $c$ 使所有原始读数差至多为 $2\epsilon y^b$，再次得到同读数下界。有限预算时，用恒等标定运行查询过程，把每个输入与输出都作标记。连同两端点，标记之间有长度至少 $1/(2T+1)$ 的间隙。在其内部放置符合先验的光滑凸起，幅度取间隙长度的 $1+\alpha$ 次幂乘以一个足够小的固定常数。该扰动固定每个已查询输入和输出，因而完整保留自适应记录。这给出独立的预算下界。

## 能否按噪声水平选择复合段数？ {#ou-observed-clock-adapted-repeat-counts}

`ARGUED`。保留倍增报告，并读取一个二幂基准段数 $m_0$ 与 $d$ 个额外整数段数 $m_i$。允许段数随误差上界 $\epsilon$ 选择。取段数与 $\epsilon^{-1}$ 同阶，可使最坏标定误差达到 $\Theta(\epsilon^{d/(d+1)})$，且界的常数不随段数增大。若要求额外段数均为素数，将[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)代入 [冻结的切比雪夫误差估计](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)，可知段数与 $\epsilon^{-2}\log^4(1/\epsilon)$ 同阶也达到相同误差。

令 $c_i=m_i/m_0\in(1,2)$。两个相容标定的过渡函数仍记为 $G$。对未到上界的时间 $t\le 1-3M\epsilon$，把两个段数的查询取在同一个原始点 $H_1^{-1}(t/m_i)$，可得
$$
|G(t)-c_iG(t/c_i)|\le2M(1+c_i)\epsilon .
$$
这是因为将 $m_0$ 对应的不等式乘以 $c_i$ 后，两式都含同一个中间项 $m_iG(t/m_i)$。因此可对 $\widetilde\omega_i=\log_2 c_i$ 用上节的格覆盖推导，其误差常数只依赖于比值范围。

取 $\theta=2^{1/(d+1)}$ 与目标移位 $\omega_i=\theta^i-1$。由 Eisenstein 判别法，$\theta$ 的次数为 $d+1$。非零整向量 $p$ 和整数 $r$ 给出的非零线性式 $p\cdot\omega-r$ 若绝对值至多一，其其余 $d$ 个共轭值至多为 $C\|p\|_\infty$。代数范数是非零整数，故该线性式的绝对值至少为 $c\|p\|_\infty^{-d}$。对任一 $k$，把 $k\omega_i$ 舍入为 $a_i$。在边长 $\lceil k^{1/d}\rceil+1$ 的整数盒内按 $p\cdot a\bmod k$ 分组，由两个同类点之差得到非零 $p$，使 $p\cdot a$ 被 $k$ 整除且 $\|p\|_\infty\le\lceil k^{1/d}\rceil$。代入代数范数界，得 $\max_i\|k\omega_i\|_{\mathbb R/\mathbb Z}\ge c' k^{-1/d}$。

令 $m_0$ 是与 $A/\epsilon$ 同阶的二幂，并把 $m_0 2^{\omega_i}$ 舍入到最近整数。取 $A$ 足够大可使 $|\widetilde\omega_i-\omega_i|\le c_0\epsilon$，其中 $c_0$ 为足够小的固定常数。对 $k\le\epsilon^{-d/(d+1)}$，移位误差至多为 $k c_0\epsilon$，原同时逼近下界仍保留一半。更大的 $k$ 已由模度中的 $1/k$ 项控制。下界用同时逼近选择频率 $k$，再用上节的正弦扰动。由于 $m_0$ 为二幂，倍增与基准段数的报告都完全保持。额外段数的扰动界仍为 $C a\|k\widetilde\omega_i\|$，因为未饱和时 $m_i y\le1$，跨饱和的误差由 $y=1/m_i$ 控制。这给出同阶下界，且常数同样独立于段数。

若额外段数取素数，使用经典黎曼猜想所给的 $|\psi(x)-x|=O(\sqrt x\log^2 x)$。不超过 $3x$ 的高次素数幂总权重为 $O(\sqrt x\log^2 x)$，由逐次幂计数得到。因此长度为足够大常数乘 $\sqrt x\log^2 x$ 的区间从 $x$ 向上必遇到素数。对每个 $x=m_0 2^{\omega_i}$ 作这一选择，对数移位为 $O(\log^2m_0/\sqrt{m_0})$。所给的二幂基准尺度使它仍不超过 $c_0\epsilon$，故保持上述误差界。 [条件切比雪夫估计](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-1)

## 有理转向时刻与缺失相位窗

<a id="mirror-arc-three-turn-rational-band-calibration"></a>

**三次直角转向都安排在有理时刻时，哪些偶次谐波能被看见？** `MODEL` 在[克利福德环面的三转向实验](appendix-a-native-transverse-probe-resolution.md#mirror-arc-three-turn-clock-and-phase-sufficiency)中取 $H=T/2$，设第一轴时间集为 $S=[0,a]\cup[a+c,H+c]$，其中 $0<a,c<H$。输入的度规时程为 $d(t)=\epsilon\cos(\omega_k t+\phi)$，$\omega_k=2\pi k/H$，$k$ 为正整数。用同一输入比较三转向与第一轴占 $[0,H]$ 的一次转向实验。分别制备 $\phi=0$ 与 $\phi=\pi/2$，从两个相位差读数取欧氏长度，并除以 $\epsilon s/\sqrt2$，定义响应 $G_k$。实际读数取足够小的已知振幅以便解缠。用两种输入相位，可避免单个实分量恰好为零。

`ARGUED` 一次转向在这些频率上给出零修正。三转向的复积分 $\int_S e^{i\omega_k t}dt=(e^{i\omega_k a}-1)(1-e^{i\omega_k c})/(i\omega_k)$，而两路线相减给出两倍该积分。于是

$$
G_k=\frac{4H}{\pi k}\left|\sin(\pi k a/H)\sin(\pi k c/H)\right| .
$$

无论预先选多少个有理时刻方案，只要方案数有限，取所有分母的一个公倍数为 $k$ 就使这些读数同时为零。若预先指定频带 $1\le k\le K$，则可仅用一套有理时刻给每个频率正的响应下界。令 $\alpha=(\sqrt5-1)/2$ 并取首个 $q\ge4K$ 的斐波那契数，以前一个斐波那契数作 $p$。选择 $a=c=Hp/q$。例如 $K=64$ 时只需在半拍的 $233/377$ 处规定这个时长。

若 $m$ 是最近于 $k\alpha$ 的整数，$\alpha'=(-1-\sqrt5)/2$ 是共轭根，则 $|(k\alpha-m)(k\alpha'-m)|=|m^2+km-k^2|\ge1$ 且 $|k\alpha'-m|\le\sqrt5 k+1/2<3k$，故 $\|k\alpha\|\ge1/(3k)$，这里 $\|\cdot\|$ 表示到最近整数的距离。相邻斐波那契数满足 $|\alpha-p/q|<1/q^2$（令 $q=F_n$，则 $|F_n\alpha-F_{n-1}|=\alpha^n<1/F_n$）。因此对 $k\le K$ 有 $\|kp/q\|\ge1/(3k)-k/q^2>1/(4k)$。代入 $|\sin(\pi x)|\ge2\|x\|$ 得到 $G_k\ge H/(\pi k^3)$。转向时刻均是半拍的有理份额。频带上端的仪表灵敏度仍需与这个下界比较。

<a id="mirror-arc-complement-recovers-missing-phase-bin"></a>

**丢失一条路线的记录，何时还能恢复它的全部终点相位？** `MODEL` [§30.6 的缺弧问题](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md)在[有限格的共端点实验](appendix-a-native-transverse-probe-resolution.md#mirror-arc-finite-grid-three-turn-reconstruction)里有一个可直接检验的版本。把每个允许的第一轴时间集 $S$ 与补集 $S^c=[0,T]\setminus S$ 配成一对。两条路线的转向时刻相同，两轴交换角色，仍各用半拍。记单位圆上的仪表读数为 $z_S=e^{ib}\exp(i\lambda\int_0^T(2\mathbf1_S-1)d(t)\,dt)$，其中每次重复使用同一历史 $d$，$b$ 是共同而未知的相位零点，$\lambda$ 含相位方向约定和速度因子。

`ARGUED` 补集使被积函数逐点反号，故每对路线都满足 $z_Sz_{S^c}=e^{2ib}$。只要有另一对完整记录 $z_P,z_{P^c}$，以及丢失路线的伙伴 $z_{S^c}$，就有

$$
z_S=z_Pz_{P^c}\,\overline{z_{S^c}} .
$$

即使相位绕过完整一周，该式也直接在单位圆上恢复缺项。若各保留记录的圆周角误差均不超过 $\eta$，圆周距离的三角不等式给出恢复相位误差至多 $3\eta$。将有限格设计中的每个设置和补设置都测一遍，只要每对至少保留一个记录、至少一对保留两个，便可恢复所有原设置。64 格设计由 64 个原设置出发，配对后至多 126 个不同设置，因为首、末两个滑动半窗本来已互补。此处的冗余恢复发生在同一历史、相同标定的一组观测中。如果删去一段运动弧改变了实际演化，上述乘积恒等式要对新的演化重新检验。

## 原生门能够实现哪些带符号时钟律？ {#ou-signed-clock-stochastic-order}

`MODEL / ARGUED` 采用两腿恒速带符号旋子准备，正时长 $a,b$、总时长 $S=a+b\le h\le1/32$、内部半径 $d=|a-b|$，初次旋子公平且联合符号在同时翻转下对称。直接律为 $\mu_D=\mathbb E U_S$，折线路为 $\mu_B=\mathbb E[(1-\beta)U_S+\beta U_d]$，其中 $U_r=(\delta_r+\delta_{-r})/2$，$\beta$ 为异号条件概率。原生右卦旋子 $(1+i-j-k)/2$ 实现 $\beta=1$，$(1+i+j+k)/2$ 实现 $\beta=0$。因为右卦旋子 $(1+xi+yj+zk)/2$ 对两个旋子轴 $i,j$ 的运输相关为 $(xy+z)/2$。测量旋子之前选择设定及各腿时长。这是四腿路线的带符号时钟准备。[原生旋子准备与相关式](ch03-s04-s02-four-leg-orthogonal-routes.md)

令 $\eta$ 为 $\mu_D-\mu_B$ 通过绝对值推前到 $[0,h]$ 的带符号测度。以下条件精确刻画该模型允许的全部差异。

$$
\eta([0,h])=0,\qquad
H(r):=\eta((r,h])\ge0\quad(0\le r\le h),\qquad
M:=\eta^+([0,h])\le1.
$$

必要性来自 $\eta=\mathbb E[\beta(\delta_S-\delta_d)]$ 及 $d<S$。每个有向区间贡献非负尾部，差的正部质量至多为 $\mathbb E\beta$。反过来，若 $M>0$，归一化 Jordan 正负部 $\eta^+/M,\eta^-/M$ 为具有随机序关系的概率律。利用分位数耦合得到 $S\ge d$。由于两部互相奇异，取等概率为零，因为对角线上的质量会给出共同子测度。因此几乎处处 $S>d\ge0$。以概率 $M$ 使用该耦合和异号原生门，令两腿时长为 $(S+d)/2,(S-d)/2$。其余质量可取任意总时长不超过 $h$ 的正时长与同号原生门。由此精确实现 $\eta$。当 $M=0$ 时仅需同号门。

允许的异号概率完整范围为

$$
\{\mathbb E\beta\}=
\begin{cases}
\{0\},&\eta=0,\\
[M,1],&\eta\ne0.
\end{cases}
$$

下端点来自正部质量界。对任意 $q\in[M,1]$，将上面耦合中的每个严格区间等分为 $N$ 个正子区间，其中 $NM\ge q$。端点差逐项相消而保持 $\eta$，有向质量从 $M$ 变为 $NM$。对原有向测度及等分后的测度取凸组合，得到总质量恰为 $q$，再以同号准备填充剩余概率 $1-q$。每个子区间上端半径不超过 $h$，两腿时长严格为正。也可先将有向测度除以 $q$ 归一化，再独立于时长以概率 $q,1-q$ 选择异号门与同号门，从而实现常数 $\beta=q$。当 $\eta=0$ 时，由 $\int r\,d\eta=\mathbb E\beta(S-d)$ 及 $S-d$ 严格为正可得 $\beta=0$ 几乎处处。

两个可辨识几何矩为

$$
W_1(\mu_D,\mu_B)=\int_0^h H(r)\,dr=2\mathbb E[\beta\min(a,b)],
\qquad
\int_0^h r^2\,d\eta(r)=\int_0^h2rH(r)\,dr=4\mathbb E[\beta ab].
$$

第一式利用半径律的随机序。其 Wasserstein 距离等于原偶律的距离，因为绝对值映射为一 Lipschitz，半径耦合也可利用一个共同公平符号提升且不增加代价。最后的恒等式由 $S-d=2\min(a,b)$ 和 $S^2-d^2=4ab$ 得到。上述公式精确刻画完整直接律减折线路所固定的两个加权时长统计量，并给出异号概率的可变范围。

每个 $[-h,h]$ 上的偶增量律 $\mu$ 也有固定总时长实现。在每次准备中置 $S=h$，按 $X\sim\mu$ 的 $|X|$ 律采样 $r$。对 $r<h$ 使用时长 $(h+r)/2,(h-r)/2$ 及异号原生门。若 $r=h$，使用任意正时长分配及同号门。所得折线路恰为 $\mu$，直接律始终为 $U_h$。所以在这一随机时长带符号时钟模型中，有限标量素数均值歧义构造可用实际原生右卦旋子实现，两个隐藏准备具有相同恒定总时长。[有限素数均值的歧义与恢复](appendix-a-native-observer-prime-residues.md#native-prime-finite-mean-nullspace)

即使独立于时长均匀采样全部 64 原生门标签，仍有 $\beta=1/2$。固定 $S=h$ 时，对每个在 $|x|=h$ 无原子的偶律均能实现 $(U_h+\mu)/2$。因此有限均值零空间构造中的每对光滑内部律在均匀原生门准备中亦可实现，其读数差及 Wasserstein 或总变差距离恰乘 $1/2$。常数门异号概率 $\beta_0\in(0,1]$ 时相应乘 $\beta_0$。这些结论针对上述正时长连续随机化的带符号旋子准备。

## 实际匹配两段划分的四阶时钟判别尺度 {#ou-induced-matched-split-zero-drift}

`MODEL / ARGUED` 在共享端点、物理长度、复位时钟及端点滚转输运的连续诱导测地线匹配族中，自由优化的两段交叉规律之外仍有一个问题。本节计算实际几何匹配划分的首个漂移。令 $a=7/25$ 为固定几何形状参数，三段的外侧及中间法向角依次为 $\epsilon a,\epsilon b(\epsilon),\epsilon$，其中 $b(\epsilon)=O(\epsilon^2)$；匹配两段的第一法向角为 $\epsilon p(\epsilon)$，第二法向角由共同法向乘积确定。沿用端点滚转等价中的腰部首项坐标和常数 $u=\cos\alpha$、$v=\sin\alpha$、$Z=au+v$、$H=u-av$、$c_1=1/(2D)$、$c_2=1/(2r)$，其中 $D=1/\sqrt2$，$r=D-1/2$ 为腰部半径。两段的首项位移为 $U=jJ+kE_2$，其中 $j=a^2/H$、$j^2+k^2=a^2$。取定向 $K\times J=E_2$。

定义
$$
\begin{aligned}
F_1&=c_1a^3u,\\
F_m&=-\frac{a^3u}{2}(2c_2u^2-c_1v^2),\\
F_p&=\frac v2(2c_2v^2-c_1u^2),\\
F_c&=\frac{v-au}{2}(2c_2Z^2-c_1H^2),\\
\Delta&=\frac{-aZF_1+avF_m-uF_p+(aZ+H)F_c}{12}.
\end{aligned}
$$
则实际匹配划分满足
$$
\boxed{\displaystyle p(\epsilon)=a+p_2\epsilon^2+O(\epsilon^3),\qquad p_2=-\frac{2\Delta}{1-a^2}<0.}
$$

为证明该式，使用此前已建立的诱导度量与圆度量之间的首阶面积变分。对首项位移 $d=d_KK+d_h$、纬度中点为 $\lambda_{\rm mid}$ 的路径段，在统一面积定向下，其四阶偏斜向量修正系数为
$$
\frac1{12}\lambda_{\rm mid}(2c_2d_K^2-c_1|d_h|^2)K\times d_h.
$$
在 $b=0$ 的三段首项构形中，两个非零前进位移为 $aV=auK-avJ$ 及 $E_3=vK+uJ$。闭合段位移为 $-ZK-HJ$。三段首项面积的单位轴向为 $E_2$。故三段修正投影之和为 $(-avF_m+uF_p-HF_c)/12$。

两段前进位移为 $U$ 与 $ZK+HJ-U$。其首项面积单位轴向为 $(-kHK+kZJ-jZE_2)/a$。在该轴上的第一前进段修正投影为 $-aZF_1/12$。第二前进段投影为零，因为其角向叉积为 $(H-j)E_2+kJ$，与轴向的内积为 $Z(-jH+j^2+k^2)/a=0$。闭合段修正投影为 $aZF_c/12$。因此，两段与三段的诱导度量相对于圆度量的模长修正之差为 $\epsilon^4\Delta+O(\epsilon^5)$。共同总体定向符号不影响模长修正，两者的首项面积模长均为正的 $a\epsilon^2/2$。

在 $b=0,p=a$ 时，两段与三段的圆度量主旋转角由法向直角三角形公式严格相等。圆度量主旋转模长除以 $\epsilon^2$ 后，在这一正首项系数附近解析。三段模长在 $E_2$ 方向反射下关于 $b$ 为偶函数，两段模长则只取决于其法向腿角，而这些腿角的重叠乘积也关于 $b$ 为偶函数。因此沿 $b=O(\epsilon^2)$ 的薄支，当 $p=a$ 时，圆度量模长差为 $O(\epsilon^2b^2)=O(\epsilon^6)$。在 $b=0$ 时，两段首项面积模长除以 $\epsilon^2$ 为 $p\sqrt{1+a^2-p^2}/2$，其在 $p=a$ 处导数为 $(1-a^2)/2$。将实际主旋转角的严格相等写成上述模长修正方程，这一非零导数首先给出 $p-a=O(\epsilon^2)$，再得到方框中的 $p_2$ 系数。

为确定给定形状的符号，腰部长度根满足 $1/5<v<11/50$。下端点 $v=1/5$ 沿用已有证明。在 $v=11/50$ 处，利用 $u<0.98$、$B_1<1.24$、$A_1>3.33$，其中 $A_1=\sqrt{1+Cu^2}$、$B_1=\sqrt{1+Cv^2}$、$C=5+4\sqrt2$，得到 $u(B_1-a)<0.98(1.24-0.28)<0.22(3.33+1)<v(A_1+1)$，最后一个严格不等式来自 $A_1$ 的下界。由长度根的单调性即得上述区间。特别地，$0.975<u<0.98$、$0.707<c_1<0.71$、$2.414<c_2<2.415$。将这些有理数界代入上式给出
$$
-aZF_1>-0.003,\quad avF_m>-0.004,\quad -uF_p>0.04,\quad (aZ+H)F_c>-0.025,
$$
故 $12\Delta>0.008$。解析系数近似为 $p_2=-0.0044566710$。用原有的诱导测地线 shooting 重放程序计算已求解的第一段参数，在 $\epsilon=0.04,0.02,0.01$ 时分别得到 $(p-a)/\epsilon^2=-0.00445792,-0.00445698,-0.00445657$。

### 实际零点观测下的固定几何划分

将三段对数复位时长记为 $a_c,b_c,d_c$，匹配两段记为 $A_c,B_c$，并令 $S_c=a_c+b_c+d_c=A_c+B_c$。以 $\kappa>0$ 表示时长 $-\kappa\log\cos\theta$ 的标定常数（几何轴 $K$ 仍为向量）。展开式给出
$$
A_c-a_c=\kappa a p_2\epsilon^4+O(\epsilon^5),\qquad b_c\asymp\epsilon^6,
$$
故 $\epsilon$ 足够小时实际匹配两段的第一时长短于三段相应的外侧时长。令 $\beta=-2\kappa a p_2>0$。在独立公平带符号复位制备中，实际两段的内部半径与三段内部参考半径 $t=S_c-2a_c$ 之差为 $\beta\epsilon^4+O(\epsilon^5)$。带符号时钟律恰为高零点交叉结果中的两段及三段律，此处两段半径由几何固定。

若 $T\epsilon^2\to\infty$、$T\epsilon^4\to\tau\in[0,\infty)$，则 $Tb_c\to0$，实际两段半径与内部组的缩放偏移满足 $T(r-t)\to\beta\tau$。相同 sinc 核计算给出固定划分的精确极限
$$
\boxed{\displaystyle\lim\mathcal E_T(\mu_2-\mu_3)=\frac{1-\operatorname{sinc}(\beta\tau)}4.}
$$
若 $T\epsilon^4\to\infty$，实际内部半径与每个三段半径及零的缩放距离均趋于无穷。共同外半径与其余三个三段原子质量组成的残差能量趋于 $1/8$，因为对于任意 $Tb_c$（亦含其发散情形），两个组内差项均相互抵消，而组间项消失。实际两段内部半径的独立自能量为 $1/8$。故固定划分的极限为 $1/4$。因此实际匹配几何划分在四阶尺度 $T\asymp\epsilon^{-4}$ 已能分辨，而自由优化的两段划分能将中段差异维持在小量直至六阶尺度 $T\asymp\epsilon^{-6}$。这些结论适用于给定连续几何等价构造、独立带符号时钟制备和 RH 实际零点输入。

## 一致四阶漂移与任意薄的滚转匹配 {#ou-induced-shape-drift-and-thinner-matches}

`MODEL / ARGUED / CERT` 在整个水平首段腰部支 $0<a<1-1/\sqrt2$ 上，此前匹配划分的四阶漂移系数 $\Delta$ 具有固定的严格正号。该区间内存在两个使轴向偏斜首项系数消失的形状参数。这两个零点允许中间法向弧任意变薄，同时保持弧长为正及与两段路径的精确几何等价。

### 时钟划分漂移的一致符号

沿用此前漂移计算的常数，写 $t=v/u=\tan\alpha$、$q=2c_2/c_1=4+2\sqrt2$。将 $Z=u(a+t)$、$H=u(1-at)$ 和 $u^2=1/(1+t^2)$ 代入 $\Delta$ 的公式得到
$$
\frac{24\Delta}{a c_1u^4}=Q(a,t),
$$
其中
$$
\begin{aligned}
Q(a,t)={}&-(q+t^2+2)a^4-2t(q+t^2+2)a^3\\
&+((q+3)t^2-q+1)a^2+((q-1)t^2-q-3)ta\\
&+(q+2)t^2+1.
\end{aligned}
$$
对每个允许的 $a$，简单长度根满足 $1/5<t<1/2$。事实上该根满足 $B-a=t(A+1)$，其中 $A=\sqrt{1+C/(1+t^2)}$、$B=\sqrt{1+Ct^2/(1+t^2)}$、$C=5+4\sqrt2$。在 $t=1/5$ 处，$B>1.18$ 且 $A<3.36$，由 $a<.3$ 得到 $B-a>.88>.872>t(A+1)$。长度根函数 $u/(A+1)-v/(B-a)$ 关于 $\alpha$ 和 $a$ 均严格递减。由此前轴向偏斜的端点计算，$a=0$ 时其根满足 $v<1/3$，所以所有正 $a$ 均有 $t<1/\sqrt8<1/2$。

当 $6<q<7$ 且 $1/5\le t\le1/2$ 时，$Q$ 中所有 $a$ 的正整数幂系数均为负，故 $Q(a,t)>Q(3/10,t)$。又有
$$
\partial_tQ(3/10,t)=\frac{(4500q-5310)t^2+(10900q+22619)t-1770q-5040}{5000}.
$$
去掉正二次项并利用 $t\ge1/5$ 可得 $\partial_tQ(3/10,t)\ge.082q-.10324>0$。因此
$$
Q(a,t)>Q(3/10,1/5)=\frac{239961-30725q}{250000}>\frac{12443}{125000}.
$$
特别地
$$
\boxed{\displaystyle\Delta>\frac{a c_1u^4}{24}\frac{12443}{125000}>0.}
$$
水平首段匹配支在所给区间内任意固定形状下均具有四阶划分系数 $p_2=-2\Delta/(1-a^2)<0$。上述首项系数结论也适用于趋于该区间任意内点的形状曲线。

### 两个轴向系数零点

令 $D_t=1+t^2$。长度根关系给出形状的显式参数化
$$
a(t)=B-t(1+A),\qquad A=\sqrt{1+C/D_t},\quad B=\sqrt{1+Ct^2/D_t}.
$$
除定向符号以及非零几何因子外，两段带符号轴向偏斜系数的首项等于端点滚转构造中的 $F_1-F_2$。该差具有精确形式
$$
F_1-F_2=\frac{c_1u}{2D_t}W(t),\qquad
W(t)=2a(t)^3D_t-(t-a(t))\bigl[q(a(t)+t)^2-1+2a(t)t+a(t)^2\bigr].
$$
所附 Arb 重放程序以 160 位向外舍入区间运算覆盖 150 个闭区间 $[j/1000,(j+1)/1000]$，$200\le j<350$，验证 $a'(t)<-1.9$ 与 $W''(t)>19$。两端点 $a(1/5)>1-1/\sqrt2$、$a(7/20)<0$ 覆盖了全部允许形状区间。为便于复算，令 $a_1=a'$、$a_2=a''$、$p=t-a$、$M=q(a+t)^2-1+2at+a^2$。重放程序使用如下导数公式
$$
\begin{aligned}
A'&=-Ct/(D_t^2A),& B'&=Ct/(D_t^2B),\\
A''&=-C/(D_t^2A)+4Ct^2/(D_t^3A)+CtA'/(D_t^2A^2),\\
B''&=C/(D_t^2B)-4Ct^2/(D_t^3B)-CtB'/(D_t^2B^2),\\
a_1&=B'-1-A-tA',&a_2&=B''-2A'-tA'',\\
M'&=2q(a+t)(a_1+1)+2a_1t+2a+2aa_1,\\
M''&=2q((a_1+1)^2+(a+t)a_2)+2a_2t+4a_1+2a_1^2+2aa_2,\\
W''&=12aa_1^2D_t+6a^2a_2D_t+24a^2a_1t+4a^3+a_2M-2(1-a_1)M'-pM''.
\end{aligned}
$$
同一重放程序验证下列两个 $t$ 有理数区间的端点异号，第一个由正到负，第二个由负到正
$$
\begin{aligned}
&(0.2441113377985499137548,\ 0.2441113377985499137549),\\
&(0.3109840817851992589415,\ 0.3109840817851992589416).
\end{aligned}
$$
两个区间的形状像均严格位于允许区间内。严格凸性表明整个认证区间至多有两个零点，而两次异号表明恰有两个。每个零点均为单根，因为严格凸函数在两个根之间具有负值，其左根处导数严格为负，右根处导数严格为正。相应的形状参数近似为 $0.2087954914069716286$ 及 $0.0636974422724251969$。由于 $a'(t)$ 与其他几何因子均非零，带符号轴向偏斜的首项系数在每个形状处均具有单根。

### 规定任意薄的正中间腿

关于直角性、主旋转角及物理长度的解析隐函数匹配，在任一上述形状内点附近都可对 $a$ 延拓。两条路径的前进连接在两种度量下均为直角，其带符号轴向偏斜具有端点滚转定理中的形式
$$
\chi_3=\epsilon^2 b\,\mathcal A(\epsilon,b,a),\qquad
\chi_2=\epsilon^4\mathcal B(\epsilon,b,a),
$$
其中 $\mathcal A(0,0,a)=a/(2\sqrt{1+a^2})>0$，而 $\mathcal B(0,0,a)$ 具有刚证明的两个形状单根。在任一零点附近，局部固定一个方位定向。方程
$$
\mathcal B(\epsilon,\epsilon^2s,a)-s\mathcal A(\epsilon,\epsilon^2s,a)=0
$$
在 $(\epsilon,s,a)=(0,0,a_*)$ 处关于形状的导数非零。由解析隐函数定理得到附近形状 $a=a(\epsilon,s)$。对充分小的正 $\epsilon,s$，三段的中间系数严格为 $b=\epsilon^2s>0$，带符号轴向偏斜相等。此前三项精确匹配方程继续成立。因此两段与三段具有相同端点、物理长度、复位时钟及端点滚转后的完整输运。中间法向弧长为 $\epsilon^3s$，物理腰部弧长为 $r\epsilon^3s$。

特别地，对任意整数 $m\ge1$，令 $s=\epsilon^m$，即可得到具有正中间弧且其量级为 $\epsilon^{m+3}$ 的解析形状曲线。两参数构造还允许任意充分小的正选择 $s(\epsilon)\to0$，包括快于 $\epsilon$ 任意幂次衰减的情形。因 $b=o(\epsilon^2)$ 且 $a\to a_*$，四阶时钟漂移继续存在，系数取决于 $a_*$。这给出声明的端点滚转几何下任意薄尺度的精确等价族，以及独立带符号时钟投影的严格非零首项漂移。

### 两段路径的短水平腿位于末端

相同首项腿长的另一种顺序给出额外局部匹配支。将长位移 $ZK+HJ-U$ 置于第一段，将短水平位移 $U=jJ+kE_2$ 置于第二段。两法向圆角仍由共同法向乘积约束，取短角 $\epsilon p$（接近 $\epsilon a$）为自由参数。首项直角方程具有相同横截方位导数，极限迹方程具有相同非零短角导数，交换上述两位移顺序也保留首项物理长度函数。三变量解析隐函数定理因而给出精确物理长度、法向复位及主旋转角匹配，前进连接在两种度量下仍为直角。

四阶实际与圆度量的偏斜模长修正发生变化，因为短水平段的中点纬度现为 $v$，其强迫系数为 $F_l=-c_1a^2v$。两段单位面积轴为先前两段轴的相反方向。长前进段修正投影仍为零，短段及闭合段投影分别为 $-c_1a^3vZ/12$、$-aZF_c/12$。所以
$$
\Delta_l=\frac{-c_1a^3vZ+avF_m-uF_p+(H-aZ)F_c}{12},\qquad
\frac{24\Delta_l}{a c_1u^4}=Q_l(a,t),
$$
其中
$$
\begin{aligned}
Q_l(a,t)={}&(q-t^2)a^4+2t(q-t^2)a^3+((q+1)t^2-q-1)a^2\\
&-t((3q+5)t^2+q+3)a-2qt^4+(q+4)t^2+1.
\end{aligned}
$$
长度根还有较强的界 $t<7/20$。在此端点且 $a=0$ 时，$B<1.48$、$A>3.23$ 给出 $B<t(A+1)$，而增大 $a$ 使根减小。在矩形 $0\le a\le3/10$、$1/5\le t\le7/20$、$6\le q\le7$ 上，$Q_l$ 关于 $a$ 严格递减。导数中可能为正的项 $a(q-t^2)(4a^2+6ta)$ 被 $2a(q+1)(1-t^2)$ 控制，因为 $7(.36+.63)<14(1-.1225)$，且 $Q_l$ 中 $a$ 的一次项系数为负。记 $R(t)=Q_l(3/10,t)$，有 $R'''(t)=-3(16qt+9q/5+777/250)<0$，故 $R'$ 为凹函数。其两个端点值为 $(450q+13657)/25000$ 及 $(277247-31350q)/200000$，均为正。因此 $R$ 递增且
$$
Q_l(a,t)>R(1/5)=\frac{220211-24475q}{250000}>\frac{24443}{125000}.
$$
短法向角尺度依旧具有漂移 $p-a=-2\Delta_l\epsilon^2/(1-a^2)+O(\epsilon^3)$，系数严格为负。四阶带符号时钟漂移与水平首段情形相同。

水平末段支的两段轴向偏斜首项正比于 $F_2-F_l$。在相同参数化中，除正因子 $c_1u/(2D_t)$ 外，其分子为
$$
W_l(t)=2a(t)^2tD_t+(t-a(t))M(t).
$$
使用上述导数公式，
$$
W_l''=4(a_1^2+aa_2)tD_t+8aa_1(1+3t^2)+12a^2t-a_2M+2(1-a_1)M'+(t-a)M''.
$$
同一 Arb 重放程序验证全部 150 个闭区间上 $-113<W_l''<-14$。并分别验证以下两个区间端点由负到正及由正到负的符号
$$
\begin{aligned}
&(0.22161391637928522863645,\ 0.22161391637928522863646),\\
&(0.31279942393580800274649,\ 0.31279942393580800274650).
\end{aligned}
$$
严格凹性及两次符号变化证明恰有两个单根，对应形状参数约为 $0.2624068395819612818574$ 及 $0.0600117312423470709000$。规定 $b=\epsilon^2s$ 的两参数隐函数构造适用于这两个零点。在零点之外，可选择反射方位使轴向系数严格为正，从而得到此前的三次中段构造。因此短水平腿的两种位置顺序都支持形状调整后的任意薄正中间弧精确滚转等价，同时在声明的形状区间内都保留严格定号的四阶时钟漂移。
