# J.5 接上双叶信道的一拍：两叶、二十四个顶点与一个分界 {#sec-klein64-two-sheet-beat}

[§39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) 里，双叶信道与一拍并排放着。[J.3](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) 与 [J.4](appendix-j-s04-klein64-mixed-frames.md#sec-klein64-mixed-frames) 的一拍只用了去相干 $D_\eta$；$\eta>0$ 时，信道单独走，无条件态的纯度趋于 $\tfrac18+\tfrac12(a-\tfrac12)^2$，回路没有闭合。把 $\Theta$ 接在信道的每一步之后，闭合在哪里？

答案要看门标签留不留，可以先分条说出。

- 丢掉标签时，一拍之后的态恰是两叶上的一个 $2\times2$ 态与叶内完全混合的乘积，此后就是 J.3 两个槽的一拍，只多一次换叶，全部轨道可以写出：两叶权重不等时纯度趋于 $\tfrac14$，$\eta>0$ 时权重整个落到较重的一叶并逐拍换叶；两叶等权时，跨叶块的迹不为零且 $\eta<\tfrac12$ 就落到一对带跨叶相干的闭合帧之一，否则回到视界 $I_8/8$。
- 门平均之后叶内没有结构，八个槽的问题只剩两个有效的槽，所以带相干的闭合帧撑到的强度是两个槽的 $\tfrac12$。
- 只留门标签的一半（只知道 $u$，或只知道 $v$）时，对另一半平均一次就抹掉了叶内的结构：归宿与丢掉标签时相同，从第二拍起逐拍相同。
- 保留标签时，六十四个门把二十四胞的二十四个顶点互换，也把九个迹为零、平方为一的实对称矩阵排成的三行三列的方阵行换成行、列换成列；三行对应三个顶点标架，三列对应三个根标架。
- 换到随着门转动的坐标里，一拍只剩一件事：当拍的那一行的三个系数不受去相干，另两行的六个系数乘以 $1-\eta$，再平方、归一；当拍是哪一行，是三行上的一条马尔可夫链。
- 由此，分界 $1-\eta=2^{-3/2}$ 对权重全在一叶的一切态都成立：低于它，几乎必然落到平谱的一叶，与丢掉标签的归宿相同；高于它而 $\eta>0$ 时，不是平谱的态的本征值几乎必然不收敛，除平谱外一拍不在任何态上闭合。
- 从单叶基向量出发的态始终是叶内平谱与一个顶点纯态的混合，只带一个极化参数：在分界处及其上方它几乎必然无穷多次接近一；$\eta\le\eta_c(4)$ 时它最终不低于不施门的四槽闭合帧的极化，$\eta_c(4)<\eta\le1-2^{-3/2}$ 时它又无穷多次接近零。
- 在根标架上对角、最大与最小本征值之和超过中间两个之和的态，在分界处及其上方对每一条门序列都不趋于平谱；在这些态附近，$\eta>0$ 时三行较大的横向乘子的累计之积对每一条门序列趋于零，分界以上按指数衰减，衰减率有一个与门序列无关的正的下界；数值显示根标架吸引、顶点标架排斥。
- 两叶都有权重而没有跨叶相干时，两叶权重之比的对数每拍翻倍，外加一个绝对值不超过 $\ln4$ 的修正，所以领先超过四倍的一叶对每一条门序列都胜出，而且除了至多可数个初始权重之比以外，几乎必然有一叶胜出。
- 带跨叶相干时，较轻一份的权重与较重一份的最大本征值之比小于 $\tfrac1{16}(1-c)(1+7c)$，它就对每一条门序列按几何级数消失，分界以下这样的态几乎必然落到平谱的一叶。
- 两份等权、彼此相差一个负号个数为偶数的带符号置换的态（带跨叶相干时按同样的对称），对每一条门序列都永远分不出胜负。
- 平谱的一叶处线性化的九个李雅普诺夫指数全都恰是 $\ln2+\tfrac23\ln(1-\eta)$，分界由它定出。

两种接法（以及“只留一半标签”一节的第三种）本身是 `MODEL`，本页的结论都是由它们出发的手工推导，其中门平均一步有冻结定理，另用到 J.3 的闭合帧分类与收敛结论，以及四条文献结果（有限马尔可夫链的强大数律、莱维零一律、有界增量的鞅差的强大数律、均值为零的一维随机游动的振荡）；方阵与文献中的 Mermin–Peres 方阵相同，这一指认是文献结果。只有浮点证据（`NUM`）或尚未证明的部分在最后两节列出。

记号沿用 J.3：$c=1-\eta$ 是保留率，$D_\eta$ 把计算基下每个非对角元乘以 $c$，$\Theta(R)=R^2/\operatorname{Tr}R^2$，$T_\eta=\Theta\circ D_\eta$，$\Phi_m$ 与 $\eta_c(m)$ 见 [J.3 临界强度一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)。八个坐标分成两叶，每叶四个四元数坐标 $1,i,j,k$；$8\times8$ 密度矩阵的对角块记为 $A,D$，跨叶块记为 $B$。正文记 $a=\operatorname{Tr}A$、$c=\operatorname{Tr}B$；本页 $c$ 留给 $1-\eta$，跨叶块的迹改记 $g=\operatorname{Tr}B$。两叶上的 $2\times2$ 态 $M=\bigl(\begin{smallmatrix}a&g\\g&1-a\end{smallmatrix}\bigr)$ 是把叶内四个坐标取偏迹得到的态；再记 $s=2a-1$（两叶权重之差）、$x=2g$（跨叶相干），半正定给出 $s^2+x^2\le1$。$X$ 是交换两叶的 $2\times2$ 置换矩阵。

门沿用正文：$S=\{(1\pm i\pm j\pm k)/2\}$，$T_{u,v}(q)=uq\bar v$，$J(q)=\bar q\,i$。带标签 $(u,v)\in S\times S$ 的一步是：两叶同施 $T_{u,v}$，换叶，各叶施 $J$，再施 $D_\eta$。记 $G_{u,v}=J\circ T_{u,v}$（$4\times4$ 正交矩阵），整步的正交部分 $O_{u,v}=X\otimes G_{u,v}$；一步是 $\rho\mapsto D_\eta\bigl(O_{u,v}\rho O_{u,v}^{\!\top}\bigr)$。

**两种接法（`MODEL`）。** 正文的一拍是先去相干、再施 $\Theta$。把去相干换成双叶信道的一整步，有两种读法。

- 丢掉门标签：$\bar{\mathcal T}(\rho)=\Theta\Bigl(\tfrac1{64}\sum_{u,v}D_\eta\bigl(O_{u,v}\rho O_{u,v}^{\!\top}\bigr)\Bigr)$。
- 保留门标签：每拍独立均匀地抽一个门，$\mathcal T_{u,v}(\rho)=\Theta\bigl(D_\eta(O_{u,v}\rho O_{u,v}^{\!\top})\bigr)$。

## 丢掉标签：只剩两个槽

**结论 1（手工推导）。** 对任何 $\rho$，

$$
\bar{\mathcal T}(\rho)=M'\otimes\frac{I_4}{4},\qquad M'=\Theta\bigl(X\,D_\eta(M)\,X\bigr),
$$

右边的 $D_\eta$、$\Theta$ 是两个槽上的。用 $(s,x)$ 写：

$$
(s',x')=\frac{(-2s,\;2cx)}{1+s^2+c^2x^2}.
$$

$M\otimes I_4/4$ 的八维纯度是 $(1+s^2+x^2)/8$。只走信道时是 $(s,x)\mapsto(-s,cx)$，这就是正文的 $\mathcal P_n$；$\Theta$ 多出的是公共因子 $2/(1+s^2+c^2x^2)$。

证明。正文 §39.11.3 的门平均把每个四阶块 $Y$ 换成 $\operatorname{Tr}(Y)I_4/4$，对跨叶块也成立（有理矩阵的情形是冻结定理 [`uniform_gate_twirl`](lean:D5/S3/Quantum/AURICOmega/Klein64TwoSheetPurity.uniform_gate_twirl)）；换叶把 $a$ 与 $1-a$ 对调，$J$ 保持标量块。跨叶块的元都是八维矩阵的非对角元，$D_\eta$ 把它们乘以 $c$；叶内的块已是标量阵，不受 $D_\eta$ 影响。所以平均之后的态是 $\widetilde M\otimes I_4/4$，$\widetilde M=X\,D_\eta(M)\,X$。$(\widetilde M\otimes I_4/4)^2=\widetilde M^2\otimes I_4/16$，归一即得第一式。代入 $M$ 的元：$\widetilde M^2$ 的对角元之差是 $-s$，非对角元是 $cx/2$，迹是 $(1+s^2+c^2x^2)/2$。

**从第二拍起门标签不起作用。** 对 $M\otimes I_4/4$ 这一族，$G\,I_4\,G^{\!\top}=I_4$，所以每一个门单独作用的结果都等于平均：这一族在带标签的一拍下也不变，两种接法在其上相同。

**结论 2（手工推导）：全部轨道。** 前三条设 $0<\eta\le1$。

1. $s_0\ne0$（两叶权重不等）：$\lvert s_n\rvert$ 递增到 $1$（$\lvert s_0\rvert<1$ 时严格递增，$\lvert s_0\rvert=1$ 时已在二周期上），$x_n\to0$，$s_n$ 逐拍变号；$x_0\ne0$、$c>0$ 时 $s_n/x_n=(-1/c)^n\,s_0/x_0$。归宿是二周期：权重整个在一叶、叶内平谱（$E_{11}\otimes I_4/4$ 与 $E_{22}\otimes I_4/4$ 交替），纯度 $\tfrac14$；偶数拍权重在初始较重的一叶。$x_0=0$ 时有封闭式 $\dfrac{1-\lvert s_n\rvert}{1+\lvert s_n\rvert}=\Bigl(\dfrac{1-\lvert s_0\rvert}{1+\lvert s_0\rvert}\Bigr)^{2^n}$。
2. $s_0=0$（两叶等权）：$s_n=0$，$x_{n+1}=2cx_n/(1+c^2x_n^2)$。$\eta<\tfrac12$、$x_0\ne0$ 时 $x_n\to\pm x_*$（符号同 $x_0$），$x_*=\sqrt{2c-1}/c=\sqrt{1-2\eta}/(1-\eta)$，纯度趋于 $\tfrac18+\tfrac{1-2\eta}{8(1-\eta)^2}$；这就是 J.3 两个槽的闭合条件 $c^2x^2=2c-1$。$\eta\ge\tfrac12$ 时 $x_n\to0$，回到视界 $I_8/8$：$\eta>\tfrac12$ 时最终按公比 $2c$ 几何衰减；$\eta=\tfrac12$ 时 $1/x_{n+1}^2=1/x_n^2+\tfrac12+x_n^2/16$，$x_n^2\sim2/n$。
3. 周期轨道只有：视界 $(0,0)$；$\eta<\tfrac12$ 时两个带跨叶相干的闭合帧 $(0,\pm x_*)$；二周期 $(\pm1,0)$。乘子：视界处 $s$ 方向 $-2$、$x$ 方向 $2c$；$(0,\pm x_*)$ 处 $s$ 方向 $-1/c$、$x$ 方向 $(1-c)/c$；二周期处 $x$ 方向每拍乘 $c$，$s$ 方向是二阶的：$1-\lvert s'\rvert=\bigl((1-\lvert s\rvert)^2+c^2x^2\bigr)/(1+s^2+c^2x^2)$。
4. $\eta=0$ 时没有去相干：$r=\sqrt{s^2+x^2}$ 满足 $r'=2r/(1+r^2)$，方向只把 $s$ 变号；纯的 $M$（$r=1$）都在二周期 $(s,x)\leftrightarrow(-s,x)$ 上，$s=0$ 时是不动点。

证明。$\lvert s'\rvert/\lvert s\rvert=2/(1+s^2+c^2x^2)\ge1$，因为 $s^2+c^2x^2\le s^2+x^2\le1$；$c<1$ 时等号只在 $\lvert s\rvert=1$、$x=0$ 取到。$\lvert s_n\rvert$ 单调有界，相邻之比趋于一，所以 $s_n^2+c^2x_n^2\to1$；又 $s_n^2\le1-x_n^2$，得 $(1-c^2)x_n^2\to0$，于是 $x_n\to0$、$\lvert s_n\rvert\to1$。$s'/x'=-(s/x)/c$ 给出比值的式子。$x=0$ 时 $\lvert s'\rvert=2\lvert s\rvert/(1+s^2)$，记 $\lvert s\rvert=\tanh t$，这是 $t\mapsto2t$，而 $(1-\tanh t)/(1+\tanh t)=e^{-2t}$。$s=0$ 时是一维的映射 $x\mapsto2cx/(1+c^2x^2)$，它是奇函数，在 $[0,1]$ 上递增；$2c>1$ 时它在 $(0,x_*)$ 上大于 $x$、在 $(x_*,1]$ 上小于 $x$，$2c\le1$ 时在 $(0,1]$ 上小于 $x$，所以轨道单调地趋于 $x_*$ 或 $0$。$\eta=\tfrac12$ 时 $1/x'=1/x+x/4$，平方即得。周期轨道：$s\ne0$ 时 $\lvert s_n\rvert$ 严格递增，除非已在 $(\pm1,0)$；$s=0$ 时一维映射递增，没有二周期。乘子在各点直接求导；$(0,\pm x_*)$ 处分母是 $2c$。

**读法。** 门平均之后叶内没有结构，八个槽的问题只剩两个有效的槽，也就是两叶；所以带相干的闭合帧撑到的强度是 $\eta_c(2)=\tfrac12$，不是八个槽的 $\eta_c(8)\approx0.602$。两叶之间，较重的一叶必胜，没有门槛；这是 J.3 的“两个槽之间，对角元大的一定赢”。带相干的闭合帧只在两叶等权时存在，对两叶权重的失衡以乘子 $-1/c$ 失稳：闭合仍是靠换叶的对称守住的，与 [J.3 对称保护一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)一致。正文说只走信道时“趋于 $\tfrac18$ 要求 $a=\tfrac12$”；接上 $\Theta$ 之后，$a=\tfrac12$ 正是闭合帧所在的不变线。

**例（有理，可以手验）。** $\eta=\tfrac38$（$c=\tfrac58$）：$x_*=\tfrac45$，闭合帧的纯度是 $\tfrac{41}{200}$。从正文的两叶首坐标等幅同相的纯态出发（$a=g=\tfrac12$，即 $s=0$、$x=1$），$x$ 依次为 $1,\ \tfrac{80}{89},\ \tfrac{8900}{10421},\dots\to\tfrac45$；只走信道时同一个态的纯度是 $(1+c^{2n})/8\to\tfrac18$。失衡的例子：$\eta$ 任意、$x_0=0$、$s_0=\tfrac15$，$\lvert s\rvert$ 依次为 $\tfrac15,\ \tfrac5{13},\ \tfrac{65}{97},\ \tfrac{6305}{6817},\dots$，对应的 $(1-\lvert s\rvert)/(1+\lvert s\rvert)$ 是 $\tfrac23,\ \tfrac49,\ \tfrac{16}{81},\ \tfrac{256}{6561}$。

## 保留标签：二十四个顶点与九个矩阵的方阵 {#保留标签二十四个顶点与本征值的一拍}

**门把二十四胞的顶点互换（手工推导）。** $\pm1,\pm i,\pm j,\pm k,(\pm1\pm i\pm j\pm k)/2$ 这二十四个单位四元数在乘法与共轭下封闭，是二十四胞的顶点；$G_{u,v}$ 把它们映到自身。不计正负号是十二条线：四条轴线（$1,i,j,k$）与八条半整线。$64$ 个 $G_{u,v}$ 两两不同，其中 $32$ 个是带符号的置换矩阵（$u\bar v\in\{\pm1,\pm i,\pm j,\pm k\}$：$u=v$ 的 $8$ 个，加上 $u=\pm iv,\pm jv,\pm kv$ 的各 $8$ 个），其余 $32$ 个的各元都是 $\pm\tfrac12$。从一个轴顶点出发，像是轴顶点的概率是 $\tfrac12$；从一个半整顶点出发，是 $\tfrac14$。所以顶点的类型（轴／半整）自己是一条两个状态的马尔可夫链，平稳分布是 $(\tfrac13,\tfrac23)$。

证明。$T_{u,v}(e_t)=(ue_t\bar u)(u\bar v)$，$ue_t\bar u$ 是带符号的基单位；所以 $u\bar v$ 是基单位时整个门是带符号的置换，否则各元为 $\pm\tfrac12$。$J$ 是带符号的置换，不改变这些，也不改变顶点的类型。对固定的顶点 $h$ 与 $u$，$z=uh$ 是二十四个单位之一；$z\bar v$ 落在轴上当且仅当 $v\in\{\pm e_tz\}$。$z$ 是基单位时这八个元都不在 $S$ 里；$z$ 是半整单位时，$e_tz$ 的实部是 $z$ 的各坐标带符号的 $\pm\tfrac12$，八个元里恰有四个实部为 $+\tfrac12$，落在 $S$ 里。$h$ 是轴顶点时 $uh$ 总是半整的，概率为 $\tfrac48$。$h$ 是半整顶点时，$uh=\pm e_t$ 等价于 $u=\pm e_t\bar h$，八个候选里恰有四个在 $S$ 里，所以八个 $u$ 中恰有四个使 $uh$ 成为基单位，概率为 $\tfrac12\cdot\tfrac48=\tfrac14$。平稳分布由 $\pi=\tfrac12\pi+\tfrac14(1-\pi)$ 解出。

**九个矩阵的方阵（手工推导）。** 把四个坐标 $1,i,j,k$ 记作 $e_1,\dots,e_4$，按 $e_1=e_0\otimes e_0$、$e_2=e_0\otimes e_1$、$e_3=e_1\otimes e_0$、$e_4=e_1\otimes e_1$ 看成两个二维因子的乘积。记 $Z=\operatorname{diag}(1,-1)$，$X$ 同上是交换两个坐标的矩阵，$W=XZ$（实的反对称矩阵）。九个实对称矩阵 $P_{b,k}$ 排成三行三列：

| | 第 1 列 $\{13\mid24\}$ | 第 2 列 $\{12\mid34\}$ | 第 3 列 $\{14\mid23\}$ |
| --- | --- | --- | --- |
| 第 1 行：轴标架 | $I\otimes Z$ | $Z\otimes I$ | $Z\otimes Z$ |
| 第 2 行：偶的半整标架 | $X\otimes I$ | $I\otimes X$ | $X\otimes X$ |
| 第 3 行：奇的半整标架 | $X\otimes Z$ | $Z\otimes X$ | $-W\otimes W$ |

1. 每个 $P_{b,k}$ 平方为 $I$、迹为零；九个两两在迹内积下正交，连同 $I$ 张成全部 $4\times4$ 实对称矩阵（$1+9=10$ 维）。所以叶内的态可以写成 $\tau=\tfrac14\bigl(I+\sum_{b,k}\zeta_{b,k}P_{b,k}\bigr)$，$\zeta_{b,k}=\operatorname{Tr}(\tau P_{b,k})$，纯度是 $(1+\lvert\zeta\rvert^2)/4$，平谱就是 $\zeta=0$。
2. 同一行的三个两两交换，乘积是 $I$，公共本征基正是表头写的那个顶点标架（十二条顶点线组成三个正交标架：轴标架 $\{1,i,j,k\}$，负号个数为偶数的四条半整线，与为奇数的四条；两条半整线正交当且仅当恰有两个符号不同）。同一列的三个两两交换，公共本征基是一个根标架：十二条根线 $(\pm e_a\pm e_b)/\sqrt2$ 即对偶二十四胞的顶点，按把四个坐标分成两对的三种分法组成三个正交标架，列头写的就是那种分法，如第 2 列的 $\{(e_1\pm e_2)/\sqrt2,\ (e_3\pm e_4)/\sqrt2\}$。乘积在前两列是 $I$，在第 3 列是 $-I$。不同行也不同列的两个矩阵反交换。
3. 所以六个标架就是方阵的六条线：一个态在某个标架上对角，当且仅当它的系数只落在那一条线上。每个顶点标架与每个根标架恰好共有一个矩阵，它在根标架的四个向量中的两个上取 $+1$、另两个上取 $-1$。
4. 记 $L_a$、$R_a$ 为四元数 $a$ 的左乘与右乘在坐标 $1,i,j,k$ 下的矩阵（$L_aq=aq$，$R_aq=qa$）。九个矩阵恰是 $\pm L_aR_{a'}$（$a,a'\in\{i,j,k\}$）：第 1 行依次是 $-L_jR_j,\ -L_iR_i,\ -L_kR_k$，第 2 行是 $-L_iR_k,\ -L_kR_j,\ -L_jR_i$，第 3 行是 $L_kR_i,\ L_jR_k,\ -L_iR_j$。把一条线读成“右指标 $a'$ 对应左指标 $a$”，它就是 $\{i,j,k\}$ 的一个置换：三行是三个偶置换（恒等与两个三轮换），三列是三个奇置换（三个对换）。门的两半各管一个指标：$T_{u,v}=L_uR_{\bar v}$ 把 $L_aR_{a'}$ 共轭成 $L_{ua\bar u}R_{va'\bar v}$，$u$ 只转左指标，$v$ 只转右指标；$J$ 把左右对调，$JL_iJ^{\!\top}=-R_i$，$JL_jJ^{\!\top}=R_j$，$JL_kJ^{\!\top}=R_k$，$JR_aJ^{\!\top}=-L_a$。$S$ 的八个元素在 $\{i,j,k\}$ 上是绕四条体对角线的八个三阶转动，带符号地轮换三个指标，所以 $u$、$v$ 不改变置换的奇偶，$J$ 把置换换成它的逆：这就是下面枚举里的“行换成行、列换成列”。

证明。$X^2=Z^2=I$，$W^2=-I$，$XZ=-ZX$；两个张量积交换还是反交换，看两个因子里反交换的有几对（偶数对交换，奇数对反交换），各项逐一核对即得第 2 条的交换关系；乘积如 $(X\otimes Z)(Z\otimes X)(-W\otimes W)=-(XZW)\otimes(ZXW)=-(-I)\otimes I=I$，$(Z\otimes Z)(X\otimes X)(-W\otimes W)=-(ZXW)\otimes(ZXW)=-I$。反交换的两个矩阵乘积的迹为零；同一条线上的两个矩阵的乘积是那条线上的第三个，迹也为零：这就是正交性。交换的三个矩阵各有两个 $+1$、两个 $-1$ 的本征值，乘积为 $\pm I$，公共本征基各向量上的三个本征值由此确定，直接写出即是表头的标架。第 4 条逐项相乘核对；$L$ 与 $R$ 交换，$L_a^2=R_a^2=-I$，$a\ne b$ 时 $L_a$ 与 $L_b$ 反交换、$R_a$ 与 $R_b$ 也反交换，所以 $L_aR_{a'}$ 与 $L_bR_{b'}$ 交换当且仅当两个指标都相同或都不同，两两交换的三元组恰是 $\{i,j,k\}$ 的六个置换，与第 2 条一致。$J=R_iC$（$C$ 是四元数共轭），$CL_xC=R_{\bar x}$，$CR_xC=L_{\bar x}$，所以 $JL_xJ^{\!\top}=R_{\bar i\bar xi}$、$JR_xJ^{\!\top}=L_{\bar x}$，代入 $x=i,j,k$ 即得那几个符号。

这个方阵是文献中的 Mermin–Peres 方阵（文献结果，不在本书形式化）。出处是 N. D. Mermin，*Simple unified form for the major no-hidden-variables theorems*（1990），[10.1103/PhysRevLett.65.3373](https://doi.org/10.1103/PhysRevLett.65.3373)；同一作者的综述 *Hidden variables and the two theorems of John Bell*（1993）第 V 节把两个自旋上的九个可观测量排成这个方阵（核对的是 [arXiv:1802.10119v1](https://arxiv.org/abs/1802.10119v1)），用的是 $\sigma_x$、$\sigma_y$ 与它们的乘积，把那里的 $\sigma_y$ 改名为 $Z$（两个因子各换一次坐标轴）就是上面的九个实矩阵，其中 $\sigma_z\otimes\sigma_z$ 变成 $Y\otimes Y=-W\otimes W$。十二条顶点线与十二条根线合起来，是 A. Peres，*Two simple proofs of the Kochen-Specker theorem*（1991），[10.1088/0305-4470/24/4/003](https://doi.org/10.1088/0305-4470/24/4/003) 里 $\mathbb R^4$ 中的二十四条射线；M. Waegell 与 P. K. Aravind，*Parity proofs of the Kochen-Specker theorem based on the 24 rays of Peres*（2011），表 1 与“Geometry of the Peres rays”一节（[arXiv:1103.6058v2](https://arxiv.org/abs/1103.6058v2)）把它们列为六组两两交换的可观测量的公共本征态，并指出其中两组各十二条分别是一个二十四胞与它的对偶的顶点。这里只用到对象相同，不用到这些文章的结论。

**门在方阵上的作用（手工推导，枚举）。** 每个门 $G$ 把九个矩阵各自换成带符号的另一个，$GP_{b,k}G^{\!\top}=\pm P_{\hat b,\hat k}$，行换成行、列换成列。$32$ 个半整型的门：三列都不动，轴的那一行与一个半整行对调，另一个半整行不动（两种对调各 $16$ 个）。$32$ 个带符号置换的门：轴的那一行不动，两个半整行对调，三列作三轮换（两个方向各 $16$ 个）。所以门把顶点标架换成顶点标架，把根标架换成根标架；半整型的门把每个根标架映回它自己，带符号置换的门把它换成另外两个根标架之一，各 $16$ 个。

**随动坐标里的一拍（手工推导）。** 设权重全在一叶，记 $\Gamma_n=G_n\cdots G_1$ 为前 $n$ 拍的门之积，$\tilde\tau_n=\Gamma_n^{\!\top}\tau_n\Gamma_n$；它与 $\tau_n$ 的本征值、纯度、离平谱的距离都相同。则

$$
\tilde\tau_n=\Theta\bigl(E_{a_n}(\tilde\tau_{n-1})\bigr),
$$

$E_a$ 是在第 $a$ 行的顶点标架上的去相干（把那个标架下的非对角元乘以 $c$），$a_n$ 是 $\Gamma_n^{-1}$ 把轴标架送到的那一行。

- $a_n$ 是三行上的马尔可夫链：留在原行的概率 $\tfrac12$，换到另外两行各 $\tfrac14$；平稳分布是均匀的。
- $E_a$ 保持第 $a$ 行的三个系数，把另外两行的六个系数乘以 $c$。
- 记 $d_a=1$，$d_{b}=c$（$b\ne a$），$\mu_{b,k}=d_b\zeta_{b,k}$。一拍是

  $$
  \zeta'_{b,k}=\frac{2\bigl(\mu_{b,k}+\mu_{b,k'}\mu_{b,k''}+\epsilon_k\,\mu_{b',k}\mu_{b'',k}\bigr)}{1+\lvert\mu\rvert^2},\qquad \epsilon=(1,1,-1),
  $$

  $\{k,k',k''\}$ 是三列，$\{b,b',b''\}$ 是三行。

证明。$\tau_n=\Theta\bigl(D_\eta(G_n\tau_{n-1}G_n^{\!\top})\bigr)$，$\Theta$ 与正交共轭可交换，所以 $\tilde\tau_n=\Theta\bigl(\Gamma_n^{\!\top}D_\eta(\Gamma_n\tilde\tau_{n-1}\Gamma_n^{\!\top})\Gamma_n\bigr)$，而 $\Gamma_n^{\!\top}D_\eta(\Gamma_n Y\Gamma_n^{\!\top})\Gamma_n$ 是在标架 $\Gamma_n^{-1}\{e_t\}$ 上的去相干。$\Gamma_n^{-1}=\Gamma_{n-1}^{-1}G_n^{-1}$；在 $64$ 个门里，$G^{-1}$ 把轴标架送到轴标架的有 $32$ 个，送到两个半整标架的各 $16$ 个，$\Gamma_{n-1}^{-1}$ 再把轴标架送到 $a_{n-1}$、把两个半整标架一对一地送到另外两行，$G_n$ 又与过去独立：这就是那条链。在一个标架上取对角部分，是向在那个标架上对角的矩阵所成的四维空间的正交投影；这个空间由 $I$ 与第 $a$ 行张成，其余六个矩阵与它正交，所以 $D_\eta=c\,\mathrm{id}+(1-c)\operatorname{diag}$ 保持第 $a$ 行而把其余乘以 $c$。最后，$E_a(\tilde\tau)=\tfrac14(I+\sum\mu_{b,k}P_{b,k})$，平方时 $\sum\mu^2$ 给出 $I$ 的系数，反交换的一对互相抵消，交换的一对同在一条线上，乘积是那条线上的第三个，带那条线的符号；又 $\operatorname{Tr}\bigl(I+\sum\mu P\bigr)^2=4(1+\lvert\mu\rvert^2)$，归一即得。

从一个顶点看，它所在的标架是一行 $b$，它被送到轴顶点当且仅当 $a_n=b$；这条链在“是不是 $b$”上的投影就是上面顶点类型的两状态链。

**六个标架上的本征值（手工推导）。** 系数只在一条线上的态，一拍之后仍只在那条线上：只支在第 $b$ 行（在那个顶点标架上对角）时只有行内项，只支在第 $k$ 列（在那个根标架上对角）时只有列内项。用本征值写，取那个标架的一个向量作标号 $0$，其余三个向量按“与向量 $0$ 只在第 $l$ 个矩阵上同号”标作 $l=1,2,3$（$l$ 沿着那条线走），记三个模

$$
m_l=\lambda_0+\lambda_l-\lambda_{l'}-\lambda_{l''},
$$

它们就是那条线上的三个系数分别乘以向量 $0$ 上的本征值。一拍是 $m'=Q(D\,m)$，

$$
Q_l(\mu)=\frac{2\bigl(\mu_l+\mu_{l'}\mu_{l''}\bigr)}{1+\lvert\mu\rvert^2},
$$

$D$ 由标架与当拍的行定出：顶点标架那一行是当拍的行时 $D=I$，否则 $D=cI$；根标架上 $D$ 恰好不缩当拍那一行的模，另两个乘以 $c$。第 3 列的符号 $\epsilon=-1$ 被向量 $0$ 上三个本征值之积 $-1$ 吸收，所以 $Q$ 对六条线是同一个式子；换一个向量作标号 $0$，只是把两个模变号，$Q$ 对此不变。等价的写法是

$$
\lambda_i'\propto\bigl(c\lambda_i+(1-c)\,\bar\lambda_{[i]}\bigr)^2,
$$

$\bar\lambda_{[i]}$ 是 $\lambda$ 在 $i$ 所在的块里的平均：顶点标架那一行是当拍的行时每个本征值自成一块（不平均），否则四个一块（向 $\tfrac14$ 收缩）；根标架上，当拍那一行的矩阵取同一个本征值的两个向量一块。在原来的坐标里，这就是按像标架的种类分块：像是轴标架、半整标架或根标架。两种写法是同一件事：去相干之后的本征值是 $c\lambda_i+(1-c)\bar\lambda_{[i]}$，它的沃尔什变换就是 $D\,m$，$\Theta$ 把本征值平方再归一，换成模就是 $Q$。

**顶点族：只剩一个极化（手工推导）。** 取 $\tau=(1-p)\,I_4/4+p\,qq^{\!\top}$，$q$ 是顶点，$0\le p\le1$，纯度 $(1+3p^2)/4$。以 $q$ 作标号 $0$，它的三个模都是 $p$，$Q(p,p,p)=\Psi(p)$。所以一拍之后是同样的形式，顶点 $q'=G_{u,v}q$，极化

$$
p'=\Psi(p)\ \ (q'\ \text{是轴顶点}),\qquad p'=\Psi(cp)\ \ (q'\ \text{是半整顶点}),\qquad \Psi(y)=\frac{2y(1+y)}{1+3y^2}.
$$

$\Psi$ 是 J.3 的 $\Phi_4$ 在 $c=1$ 时的样子，$\Psi(cp)=\Phi_4(p)$。$\Psi$ 在 $[0,1]$ 上递增（导数的分子是 $2(1-y)(1+3y)$），$\Psi(y)>y$（$0<y<1$），$1-\Psi(y)=(1-y)^2/(1+3y^2)$。正文双叶模型的初态，第一叶的单位基向量，就在这一族里：轴顶点，$p=1$。另一个化为一维映射的族是“平面族”：一条线上只有一个模 $y$ 不为零，$Q$ 给 $\chi(y)$ 或 $\chi(cy)$，$\chi(y)=2y/(1+y^2)$；它在顶点标架与根标架里都是不变的一族。

例（$c=\tfrac12$，可以手验）：从 $p=1$ 的轴顶点出发，下一个顶点是轴顶点（概率 $\tfrac12$）时 $p$ 仍为 $1$，是半整顶点时 $p=\Psi(\tfrac12)=\tfrac67$；从 $p=\tfrac67$ 再走一拍，轴顶点给 $\Psi(\tfrac67)=\tfrac{156}{157}$，半整顶点给 $\Psi(\tfrac37)=\tfrac{15}{19}$。

## 分界 $1-\eta=2^{-3/2}$

分界从哪里来：在平谱附近，一拍近似是 $\zeta'\approx2D_a\zeta$，$D_a$ 把当拍那一行以外的系数乘以 $c$：当拍的那一行的系数乘以 $2$，另两行的乘以 $2c$。记 $\Pi_b(n)$ 为第 $b$ 行前 $n$ 拍的乘子之积；三行的乘子之积每拍恰是 $8c^2$，所以 $\Pi_1\Pi_2\Pi_3(n)=(8c^2)^n$，与门序列无关。链的平稳分布均匀，每一行有 $\tfrac13$ 的时间是当拍的行，所以 $\ln\Pi_b(n)$ 的平均漂移是

$$
\Lambda=\tfrac13\ln2+\tfrac23\ln(2c)=\ln2+\tfrac23\ln c,
$$

$\Lambda<0$ 当且仅当 $8c^2<1$。下面多处用到有限马尔可夫链的强大数律（文献结果）：$\tfrac1n\ln\Pi_b(n)\to\Lambda$ 几乎必然成立，$0<c\le1$。

**结论 3（手工推导）：平谱的一叶经得起哪些扰动。** 在平谱的一叶 $I_4/4$ 处把带标签的一拍线性化，$0<c\le1$。叶内九个方向（迹为零的对称矩阵）上，随机乘积的九个李雅普诺夫指数全等于 $\Lambda=\ln2+\tfrac23\ln c$。跨叶的相干每拍恰乘以 $c$（一阶）；另一叶上的权重是二阶小量。所以丢掉标签时的归宿（二周期）在保留标签时的线性化的指数都为负，当且仅当 $c<2^{-3/2}$；$c=2^{-3/2}$ 时叶内的九个恰为零。

证明。由一拍的式子，$\zeta'=2D_a\zeta+O(\lvert\zeta\rvert^2)$；在随动坐标里线性化是对角的，第 $(b,k)$ 个系数在 $n$ 拍后乘以 $\Pi_b(n)$。随动坐标是正交共轭，不改范数，所以每个系数方向的指数都是 $\lim\tfrac1n\ln\Pi_b(n)=\Lambda$。跨叶：$\rho$ 的跨叶块 $B$ 是一阶小量时，换叶与门把它换成同范数的块 $B'$，$D_\eta$ 乘以 $c$；拍中态的平方的跨叶块到一阶是 $\tfrac14cB'$，迹到一阶是 $\tfrac14$，所以一拍把它换成 $cB'$。另一叶上的块到一阶为零。

**结论 4（手工推导）：分界两侧，一切单叶的态。** 设权重全在一叶。带标签的一拍下：

1. $c<2^{-3/2}$（$\eta>1-\tfrac{\sqrt2}4\approx0.6464$）时，任何态几乎必然落到平谱的一叶：几乎每条门序列都与丢掉标签的归宿相同。
2. $2^{-3/2}<c\le1$ 时，任何不是平谱的态几乎必然不趋于平谱。
3. $0<c<1$ 时，几乎必然地：$\tau_n$ 的本征值若收敛，极限只能是平谱。所以 $2^{-3/2}<c<1$ 时，任何不是平谱的态的本征值几乎必然不收敛：保留标签、高于分界时，除平谱外一拍不在任何态上闭合。

$c=0$ 时，第一拍之后只剩当拍那一行的系数，此后第一次换行就是平谱（$E_{a'}$ 把其余两行全部抹去）。$c=2^{-3/2}$ 时，由第 3 条，几乎必然地二者必居其一：趋于平谱，或本征值不收敛；根标架正区的态（结论 6）与顶点族（结论 5 第 4 条）是后者，其余的态是哪一个没有判定。第 3 条里的 $c<1$ 不能去掉：$c=1$ 时没有去相干，随动坐标里一拍就是 $\tau\mapsto\tau^2/\operatorname{Tr}\tau^2$，纯态不动，其余的态的本征值收敛到最大本征值所在本征空间上的平谱；不是平谱的态，本征值收敛，极限却不是平谱。

证明。第 1 条，$0<c<2^{-3/2}$，分三步。

(i) 局部：从平谱附近出发，以不小于 $\tfrac12$ 的概率落定。记 $v_{b,k}=\lvert\zeta_{b,k}\rvert$，$h_{b,k}(n)=v_{b,k}(n)/\Pi_b(n)$，$H_n=\max_{b,k}h_{b,k}(n)$。一拍的式子的分母不小于 $1$，所以

$$
v'_{b,k}\le2\bigl(d_bv_{b,k}+d_b^2v_{b,k'}v_{b,k''}+d_{b'}d_{b''}v_{b',k}v_{b'',k}\bigr).
$$

除以 $\Pi_b(n+1)=2d_b\Pi_b(n)$，用 $d_b\le1$、$d_{b'}d_{b''}\le d_b$ 与 $\Pi_{b'}\Pi_{b''}=(8c^2)^n/\Pi_b$，得

$$
h_{b,k}(n+1)\le h_{b,k}(n)+H_n^2\,\beta_n,\qquad \beta_n=\max_b\Bigl(\Pi_b(n)+\frac{(8c^2)^n}{\Pi_b(n)^2}\Bigr).
$$

由强大数律，$\tfrac1n\ln\beta_n\to\Lambda<0$，所以 $\bar\beta=\sum_n\beta_n<\infty$ 几乎必然。若 $4H_0\bar\beta\le1$，归纳得 $H_n\le2H_0$ 对一切 $n$ 成立：$H_{n+1}\le H_0+\sum_{j\le n}H_j^2\beta_j\le H_0+4H_0^2\bar\beta$。于是 $v_{b,k}(n)\le2H_0\Pi_b(n)\to0$。三行在链下地位对称，$\bar\beta$ 的分布与起始的行无关；取 $\beta_*$ 使 $\Pr(\bar\beta\le\beta_*)\ge\tfrac12$，则 $\max\lvert\zeta\rvert\le1/(4\beta_*)$ 的态以不小于 $\tfrac12$ 的概率落定。

(ii) 整体：从任何态出发，有一条有限的行序列把它送进上面的小球。先让同一行 $a$ 连续出现 $N$ 拍：在第 $a$ 行的顶点标架里，这就是四个槽上的 J.3 的一拍 $T_\eta$（补零即嵌进八个槽），由 [J.3 收敛一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)，每条轨道收敛到单独一个闭合帧。$c<2\sqrt3-3$（即 $\eta>\eta_c(4)$）时，四个槽上没有带相干的闭合帧：J.3「闭合帧长什么样」里，大小为 $m$、$\lambda_+$ 重数为 $k$ 的块由二次式 $k\mu^2-m\mu+(m-k)\eta^2/c^2=0$ 定出，它有实根当且仅当

$$
c^2\ge4\eta^2\,\frac km\Bigl(1-\frac km\Bigr);
$$

$m\le4$、$1\le k<m$ 时右边至少是 $\tfrac34\eta^2$（$m=4$、$k=1$ 取到），所以需要 $c\ge\tfrac{\sqrt3}2(1-c)$，即 $c\ge2\sqrt3-3$。于是极限只有平谱的块，是那个标架上对角、在若干个槽上等权的态。再让另一行 $a'$ 连续出现 $K$ 拍：在标架 $a$ 上对角的态，系数只在第 $a$ 行，每拍是 $Q(c\,m)$，即本征值 $\lambda_i'\propto\bigl(c\lambda_i+\tfrac{1-c}4\bigr)^2$。记 $f(t)=\bigl(ct+\tfrac{1-c}4\bigr)^2$，$p=(4\lambda_{\max}-1)/3$。$f$ 递增，最大的本征值的像仍最大；$f$ 凸，琴生不等式给 $\sum_{j\ne\max}f(\lambda_j)\ge3f\bigl(\tfrac{1-\lambda_{\max}}3\bigr)$，所以 $p'\le\Psi(cp)=\Phi_4(p)$，等号恰在顶点族上取到。$\Phi_4$ 递增，$K$ 拍之后 $p\le\Phi_4^K(1)$，而 $\eta>\eta_c(4)$ 时 $\Phi_4(y)<y$ 在 $(0,1]$ 上成立，$\Phi_4^K(1)\to0$（J.3 临界强度一节）。$K$ 拍的映射连续，所以那个极限的一个邻域被送进小球；再取 $N$ 使 $N$ 拍之后落在这个邻域里，且对初态的一个邻域也如此。态空间是紧的，所以有限条这样的序列就够；在任何时刻，给定此前的历史，接下来走其中适用的那一条的条件概率至少是 $4^{-(N+K)}$，它们有共同的正下界 $\gamma$。

(iii) 任何时刻，给定此前的历史，落定的条件概率不小于 $\gamma/2$；由莱维零一律（文献结果），落定的概率是一。

第 2 条，$2^{-3/2}<c\le1$。$c>0$ 时不是平谱的态一拍之后仍不是平谱（$E_a(\tau)=I/4$ 推出 $\tau=I/4$，$\Theta(R)=I/4$ 推出 $R\propto I$）。一拍是 $\zeta'=2D_a\zeta+O(\lvert\zeta\rvert^2)$，$N$ 拍是 $A^{(N)}\zeta+O(\lvert\zeta\rvert^2)$，$A^{(N)}$ 把第 $b$ 行乘以 $\Pi_b(N)$，余项的常数对有限多条长为 $N$ 的行序列一致。记 $\varphi_b=\lvert\zeta_b\rvert^2/\lvert\zeta\rvert^2$ 为第 $b$ 行所占的份额，对数是凹的，所以

$$
\ln\frac{\lvert A^{(N)}\zeta\rvert}{\lvert\zeta\rvert}=\tfrac12\ln\sum_b\varphi_b\,\Pi_b(N)^2\ \ge\ \sum_b\varphi_b\ln\Pi_b(N).
$$

链的转移矩阵是 $\tfrac14(I+J_3)$，第二个本征值是 $\tfrac14$；从任何一行出发，第 $j$ 拍是第 $b$ 行的概率是 $\tfrac13+\tfrac23\cdot4^{-j}$（$b$ 是起始的行）或 $\tfrac13-\tfrac13\cdot4^{-j}$（否则），不小于 $\tfrac13(1-4^{-j})$，所以 $N$ 拍里第 $b$ 行当拍的期望次数不小于 $\tfrac N3-\tfrac19$，

$$
\mathbb E\ln\Pi_b(N)\ \ge\ N\Lambda-\tfrac19\ln\tfrac1c ,
$$

无论从哪一行出发。取 $N$ 使 $\delta_0=N\Lambda-\tfrac19\ln\tfrac1c>0$。又 $\lvert A^{(N)}\zeta\rvert\ge(2c)^N\lvert\zeta\rvert$，余项相对于它是 $O(\lvert\zeta\rvert)$，所以有 $r_0>0$，使 $\lvert\zeta(n)\rvert\le r_0$ 时，给定此前的历史，$\ln\lvert\zeta(n+N)\rvert-\ln\lvert\zeta(n)\rvert$ 的条件期望不小于 $\tfrac12\delta_0$，且这个增量的绝对值不超过一个常数。固定 $n_0$，每隔 $N$ 拍看一次，令 $Y_j=\ln\lvert\zeta(n_0+jN)\rvert$，直到第一次 $\lvert\zeta\rvert>r_0$ 为止，此后令 $Y_{j+1}=Y_j+\tfrac12\delta_0$。$Y_j$ 的增量有界，条件期望不小于 $\tfrac12\delta_0$；减去条件期望之后是有界增量的鞅差，由它的强大数律（文献结果），$Y_j/j$ 的下极限不小于 $\tfrac12\delta_0$，$Y_j\to+\infty$ 几乎必然。在“从 $n_0$ 起一直有 $\lvert\zeta\rvert\le r_0$”的事件上 $Y_j\le\ln r_0$，所以这个事件的概率是零。趋于平谱的轨道必在某个 $n_0$ 之后一直留在 $\lvert\zeta\rvert\le r_0$ 里，对 $n_0$ 取可数并，它的概率是零。

第 3 条，$0<c<1$。记 $F_a=\Theta\circ E_a$ 为随动坐标里第 $a$ 行当拍的一拍（$\operatorname{Tr}R^2\ge\tfrac14$，所以 $F_a$ 连续），$r_a=\sum_k\zeta_{a,k}^2$ 为第 $a$ 行的系数平方和，$\Omega$ 为 $(\tilde\tau_n,a_n)$ 的极限点全体，它是闭集。分四步。

(a) 几乎必然地，$(\tau^*,a)\in\Omega$ 推出 $(F_{a'}\tau^*,a')\in\Omega$，$a'=1,2,3$。取态空间的一组可数开集基。对基里的每个 $U$ 与每对 $(a,a')$：在 $(\tilde\tau_n,a_n)\in U\times\{a\}$ 的每一拍，给定此前的历史，$a_{n+1}=a'$ 的条件概率不小于 $\tfrac14$，所以由莱维零一律（用法同结论 5 的证明），前者无穷多次发生时，“前者发生且紧接着 $a_{n+1}=a'$”也几乎必然无穷多次发生。这是可数多个几乎必然事件，取它们的交。在交上，给定 $F_{a'}\tau^*$ 的一个邻域 $V$，由连续性取基里含 $\tau^*$ 的 $U$ 使 $F_{a'}(U)\subset V$；$(\tilde\tau_n,a_n)$ 无穷多次落在 $U\times\{a\}$，紧接其后 $\tilde\tau_{n+1}=F_{a'}\tilde\tau_n\in V$、$a_{n+1}=a'$ 也无穷多次。

(b) 设本征值（按大小排列）收敛到 $\lambda^*$，则 $\Omega$ 里每个态的本征值都是 $\lambda^*$，并且三行的系数平方和相等。对 $(\tau^*,a)\in\Omega$ 与每个 $a'$，由 (a)，$F_{a'}\tau^*$ 的本征值是 $\lambda^*$；$E_{a'}\tau^*$ 半正定、迹为一，$\Theta$ 把本征值平方再归一，所以 $E_{a'}\tau^*$ 的本征值是 $\sqrt{\lambda^*_i}/\sum_j\sqrt{\lambda^*_j}$，由 $\lambda^*$ 唯一定出，$\operatorname{Tr}(E_{a'}\tau^*)^2$ 对三行相同。而 $\operatorname{Tr}(E_{a'}\tau)^2=\tfrac14\bigl(1+c^2\lvert\zeta\rvert^2+(1-c^2)r_{a'}\bigr)$，$c<1$，所以 $r_1=r_2=r_3=\tfrac13\lvert\zeta\rvert^2$。

(c) 取 $(\tau^*,a)\in\Omega$。由 (a)，$(F_a^N\tau^*,a)\in\Omega$ 对一切 $N$ 成立。$F_a$ 在第 $a$ 行的顶点标架里是四个槽上的 J.3 的一拍，由 J.3 收敛一节，$F_a^N\tau^*$ 收敛到一个四槽闭合帧 $\nu$；$\Omega$ 是闭的，$(\nu,a)\in\Omega$。于是 $\nu$ 的本征值是 $\lambda^*$，三行的系数平方和相等，并且 $b\ne a$ 时 $F_b\nu$ 的本征值也是 $\lambda^*$。

(d) 这样的 $\nu$ 只能是平谱，所以 $\lambda^*$ 是平谱。先证 $\nu$ 满秩。由 J.3「闭合帧长什么样」，带相干的块 $\lambda_->0$，平谱块与单点块的对角元为正，所以 $\nu$ 的核恰由对角元为零的槽张成。$b\ne a$ 时两个顶点标架互相无偏：第 $b$ 行标架的每个向量 $f$ 在第 $a$ 行标架下的四个坐标的绝对值都是 $\tfrac12$，不落在若干个槽张成的真子空间里，所以 $f^{\!\top}\nu f>0$。于是 $E_b\nu=c\nu+(1-c)\operatorname{diag}_b\nu\ge(1-c)\operatorname{diag}_b\nu$ 正定（$\operatorname{diag}_b$ 是在第 $b$ 行的标架上取对角部分），$F_b\nu$ 也正定；它与 $\nu$ 本征值相同，所以 $\nu$ 满秩。再在第 $a$ 行的标架里写 $\nu$ 的矩阵元：$\sum_i\nu_{ii}^2=\tfrac14(1+r_a)$，$\operatorname{Tr}\nu^2=\tfrac14(1+\lvert\zeta\rvert^2)$，$\lvert\zeta\rvert^2=3r_a$，再用 $4\sum_ix_i^2-\bigl(\sum_ix_i\bigr)^2=\sum_{i<j}(x_i-x_j)^2$，三行相等化为

$$
\sum_{i<j}(\nu_{ii}-\nu_{jj})^2=4\sum_{i<j}\nu_{ij}^2 .
$$

由 J.3，对角元不同的两个槽之间没有相干，所以左边只含对角元不同的槽对，右边只含对角元相同的槽对。按 J.3 的分类，满秩的四槽闭合帧只有下面几型（平谱块与单点块的对角元都等于 J.3 的归一常数，彼此相同；两个带相干的两槽块的对角元也相同，因为二次式的两个根给出的块只是 $\lambda_\pm$ 对调）：四个对角元都相同；一个带相干的两槽块加两个单槽；一个带相干的三槽块（$\lambda_+$ 的重数 $k=1$ 或 $2$）加一个单槽。第一型左边为零，于是右边为零，$\nu=I_4/4$。其余三型，以带相干的块的对角元为单位，记 $\varkappa=\eta^2/c^2$，$\mu=1+w$，$w>0$（$\lambda_+$ 大于块的对角元），单槽的对角元是 $Z=(c\mu+\eta)^2/\mu$。

- 两槽块：$w^2=1-\varkappa$，块的非对角元的平方是 $1-\varkappa$，$Z=2c$；等式是 $4(1-2c)^2=4(1-\varkappa)=4(2c-1)/c^2$，即 $(2c-1)(c-1)(2c^2+c+1)=0$，在 $0<c<1$ 里只有 $c=\tfrac12$，那时 $\varkappa=1$、$w=0$，矛盾。
- 三槽块，$k=1$：$w^2-w=2(1-\varkappa)$，块里每对槽的非对角元的平方是 $w^2/4$，$Z=2c+\tfrac12c^2w$；等式是 $3(1-Z)^2=3w^2$。$1-Z=w$ 给出 $w=2(1-2c)/(2+c^2)$，代回得 $(2c-1)(c^3-c^2-1)=0$；$1-Z=-w$ 给出 $w=2(2c-1)/(2-c^2)$，代回得 $(2c-1)(c-1)(c^2+c+1)=0$。
- 三槽块，$k=2$：$2w^2+w=1-\varkappa$，每对槽的非对角元的平方是 $w^2$，$Z=2c-c^2w$；等式是 $3(1-Z)^2=12w^2$。$1-Z=2w$ 给出 $w=(1-2c)/(2-c^2)$，代回得 $(2c-1)(c-1)(c^2+c+1)=0$；$1-Z=-2w$ 给出 $w=(2c-1)/(2+c^2)$，代回得 $(2c-1)(c^3-c^2-1)=0$。

$c^3-c^2-1$ 在 $(0,1)$ 上为负，所以后两型在 $0<c<1$ 里只剩 $c=\tfrac12$，那时 $w=0$，矛盾。所以本征值收敛时极限是平谱；$2^{-3/2}<c<1$ 时再用第 2 条。满秩一步不能省：$c=\tfrac12$ 时，三个槽上 $\tfrac13\bigl(\tfrac12I_3+\tfrac12J_3\bigr)$、第四个槽为空的态（本征值 $\tfrac23,\tfrac16,\tfrac16,0$）是闭合帧，三行的系数平方和也恰好相等，它由满秩一步排除。

**结论 5（手工推导）：顶点族的极化落在哪里。** 设 $\tau_0$ 在顶点族里，$0<p_0\le1$，$0<c<1$。记

$$
x_\pm=\frac{c\pm\sqrt{c^2+6c-3}}{3c}\qquad(c\ge2\sqrt3-3),
$$

$\Phi_4$ 除 $0$ 以外的不动点就是它们（$c<\tfrac12$ 时两个都是正的，$c\ge\tfrac12$ 时只有 $x_+$ 是正的），$x_+$ 就是 J.3 四个槽上等幅闭合帧的极化。几乎必然地：

1. $c<2^{-3/2}$：$p_n\to0$。
2. $2^{-3/2}<c<2\sqrt3-3$：$\liminf p_n=0$，$\limsup p_n=1$，极化无穷多次任意接近零，又无穷多次任意接近一。
3. $2\sqrt3-3\le c<1$：从某一拍起 $p_n\ge x_+$，且 $\liminf p_n=x_+$，$\limsup p_n=1$。若 $p_0\ge x_+$（例如正文的初态 $p_0=1$），则对每一条门序列、每一拍都有 $p_n\ge x_+$。
4. $c=2^{-3/2}$：$\liminf p_n=0$，$\limsup p_n=1$。所以在分界处，顶点族几乎必然不落定，本征值不收敛。

$c=1$ 时 $\Psi(y)>y$，$p_n$ 单调增到 $1$（或恒为 $1$）。例：$c=\tfrac12$ 时 $x_+=\tfrac23$，从 $p=1$ 出发，极化永远不低于 $\tfrac23$；这时轴的一拍之后 $p\ge\Psi(\tfrac23)=\tfrac{20}{21}$，半整的一拍之后 $p\le\Psi(\tfrac12)=\tfrac67$，所以 $(\tfrac67,\tfrac{20}{21})$ 里的值从第一拍起不会出现。

证明。第 1 条是结论 4 第 1 条的特例。$\Phi_4(y)<y$ 当且仅当 $3c^2y^2-2c^2y+(1-2c)>0$，两根即 $x_\pm$；$c<2\sqrt3-3$ 时判别式为负，$\Phi_4(y)<y$ 在 $(0,1]$ 上处处成立；$c=2\sqrt3-3$ 时 $x_\pm=\tfrac13$，二次式是 $3c^2(y-\tfrac13)^2$。$\Phi_4(1)<1=\Psi(1)$，两个映射都递增，所以连续 $N$ 拍半整给出 $p\le\Phi_4^N(1)$，它单调降到 $\Phi_4$ 在 $[0,1]$ 上最大的不动点（$c<2\sqrt3-3$ 时为 $0$，否则为 $x_+$）；连续 $N$ 拍轴给出 $p\ge\Psi^N(\varepsilon)$，它在 $p\ge\varepsilon>0$ 时趋于 $1$。给定此前的历史，接下来连续 $N$ 拍都是轴或都是半整的条件概率分别不小于 $\tfrac14(\tfrac12)^{N-1}$ 与 $\tfrac12(\tfrac34)^{N-1}$，由莱维零一律，对每个 $N$ 这两件事都无穷多次发生；$p_n>\varepsilon$ 无穷多次时，“$p_n>\varepsilon$ 且其后连续 $N$ 拍都是轴”也无穷多次发生（对“某个 $n\ge n_0$ 处如此”这一事件用零一律：在 $p_n>\varepsilon$ 的每一拍，它的条件概率不小于上面的下界）。这给出各条的下极限不超过所说的值。$c>2^{-3/2}$ 时 $p_n$ 不趋于零（结论 4 第 2 条），所以有某个有理数 $\varepsilon>0$ 使 $p_n>\varepsilon$ 无穷多次，其后接 $N$ 拍轴，得 $\limsup p_n=1$；$c=2^{-3/2}$ 时 $\Phi_4$ 的最大不动点也是 $0$，得 $\liminf p_n=0$。第 4 条的上极限：$\ln\Psi(y)=\ln2+\ln y+\ln(1+y)-\ln(1+3y^2)$，而 $0<y\le\tfrac13$ 时 $1+y\ge1+3y^2$，所以 $\Psi(y)\ge2y$。$p_n>0$ 始终成立；$p_n\le\tfrac13$ 时（半整的一拍也有 $cp_n\le\tfrac13$），

$$
\ln p_{n+1}\ \ge\ \ln p_n+\xi_{n+1},\qquad \xi_{n+1}=\ln2\ \ (q_{n+1}\ \text{是轴顶点}),\qquad \xi_{n+1}=\ln(2c)=-\tfrac12\ln2\ \ (\text{否则}).
$$

$W_n=\sum_{j\le n}\xi_j$ 只由顶点类型的两状态链决定，与 $p$ 无关。按链每次到达轴顶点分段：一段里先有 $K$ 个半整拍，最后是一个轴拍，增量是 $(1-\tfrac K2)\ln2$；从轴顶点出发，$K=0$ 的概率是 $\tfrac12$，$K=k\ge1$ 的概率是 $\tfrac12\cdot\tfrac14\bigl(\tfrac34\bigr)^{k-1}$，$\mathbb EK=2$。由马尔可夫性，从任何一拍 $n_0$ 起，第一次到达轴顶点之后的各段独立同分布，增量的均值为零、方差有限、不恒为零。均值为零、不恒为零的一维独立同分布随机游动几乎必然上下振荡，上极限为 $+\infty$（文献结果，见本证明末）；所以 $\limsup_n(W_n-W_{n_0})=+\infty$ 几乎必然，对每个 $n_0$。若从某个 $n_0$ 起一直有 $p_n\le\tfrac13$，则 $\ln p_n\ge\ln p_{n_0}+W_n-W_{n_0}$ 对一切 $n\ge n_0$ 成立，上极限为 $+\infty$，与 $p_n\le1$ 矛盾。对 $n_0$ 取可数并：几乎必然 $p_n>\tfrac13$ 无穷多次，其后接 $N$ 拍轴，得 $\limsup p_n=1$。下界：$p\ge x_+$ 时 $\Phi_4(p)\ge\Phi_4(x_+)=x_+$，$\Psi(p)\ge p$，所以 $[x_+,1]$ 不变；又 $\Psi^N(\varepsilon)\ge x_+$ 对足够大的 $N$ 成立，在某个 $p_n>\varepsilon$ 之后接 $N$ 拍轴，就进了这个区间。

第 4 条用到的随机游动的振荡是文献结果，未在本书形式化：均值为零的一维随机游动是常返的（Chung–Fuchs 定理），而一维随机游动只有四种可能，必居其一（恒为零；趋于 $+\infty$；趋于 $-\infty$；下极限为 $-\infty$、上极限为 $+\infty$），常返且不恒为零就只剩最后一种。出处是 R. Durrett，*Probability: Theory and Examples*，第 5 版（2019），[10.1017/9781108591034](https://doi.org/10.1017/9781108591034)，第 5.4 节定理 5.4.8 与习题 5.4.1（核对的是作者公开的 2019 年 1 月 11 日版本）。

**结论 6（手工推导）：根标架的正区。** 根标架上对角的态，模 $m_1,m_2,m_3$ 如上，一拍是 $m'=Q(D\,m)$，$D$ 恰好不缩当拍那一行的模。称最大与最小本征值之和大于中间两个之和的态在“正区”里；等价地，以最大本征值的向量作标号 $0$ 时三个模都为正。

- 正区在一拍下不变（$c>0$）：$\mu>0$ 推出 $Q(\mu)>0$。恰有两个模不为零的态，一拍之后三个模都不为零且乘积为正，进入正区；只有一个模不为零的是平面族。
- 在正区里，对每一拍、每一种当拍的行，

  $$
  \sum_l\ln m_l'\ \ge\ \sum_l\ln m_l+3\Lambda+\ln(1+\mu_{\max})-3\ln\bigl(1+\lvert\mu\rvert^2\bigr),\qquad \mu=D\,m.
  $$

**陈述。** 设 $2^{-3/2}\le c\le1$。根标架上对角、在正区里的态，对每一条门序列都不趋于平谱。$c>2^{-3/2}$ 时，称 $\lvert m\rvert^2\ge\Lambda/2$（即纯度不低于 $\tfrac14(1+\tfrac12\Lambda)$）的拍为远拍。远拍不只有无穷多个，还占正的份额：对每一条门序列，前 $n$ 拍里的远拍数 $N(n)$ 满足 $\liminf_nN(n)/n\ge\Lambda/(4\ln2-\Lambda)$。

证明。$m_l'=2\mu_l\bigl(1+\mu_{l'}\mu_{l''}/\mu_l\bigr)/(1+\lvert\mu\rvert^2)$。$\sum_l\ln\mu_l=\sum_l\ln m_l+2\ln c$，与当拍的行无关，$3\ln2+2\ln c=3\Lambda$；每个 $\ln(1+\mu_{l'}\mu_{l''}/\mu_l)\ge0$，对最小的那个模，$\mu_{l'}\mu_{l''}/\mu_l\ge\mu_{\max}$。这是不等式。若 $m(n)\to0$，从某拍起 $\mu_{\max}\le\tfrac1{36}$，这时 $\ln(1+\mu_{\max})-3\ln(1+\lvert\mu\rvert^2)\ge\tfrac12\mu_{\max}-9\mu_{\max}^2>0$，而 $3\Lambda\ge0$，所以 $\sum_l\ln m_l$ 从某拍起不减、有下界；但 $m\to0$ 时它趋于 $-\infty$，矛盾。远拍的份额：不是远拍时 $\lvert\mu\rvert^2\le\lvert m\rvert^2<\Lambda/2$，$\sum_l\ln m_l$ 这一拍至少增加 $3\Lambda-3\lvert\mu\rvert^2\ge\tfrac32\Lambda$；远拍时 $\lvert\mu\rvert^2\le3$，它至多减少 $3\ln4-3\Lambda$。而 $\sum_l\ln m_l\le0$（每个模的绝对值是一个系数 $\lvert\operatorname{Tr}(\tau P_{b,k})\rvert\le1$），所以 $\tfrac32\Lambda\,\bigl(n-N(n)\bigr)-(3\ln4-3\Lambda)\,N(n)\le-\sum_l\ln m_l(0)$，即 $N(n)\ge\bigl(n\Lambda+\tfrac23\sum_l\ln m_l(0)\bigr)/(4\ln2-\Lambda)$。下一节的浮点检验里每一拍都是远拍。

这与顶点标架不同：那里三个模同乘 $2$ 或同乘 $2c$，对数之和的线性部分是随机的；根标架上每拍恰有一个模乘 $2$、两个乘 $2c$，对数之和的线性部分每拍恰增加 $3\Lambda$，是确定的。所以在分界处，根标架的正区对每一条门序列都已判定；顶点族要靠随机游动的振荡，只是几乎必然地判定（结论 5 第 4 条）。分界以下，这些态几乎必然落定（结论 4），上面的不等式说明为什么慢：在正区里，只要 $12\lvert\Lambda\rvert<\mu_{\max}\le\tfrac1{36}$，对数之和就在增加；要落定，三个模必须一起小到 $\lvert\Lambda\rvert$ 的量级以下并待在那里。二阶项里，两个模的乘积会重新激发第三个模。这是解释，不是定理；下一节的落定时间是它的数值旁证。

**根标架的横向（手工推导）。** 设态在第 $k$ 列的根标架上对角：系数只在第 $k$ 列，$\zeta_{b,k}$ 与三个模只差符号，$m_b=s_b\zeta_{b,k}$，$s_b$ 是 $P_{b,k}$ 在标号 $0$ 的向量上的本征值。其余两列的六个系数 $t_{b,j}$（$j\ne k$）是横向。记 $\{k,j,\bar j\}$ 为三列。到一阶，横向按行成对演化：第 $b$ 行的一对 $(t_{b,j},t_{b,\bar j})$ 一拍乘以

$$
\frac{2d_b}{1+\lvert\mu\rvert^2}\begin{pmatrix}1&\mu_{b,k}\\ \mu_{b,k}&1\end{pmatrix},\qquad \lvert\mu\rvert^2=\sum_b\mu_{b,k}^2,
$$

本征方向 $(1,\pm1)$ 与态、与门都无关，乘子是 $2d_b(1\pm\mu_{b,k})/(1+\lvert\mu\rvert^2)$。所以六个横向指数就是这些乘子的对数沿轨道的时间平均（极限存在时），不需要矩阵乘积。

在正区里以最大本征值的向量作标号 $0$，三个模 $m_l>0$，沿用结论 6 的 $\mu=D\,m$（各分量为正）。第 $b$ 行较大的乘子是 $2d_b(1+\mu_b)/(1+\lvert\mu\rvert^2)$，本征方向是 $(1,s_b)$；正区不变，标号 $0$ 的向量在随动坐标里不动，所以这个方向沿轨道不变。记 $M_b^{+}(n)$ 为它前 $n$ 拍的乘子之积，$\omega_b=\mu_b(1+\mu_b)/(\mu_b+\mu_{b'}\mu_{b''})$ 取当拍的 $\mu$。则对每一条门序列、每一个 $n$：

$$
M_b^{+}(n)=\frac{m_b(n)}{m_b(0)}\prod_{j<n}\omega_b(j),\qquad
\prod_bM_b^{+}(n)\le\frac{m_1m_2m_3(n)}{m_1m_2m_3(0)}\le\frac1{m_1m_2m_3(0)} .
$$

每拍 $\omega_1\omega_2\omega_3\le1$，等号恰在三个 $\mu_l$ 相等时取到；较小的三个乘子的绝对值更小。所以这个积有界。$0<c<1$ 时更强：对每一条门序列，$\prod_bM_b^{+}(n)\to0$；$2^{-3/2}<c<1$ 时它按指数衰减，

$$
\limsup_{n\to\infty}\frac1n\ln\prod_bM_b^{+}(n)\ \le\ -\,\delta_c\,\frac{\Lambda}{4\ln2-\Lambda}\ <\ 0,
$$

其中 $\delta_c>0$ 只依赖于 $c$（由紧性得到，没有给出数值）。所以在正区里，横向的三个主要方向的累计乘子不可能都保持在同一个正数之上；分界以上，三个对应的指数（若存在）之和是负的，并且有一个与门序列无关的负的上界。$c=1$ 时不成立：三个模相等的态一直相等，$\omega_1\omega_2\omega_3\equiv1$，积趋于 $1/m_1(0)^3$。

证明。在一拍的式子里取 $j\ne k$：$\zeta'_{b,j}=2\bigl(\mu_{b,j}+\mu_{b,k}\mu_{b,\bar j}+\epsilon_j\mu_{b',j}\mu_{b'',j}\bigr)/(1+\lvert\mu\rvert^2)$，其中 $\mu_{b,j}=d_bt_{b,j}$。中间一项是一阶的 $\mu_{b,k}d_bt_{b,\bar j}$，最后一项是二阶，分母与底轨道的只差二阶；行内的乘积不带符号，所以 $\epsilon$ 不出现。这就是上面的矩阵。正区里 $\mu_{b,k}=s_b\mu_b$，较大的乘子是 $1+\mu_b$ 的那个。模的一拍是 $m_b'=2(\mu_b+\mu_{b'}\mu_{b''})/(1+\lvert\mu\rvert^2)$，$\mu_b=d_bm_b$，与 $2d_b(1+\mu_b)/(1+\lvert\mu\rvert^2)$ 相除得 $\omega_b\,m_b'/m_b$，逐拍相乘即得第一式。不等式：$x,y,z\ge0$ 时 $(x+yz)(y+xz)=xy(1+z^2)+z(x^2+y^2)\ge xy(1+z)^2$，等号在 $z=0$ 或 $x=y$ 时取到；三个这样的式子相乘再开方，得 $\prod_l(\mu_l+\mu_{l'}\mu_{l''})\ge\mu_1\mu_2\mu_3\prod_l(1+\mu_l)$，即 $\omega_1\omega_2\omega_3\le1$，$\mu_l>0$ 时等号恰在三者相等时取到。最后 $m_l\le1$。

趋于零与指数衰减。把恒等式写成 $(x+yz)(y+xz)=xy(1+z)^2+z(x-y)^2$，三对相乘：

$$
(\omega_1\omega_2\omega_3)^{-2}=\prod\Bigl[1+\frac{z\,(x-y)^2}{xy\,(1+z)^2}\Bigr],
$$

积取遍 $\mu$ 的三对分量 $\{x,y\}$，$z$ 是剩下的那个。只留最大与最小分量的那一对，这时 $z$ 是中间的分量，$z\ge\mu_{\min}$，$(1+z)^2\le4$，所以 $\ln\bigl(1/(\omega_1\omega_2\omega_3)\bigr)\ge\varphi(\mu)$，$\varphi(\mu)=\tfrac12\ln\bigl(1+(\mu_{\max}-\mu_{\min})^2/(4\mu_{\max})\bigr)$。$\varphi$ 只在三个分量相等时为零，而相等撑不过一拍：三个分量都等于 $\bar\mu$ 时 $Q(\mu)=\Psi(\bar\mu)\,(1,1,1)$，下一拍的 $\mu$ 是它乘以 $(1,c,c)$ 的一个排列，最大与最小分量相差 $(1-c)\Psi(\bar\mu)>0$。对 $\varepsilon>0$，函数 $\varphi(\mu)+\min_a\varphi\bigl(D_aQ(\mu)\bigr)$（$D_a$ 是当拍为第 $a$ 行时的 $D$）在紧集 $\{\mu\in[0,1]^3:\ \mu_{\max}\ge\varepsilon\}$ 上连续（那里 $Q(\mu)$ 的最大分量不小于 $\varepsilon/2$，$D_aQ(\mu)$ 的最大分量不小于 $c\varepsilon/2>0$）、处处为正，所以有正的下界 $2\delta(\varepsilon)$。于是凡 $\mu_{\max}\ge\varepsilon$ 的拍，这一拍与下一拍的 $\ln\bigl(1/(\omega_1\omega_2\omega_3)\bigr)$ 之和不小于 $2\delta(\varepsilon)$；每一拍至多被算两次，所以前 $n+1$ 拍的 $\ln\bigl(1/(\omega_1\omega_2\omega_3)\bigr)$ 之和不小于 $\delta(\varepsilon)$ 乘以前 $n$ 拍里 $\mu_{\max}\ge\varepsilon$ 的拍数。若 $m(n)\to0$，则 $m_1m_2m_3(n)\to0$；否则有 $\varepsilon>0$ 使 $\mu_{\max}\ge\varepsilon$ 的拍有无穷多个（$\mu_{\max}\ge c\max_lm_l$），各拍的 $\omega_1\omega_2\omega_3$ 之积趋于零。两种情形下 $\prod_bM_b^{+}(n)\to0$。$c>2^{-3/2}$ 时，远拍有 $\max_lm_l\ge\sqrt{\Lambda/6}$；取 $\varepsilon=c\sqrt{\Lambda/6}$、$\delta_c=\delta(\varepsilon)$，则 $\ln\prod_bM_b^{+}(n+1)\le-\ln\bigl(m_1m_2m_3(0)\bigr)-\delta_cN(n)$，由结论 6 的远拍份额得所述的界。

三行在链下地位对称，数值上三行的这个指数相等（下一节）；与上面的界合起来，分界以上三个都是负的。三行的指数相等是数值观察，不是定理，所以“每一行的指数为负”也还不是定理。顶点标架不同。设系数只在第 $a$ 行，横向是另两行 $b,\bar b$ 的六个系数，按列成对：第 $k$ 列的一对 $(t_{b,k},t_{\bar b,k})$ 一拍的矩阵是

$$
\frac2{1+\lvert\mu\rvert^2}\begin{pmatrix}d_b&\epsilon_k\mu_{a,k}d_{\bar b}\\ \epsilon_k\mu_{a,k}d_b&d_{\bar b}\end{pmatrix},
$$

当拍是第 $a$ 行时两个对角元都是 $c$，否则一个是 $1$、一个是 $c$，各拍的矩阵一般不能同时对角化，指数要靠矩阵乘积算。一句话的机制：根标架横向的一对同在一行，三拍里平均只有一拍一起不受去相干；顶点标架横向的一对分在同一列的两行，三拍里平均有两拍其中一个不受去相干。这也是解释，不是定理。

**结论 7（手工推导）：没有跨叶相干时两叶怎样分胜负。** 设 $\rho=w_1\,E_{11}\otimes\tau_1+w_2\,E_{22}\otimes\tau_2$，$w_1+w_2=1$，两叶都有权重，没有跨叶块。带标签的一拍下：

1. 跨叶块一直为零；两份的叶内态 $\tau_1,\tau_2$ 各按单叶的一拍演化（同一条门序列），互不影响。
2. 跟着换叶走，记 $L_n$ 为起初在第一叶的那一份与另一份的权重之比的对数。则

   $$
   L_{n+1}=2L_n+\kappa_n,\qquad \kappa_n=\ln\frac{\operatorname{Tr}\sigma_1^2}{\operatorname{Tr}\sigma_2^2},\qquad \sigma_s=D_\eta\bigl(G\tau_sG^{\!\top}\bigr),
   $$

   $\tau_s$ 是当拍之前两份各自归一的态。$\tfrac14\le\operatorname{Tr}\sigma_s^2\le1$，所以 $\lvert\kappa_n\rvert\le\ln4$。
3. 对每一条门序列，$L_n/2^n$ 收敛到 $L_\infty=L_0+\sum_{j\ge0}\kappa_j/2^{j+1}$。$L_\infty\ne0$ 时，符号与 $L_\infty$ 相同的那一份拿走全部权重，另一份的权重像 $e^{-\lvert L_\infty\rvert2^n}$ 那样衰减。
4. 领先超过四倍必胜：权重之比大于 $4$ 时，较重的一份对每一条门序列都胜出。$4$ 不能再小：较轻的一份是轴顶点的纯态、较重的一份叶内平谱、比值恰为 $4$ 时，只用带符号置换的门，比值永远是 $4$（跟着门与换叶走，这是 J.3 的五个槽上等权的闭合帧）；比值小于 $4$ 时，沿同样的门序列是较轻的那一份胜出。
5. 与结论 4 合起来：$c<2^{-3/2}$ 时，几乎必然地，要么 $L_\infty\ne0$，态落到平谱的一叶，权重在胜出的那一份；要么 $L_\infty=0$。$L_\infty=0$ 确实会出现，而且有一整族。记 $\mathcal W$ 为负号个数为偶数的 $4\times4$ 带符号置换矩阵的全体，共 $192$ 个；它们恰是把三个顶点标架各自映回自身的带符号置换（带符号置换保持轴标架，负号个数为偶数的保持两个半整标架，为奇数的把这两个对调），所以每个门把 $\mathcal W$ 共轭回 $\mathcal W$。两份权重相等、$\tau_2=Q\tau_1Q^{\!\top}$（$Q\in\mathcal W$）时，对每一条门序列 $\kappa_n\equiv0$，$L_n\equiv0$：跟着换叶走，一拍之后第二份仍是第一份经 $GQG^{\!\top}\in\mathcal W$ 的共轭。这时两份权重永远相等，$c<2^{-3/2}$ 时几乎必然回到视界 $I_8/8$，而不是落到一叶。两份是极化相同的顶点族、两个顶点属于同一个顶点标架，是一个特例：$\mathcal W$ 在每个顶点标架的四条线上可迁，有 $Q\in\mathcal W$ 把一个顶点送到另一个。负号个数为奇数的带符号置换一般不行（除非 $\tau_1$ 另有对称，使它与某个 $\mathcal W$ 里的共轭给出同一个 $\tau_2$）：半整型的门把轴标架与一个半整标架对调，共轭之后的矩阵把轴标架送到半整标架，不再是带符号置换；例如两个顶点分属两个半整标架时，半整型的门恰把其中一个送到轴顶点，像的类型不同，权重之比随之改变。两个顶点属于不同的顶点标架时都是如此，这个例外不成立。这一族在权重方向上不稳定：两份的叶内态仍差一个 $\mathcal W$ 的共轭而权重不等时，$\kappa_n\equiv0$，$L_n=2^nL_0$，偏差逐拍翻倍。
6. 不分胜负只在至多可数个初始权重之比上发生。由第 1 条，$S=\sum_{j\ge0}\kappa_j/2^{j+1}$ 只由两份的叶内初态与门序列决定，与权重无关，$\lvert S\rvert\le\ln4$，而 $L_\infty=L_0+S$。固定两份的叶内初态：第一份胜出的概率是 $\Pr(S>-L_0)$，随 $L_0$ 单调不减，$L_0<-\ln4$ 时为零，$L_0>\ln4$ 时为一；$L_\infty=0$ 的概率是 $\Pr(S=-L_0)$，只在 $S$ 的分布的原子处为正，而原子至多可数个。所以除了至多可数个 $L_0$ 以外，几乎必然有一份拿走全部权重。第 5 条的例子里 $S\equiv0$，例外恰是 $L_0=0$。

证明。$\rho$ 是块对角的；$O=X\otimes G$ 把两块对调并各自共轭，$D_\eta$ 不产生跨叶块，平方也不产生。平方之后两块的迹正比于 $w_s^2\operatorname{Tr}\sigma_s^2$，取比值的对数即得递推；$\operatorname{Tr}\sigma_s=1$ 给出 $\operatorname{Tr}\sigma_s^2\ge\tfrac14$。$L_n/2^n=L_0+\sum_{j<n}\kappa_j/2^{j+1}$，级数绝对收敛；$L_\infty\ne0$ 时 $L_n=2^n\bigl(L_\infty-\sum_{j\ge n}\kappa_j/2^{j+1}\bigr)$，尾项不超过 $2^{-n}\ln4$。第 4 条：$\lvert L_0\rvert>\ln4\ge\bigl\lvert\sum_j\kappa_j/2^{j+1}\bigr\rvert$。取等的例子里，纯的一份在带符号置换的门下保持是轴顶点的纯态，去相干不动它，$\operatorname{Tr}\sigma^2=1$；平谱的一份是 $\tfrac14$；以较轻的一份为第一份，$\kappa_j\equiv\ln4$，于是 $L_{n+1}+\ln4=2(L_n+\ln4)$：比值恰为 $4$ 时 $L_n\equiv-\ln4$，小于 $4$ 时 $L_n\to+\infty$。第 5 条：带符号置换的共轭把对角元互相置换、把非对角元送到非对角元，所以与 $D_\eta$ 可交换；$Q'=GQG^{\!\top}$ 把每个顶点标架 $F$ 送到 $GQ(G^{-1}F)$，而 $G^{-1}F$ 是顶点标架、$Q$ 不动它，所以 $Q'$ 保持三个顶点标架，尤其保持轴标架，是 $\mathcal W$ 里的带符号置换。于是 $\sigma_2=Q'\sigma_1Q'^{\!\top}$，$\operatorname{Tr}\sigma_2^2=\operatorname{Tr}\sigma_1^2$，$\Theta$ 与正交共轭可交换，归纳即得。改变一个半整顶点的 $k$ 个坐标的符号，负号个数的奇偶随 $k$ 的奇偶而变，置换坐标不改变它，这给出 $\mathcal W$ 的刻画。第 6 条：$\kappa_j$ 只依赖于当拍之前两份归一的叶内态与当拍的门，而这两个态的演化与权重无关（第 1 条）；一个概率分布至多有可数个原子。

**结论 8（手工推导）：带跨叶相干时两叶怎样分胜负。** 设 $\rho$ 是任意的八维态，对角块 $A,D$，跨叶块 $B$。跟着换叶走，称起初是 $A$ 的那一块为第一份，$D$ 为第二份。设 $\operatorname{Tr}A>0$，记

$$
u=\frac{\operatorname{Tr}D}{\lambda_{\max}(A)},\qquad \alpha=\frac{4c}{1+3c},\qquad \vartheta=\frac{4c^2}{1+3c^2}.
$$

一拍之后（跟着换叶），两份的块分别正比于（同一个归一因子）

$$
\sigma_A^2+c^2B'B'^{\!\top},\qquad \sigma_D^2+c^2B'^{\!\top}B',\qquad \sigma_A=D_\eta(GAG^{\!\top}),\quad \sigma_D=D_\eta(GDG^{\!\top}),\quad B'=GBG^{\!\top}.
$$

记 $x=\operatorname{Tr}\sigma_A^2$，$y=\operatorname{Tr}\sigma_D^2$，$\Delta=c^2\operatorname{Tr}(BB^{\!\top})$。一拍之后第一份与第二份的权重之比是 $R'=(x+\Delta)/(y+\Delta)$；$x/y$ 是把跨叶块抹去后同一拍给出的比值（结论 7 里的 $e^{2L_n+\kappa_n}$），记 $t=\sqrt{x/y}$。

1. 相干只把领先往回拉，至多拉回一半。$0\le\Delta\le\vartheta\sqrt{xy}$；$t\ge1$ 时

   $$
   \frac{t\,(t+\vartheta)}{1+\vartheta t}\ \le\ R'\ \le\ t^2 ,
   $$

   $t\le1$ 时对称（两份对调）。所以一拍之后谁更重与没有相干时相同；领先的对数从 $\ln t^2$ 往回拉，但不低于 $\ln t+\ln\dfrac{t+\vartheta}{1+\vartheta t}\ge\tfrac12\ln t^2$。右端在没有跨叶块时取到（结论 7）。左端在整个态是纯态 $\psi=(v,w)$（$A=vv^{\!\top}$，$D=ww^{\!\top}$，$B=vw^{\!\top}$）、门把 $v$、$w$ 都送到半整顶点方向时取到，例如 $v$、$w$ 沿两个轴顶点、门是半整型的：这时 $x=\tfrac14(1+3c^2)\lvert v\rvert^4$，$y=\tfrac14(1+3c^2)\lvert w\rvert^4$，$\Delta=c^2\lvert v\rvert^2\lvert w\rvert^2=\vartheta\sqrt{xy}$。$c=1$ 时 $\vartheta=1$，左端是 $t$：领先的对数可以完全不增长，纯态正是如此。这是一拍的说法；多拍之后有无相干的两种情形的 $A,D$ 已经不同，不能逐拍比较。
2. 一拍的不等式。$0<c\le1$ 时，对每一个 $\operatorname{Tr}A>0$ 的态、每一个门，

   $$
   u'\le\alpha^2u+\frac{16}{(1+3c)^2}\,u^2 .
   $$

   $\alpha^2$ 不能换成更小的数：整个态是纯态 $\psi=(v,w)$、门把 $v$ 送到半整顶点方向、把 $w$ 送到轴顶点方向时，$u=\lvert w\rvert^2/\lvert v\rvert^2$，而

   $$
   u'=\frac{u^2+c^2u}{\tfrac1{16}(1+3c)^2+c^2u},
   $$

   $u\to0$ 时 $u'/u\to\alpha^2$。第一份在平谱上（$A$ 正比于 $I_4$）时 $\lambda_{\max}(\sigma_A)=\lambda_{\max}(A)$，界改进为 $u'\le c^2u+u^2$：平谱的一叶附近是 $c^2$ 而不是 $\alpha^2$，与结论 3 里跨叶的相干每拍乘以 $c$ 一致；$\alpha^2$ 是对一切态的界。
3. 领先足够多必胜，有两个充分条件。
   - 记 $u_*=\tfrac1{16}(1-c)(1+7c)$。若 $u_0<u_*$，则 $\theta=\alpha^2+16u_0/(1+3c)^2<1$，且对每一条门序列 $u_n\le\theta^nu_0$；第二份的权重不超过 $u_n$，跨叶块满足 $\operatorname{Tr}(B_nB_n^{\!\top})\le u_n$，都按几何级数消失。用权重说，$\operatorname{Tr}A/\operatorname{Tr}D>64/\bigl((1-c)(1+7c)\bigr)$ 就够。
   - $c<1/\sqrt5$ 时，权重之比大于 $4(1+c^2)/(1-5c^2)$ 的一份对每一条门序列都胜出：权重之比逐拍增大，至少按几何级数增长，较轻一份的权重随之按几何级数消失。$c=0$ 时它就是结论 7 的 $4$。

   $c$ 较小时第二个条件更好，两者约在 $c\approx0.41$ 处相等；$c\ge1/\sqrt5$ 时第二个不给结论。$c=0$ 时第二个恰是最好的常数 $4$（结论 7 第 4 条取等的例子）；$c>0$ 时最好的常数没有求出。$c=1$ 时 $u_*=0$，而且确实没有任何有限的领先能保证胜出：$D_\eta$ 是恒等，纯态在 $\Theta$ 下不变，每拍只是换叶加正交共轭，两份权重之比永远不变。

   另一端，领先不够的态里确实有对每一条门序列都永远分不出胜负的。设 $Q\in\mathcal W$（结论 7 第 5 条），$U_Q=\bigl(\begin{smallmatrix}0&Q^{\top}\\Q&0\end{smallmatrix}\bigr)$，$\rho$ 在 $U_Q$ 的共轭下不变，即 $D=QAQ^{\!\top}$ 且 $QB$ 对称。$O\,U_Q\,O^{\!\top}=U_{Q'}$，$Q'=GQ^{\!\top}G^{\!\top}\in\mathcal W$；$U_{Q'}$ 是八个坐标上的带符号置换，它的共轭与 $D_\eta$、$\Theta$ 可交换，所以一拍之后的态在 $U_{Q'}$ 的共轭下不变，两叶权重永远相等。这时 $u_0=\operatorname{Tr}A/\lambda_{\max}(A)\ge1$。正文的两叶首坐标等幅同相的纯态（$Q=I$）就是一例；没有跨叶块时，这就是结论 7 第 5 条的族。
4. 分界以下的归宿。$0<c<2^{-3/2}$ 时，$u_0<u_*$ 的任何态几乎必然落到平谱的一叶：第二份的权重（对每一条门序列）趋于零，第一份的叶内态几乎必然趋于 $I_4/4$。由第 3 条的第二个条件，权重之比大于 $4(1+c^2)/(1-5c^2)$ 的态也是如此。于是结论 4 第 1 条不只对单叶的态成立（它们在八维态空间里是一个低维的子集），而对它们的一个邻域成立。

证明。第 1 条：$R=D_\eta(O\rho O^{\!\top})$ 的两个对角块是 $\sigma_D,\sigma_A$（换了位置），跨叶块是 $cB'^{\!\top}$ 与它的转置：跨叶块的每个元都是八维矩阵的非对角元，$D_\eta$ 把它整个乘以 $c$。$R^2$ 的两个对角块就是上面两式，$\operatorname{Tr}(B'B'^{\!\top})=\operatorname{Tr}(B'^{\!\top}B')=\operatorname{Tr}(BB^{\!\top})$。记 $M=GAG^{\!\top}$，$\sigma_A=cM+(1-c)\operatorname{diag}M$，所以 $x=c^2\operatorname{Tr}M^2+(1-c^2)\sum_iM_{ii}^2$；$\sum_iM_{ii}^2\ge\tfrac14(\operatorname{Tr}M)^2\ge\tfrac14\operatorname{Tr}M^2$，得 $x\ge\tfrac14(1+3c^2)\operatorname{Tr}A^2$，$y$ 同理。$\rho\ge0$ 推出 $B=A^{1/2}KD^{1/2}$，$\lVert K\rVert\le1$（$A,D$ 正定时取 $K=A^{-1/2}BD^{-1/2}$，$\rho\ge0$ 等价于 $\bigl(\begin{smallmatrix}I&K\\K^{\top}&I\end{smallmatrix}\bigr)\ge0$，即 $\lVert K\rVert\le1$；一般情形取极限）。于是 $\operatorname{Tr}(BB^{\!\top})=\operatorname{Tr}(A\,KDK^{\!\top})\le\sqrt{\operatorname{Tr}A^2\operatorname{Tr}(KDK^{\!\top})^2}\le\sqrt{\operatorname{Tr}A^2\operatorname{Tr}D^2}$（$KDK^{\!\top}$ 的非零本征值是 $D^{1/2}K^{\!\top}KD^{1/2}\le D$ 的本征值），合起来 $\Delta\le\vartheta\sqrt{xy}$。$x\ge y$ 时 $(x+\Delta)/(y+\Delta)$ 对 $\Delta$ 递减，代入 $\Delta=\vartheta\sqrt{xy}=\vartheta ty$ 得左端；$(t+\vartheta)/(1+\vartheta t)\ge1$（$t\ge1$，$\vartheta\le1$）。取等的例子直接代入：$D_\eta(hh^{\!\top})=c\,hh^{\!\top}+\tfrac{1-c}4I_4$ 对半整顶点 $h$ 成立，其平方的迹是 $c^2+\tfrac14(1-c^2)$。

第 2 条，三步。由 $B=A^{1/2}KD^{1/2}$，$\operatorname{Tr}(B^{\!\top}B)\le\lambda_{\max}(A)\operatorname{Tr}D$；又 $\operatorname{Tr}\sigma_D^2\le(\operatorname{Tr}\sigma_D)^2=(\operatorname{Tr}D)^2$。于是第二份的新的迹不超过 $(\operatorname{Tr}D)^2+c^2\lambda_{\max}(A)\operatorname{Tr}D$。其次 $\lambda_{\max}(\sigma_A)\ge\tfrac14(1+3c)\lambda_{\max}(A)$：记 $\lambda=\lambda_{\max}(M)=\lambda_{\max}(A)$，$v$ 是 $M$ 的单位本征向量，$v^{\!\top}\sigma_Av=c\lambda+(1-c)\sum_iv_i^2M_{ii}$，而 $M\ge\lambda vv^{\!\top}$ 给出 $M_{ii}\ge\lambda v_i^2$，$\sum_iv_i^4\ge\tfrac14$。最后，第一份的新块的最大本征值不小于 $\lambda_{\max}(\sigma_A)^2$。相除即得；$A$ 正比于 $I_4$ 时 $\sigma_A=A$，第二步换成等式。例子：$v$ 被送到 $\lvert v\rvert h$（$h$ 是半整顶点），$h$ 是 $D_\eta(hh^{\!\top})$ 的最大本征值 $\tfrac14(1+3c)$ 的本征向量，也是第一份新块的最大本征向量，其本征值是 $\tfrac1{16}(1+3c)^2\lvert v\rvert^4+c^2\lvert v\rvert^2\lvert w\rvert^2$；$w$ 被送到 $\lvert w\rvert e$（$e$ 是轴顶点），$D_\eta$ 不动 $ee^{\!\top}$，第二份新块的迹是 $\lvert w\rvert^4+c^2\lvert v\rvert^2\lvert w\rvert^2$。

第 3 条：$u_0<u_*$ 等价于 $\theta<1$，因为 $(1+3c)^2-16c^2=(1-c)(1+7c)$；由第 2 条归纳，$u_{n+1}\le u_n(\alpha^2+16u_n/(1+3c)^2)\le\theta u_n$。归一的态有 $\operatorname{Tr}D_n\le u_n\lambda_{\max}(A_n)\le u_n$，$\operatorname{Tr}(B_nB_n^{\!\top})\le\lambda_{\max}(A_n)\operatorname{Tr}D_n\le u_n$；$\lambda_{\max}(A)\ge\tfrac14\operatorname{Tr}A$ 给出权重的说法。第二个条件：记一拍之前的权重之比为 $r$（第一份较重），归一后的叶内态的纯度在 $[\tfrac14,1]$ 里，所以 $x/y\ge r^2/4$，$t\ge r/2$。$h(t)=t(t+\vartheta)/(1+\vartheta t)$ 递增（导数的分子是 $2t+\vartheta+\vartheta t^2$），所以 $r>4$ 时 $R'\ge h(r/2)$。$h(r/2)>r$ 等价于 $r(\tfrac12-\vartheta)>2-\vartheta$；$\vartheta<\tfrac12$ 等价于 $5c^2<1$，这时它就是 $r>4(1+c^2)/(1-5c^2)$。又 $h(r/2)/r=(\tfrac r2+\vartheta)/(2+\vartheta r)$ 对 $r$ 递增（导数的分子是 $1-\vartheta^2$），所以比值每拍至少乘以第一拍的这个大于一的因子。$r>4/u_*$ 之后用第一个条件。

第 4 条，$0<c<2^{-3/2}$，沿用结论 4 第 1 条证明的三步，改动如下。

随动坐标对整个八维态成立：两个对角块与跨叶块都用 $\Gamma_n$ 共轭（并跟着换叶），一拍是 $\Theta\circ\mathbb E_{a_n}$，$\mathbb E_a$ 在两个对角块上是 $E_a$，把跨叶块乘以 $c$；所以八维的过程由同一条行的链驱动，$u$、两份的权重与跨叶块的范数在随动坐标里不变。第一份归一的叶内态 $\tau=A/\operatorname{Tr}A$ 的九个系数，一拍是 $\zeta'=(T\zeta'_0+e)/(T+\varepsilon)$：$\zeta'_0$ 是没有跨叶块时 $\tau$ 的一拍，$T=\operatorname{Tr}\bigl(E_a(\tau)\bigr)^2\ge\tfrac14$，$\varepsilon=c^2\operatorname{Tr}(BB^{\!\top})/(\operatorname{Tr}A)^2\le c^2u$（第 2 条的证明里 $\operatorname{Tr}(BB^{\!\top})\le\lambda_{\max}(A)^2u$），$e_{b,k}$ 是 $c^2\operatorname{Tr}(B'B'^{\!\top}P_{b,k})/(\operatorname{Tr}A)^2$，$\lvert e_{b,k}\rvert\le\varepsilon$（$P_{b,k}$ 的本征值是 $\pm1$）。所以 $\lvert\zeta'_{b,k}\rvert\le(T\lvert\zeta'_{0,b,k}\rvert+\varepsilon)/(T+\varepsilon)\le\lvert\zeta'_{0,b,k}\rvert+\varepsilon/T\le\lvert\zeta'_{0,b,k}\rvert+4c^2u$。

(i) 局部。沿用记号 $v_{b,k}$、$h_{b,k}$、$H_n$、$\beta_n$、$\bar\beta$，上式给出 $h_{b,k}(n+1)\le h_{b,k}(n)+H_n^2\beta_n+4c^2u_n/\Pi_b(n+1)$。取 $\theta_1=\tfrac12(\alpha^2+2c^{2/3})$。$\alpha^2<2c^{2/3}=e^{\Lambda}$ 对一切 $0<c\le1$ 成立（$8c^{4/3}\le8c<(1+3c)^2$，因为 $9c^2-2c+1>0$），而 $c<2^{-3/2}$ 时 $e^{\Lambda}<1$，所以 $\alpha^2<\theta_1<e^\Lambda<1$。取 $u_1\in(0,u_*)$ 使 $\alpha^2+16u_1/(1+3c)^2\le\theta_1$；$u_0\le u_1$ 时 $u_n\le\theta_1^nu_0$。由强大数律，$\tilde\beta=\sum_n\theta_1^n\max_b\Pi_b(n+1)^{-1}<\infty$ 几乎必然（各项像 $(\theta_1e^{-\Lambda})^n$）。令 $\tilde H_0=H_0+4c^2u_0\tilde\beta$；$4\tilde H_0\bar\beta\le1$ 时同样的归纳给出 $H_n\le2\tilde H_0$，于是 $v_{b,k}(n)\le2\tilde H_0\Pi_b(n)\to0$，又 $u_n\to0$。$(\bar\beta,\tilde\beta)$ 的分布与起始的行无关，两者几乎必然有限，取 $\beta_*$ 使 $\Pr(\bar\beta\le\beta_*,\ \tilde\beta\le\beta_*)\ge\tfrac12$。称 $\max\lvert\zeta\rvert\le1/(8\beta_*)$、$u\le\min\{u_1,\,1/(32c^2\beta_*^2)\}$ 的态组成好的集合：从它出发，在 $\bar\beta,\tilde\beta\le\beta_*$ 的事件上 $\tilde H_0\le1/(4\beta_*)$，所以以不小于 $\tfrac12$ 的概率落定。

(ii) 整体。$u_n\le\theta^nu_0$ 确定性地趋于零，所以对任给的 $\delta>0$，从某个确定的拍 $n_1$ 起 $\operatorname{Tr}D\le u\le\delta$。权重全在第一份的态（单叶的态）组成紧集 $\mathcal K$。对每个 $\nu\in\mathcal K$，结论 4 的 (ii) 给出一条有限的行序列，把 $\nu$ 送到 $\max\lvert\zeta\rvert<1/(8\beta_*)$ 的单叶的态。八维态空间是紧的，每一拍在它上面连续（$\operatorname{Tr}R^2\ge\tfrac18$），$\zeta$ 在 $\operatorname{Tr}A\ge\tfrac12$ 处连续，所以这条序列把 $\nu$ 在八维态空间里的一个开邻域也送进 $\max\lvert\zeta\rvert<1/(8\beta_*)$；有限个这样的邻域盖住 $\mathcal K$。紧集 $\{\operatorname{Tr}D\le\delta\}$ 随 $\delta\downarrow0$ 递减到 $\mathcal K$（$\operatorname{Tr}D=0$ 推出 $B=0$），所以 $\delta$ 足够小时它落在这有限个邻域的并里；取 $\delta\le\min\{u_1,1/(32c^2\beta_*^2)\}$。$u$ 沿途不增，所以走完相应的序列之后态在好的集合里。

(iii) 对 $n\ge n_1$，给定此前的历史，落定的条件概率不小于 $\gamma/2$（$\gamma$ 是这有限条序列的概率的公共下界）；由莱维零一律，落定的概率是一。权重之比大于 $4(1+c^2)/(1-5c^2)$ 的态在确定的有限拍之后满足 $u<u_*$（第 3 条），从那一拍起用上面的论证。

**几个强度放在一起。** $\eta=\tfrac12$：两叶之间的跨叶相干（丢掉标签）；$\eta_c(4)\approx0.536$：不施门时叶内四个槽的等幅块；$\eta_c(8)\approx0.602$：不分叶的八个槽；$1-2^{-3/2}\approx0.646$：保留标签时叶内的分界。保留标签时，顶点族的极化有三段：$\eta\le\eta_c(4)$ 时它有一个正的下界，恰是不施门的四槽闭合帧的极化；$\eta_c(4)<\eta\le1-2^{-3/2}$ 时下界消失，但极化不死，在零与一之间反复；$\eta>1-2^{-3/2}$ 时一切单叶的态都几乎必然落到平谱的一叶。分界最大：当拍的行不断更换，每一行的系数只在当拍时乘 $2$，其余时候乘 $2c$，三拍里平均只有一拍不受去相干。

## 只留一半标签

**第三种接法（`MODEL`）。** 观察者知道每一步的 $u$、不知道 $v$（“只留 $u$”）：$u$ 每拍独立均匀地抽取，一拍是

$$
\rho\ \longmapsto\ \Theta\Bigl(D_\eta\Bigl(\tfrac18\sum_{v\in S}O_{u,v}\,\rho\,O_{u,v}^{\!\top}\Bigr)\Bigr).
$$

“只留 $v$”与它对称：$u$ 与 $v$、左乘与右乘互换，下面的结论照样成立。

**结论 9（手工推导）：只留一半，与丢掉标签归宿相同。** $L_a$、$R_a$ 同九个矩阵的方阵第 4 条。只留 $u$ 时，令 $b=\sum_{e\in\{1,i,j,k\}}\tfrac14\operatorname{Tr}(L_e^{\!\top}B)\,e$，即跨叶块在左乘矩阵上的分量；它是一个四元数，有四个参数，不只是迹，$\operatorname{Re}b=\tfrac14\operatorname{Tr}B=g/4$。沿用 $s=2a-1$、$x=2g$，再记 $y=8\lvert\operatorname{Im}b\rvert$，于是 $x^2+y^2=64\lvert b\rvert^2$，半正定给出 $s^2+x^2+y^2\le1$。

1. 对 $v$ 平均一次，两个对角块就成为标量块 $\tfrac14\operatorname{Tr}(\cdot)\,I_4$，九个系数全部为零；跨叶块只剩一个右乘型的块 $R_\beta$，四元数 $\beta$ 与 $b$ 的模相同、实部相同。所以结论 1 的门平均里，只对 $v$ 平均就已经把叶内的结构抹掉了。
2. 第一拍之后

   $$
   (s_1,x_1)=\frac{(-2s,\;2cx)}{1+s^2+c^2x^2+c^2y^2},
   $$

   与当拍的 $u$ 无关；与结论 1 相比只是分母多了 $c^2y^2$，$s_1/x_1$ 与丢掉标签时相同。跨叶块里另有一个右乘型的纯虚部分，随 $u$ 而变。
3. 从第二拍起，一拍与结论 1 的一拍逐拍相同：$\rho_{n+1}=\bar{\mathcal T}(\rho_n)$ 对 $n\ge1$ 成立，轨道是结论 2 从 $(s_1,x_1)$ 出发的轨道。
4. 所以归宿作为 $(s_0,x_0)$ 的函数与丢掉标签时完全相同：$(s_1,x_1)$ 是丢掉标签时的第一拍乘以 $(1+s^2+c^2x^2)/(1+s^2+c^2x^2+c^2y^2)\in(0,1]$，$s$、$x$ 是否为零、符号如何、$\eta=0$ 时的方向都与丢掉标签时相同，而结论 2 的分类只看这些。
5. 乘积型的读法。设读法把 $S\times S$ 分成若干格 $F_u\times F_v$，每拍只告诉观察者门落在哪一格，在格内平均。把叶内态在九个 $L_aR_{a'}$ 上的系数按“行是左指标 $a$、列是右指标 $a'$”排成 $3\times3$ 矩阵 $\zeta^{LR}$（这不是方阵的排法），记 $\bar r(F)$ 为 $F$ 里的元素在 $\{i,j,k\}$ 上的三维转动的平均。格内平均把 $\zeta^{LR}$ 换成 $-\bigl(\bar r(F_u)\,\zeta^{LR}\,\bar r(F_v)^{\!\top}\bigr)^{\!\top}\operatorname{diag}(-1,1,1)$，转置与符号来自 $J$ 的左右对调。$S$ 的八个转动按轮换的方向分成两组各四个，每组是克莱因四元群（恒等与绕三条坐标轴的三个半周转动）的一个陪集，组内之和为零。所以，若每一格的 $F_v$ 都是一组或整个 $S$，第 1 至 4 条照样成立，只是 $\beta$ 的虚部按 $\bar r(F_u)$ 缩短，$y$ 换成 $8\lvert\bar r(F_u)\operatorname{Im}b\rvert$，随当拍的格而变；每一格的 $F_u$ 都是一组或整个 $S$ 时对称。哪怕只丢掉 $v$（或 $u$）在组内是哪一个这两位，叶内的结构也在第一拍被抹掉：保留标签一节的方阵、马尔可夫链与分界 $2^{-3/2}$，都离不开两半标签的组内信息。

证明。$O_{u,v}=X\otimes(J\,L_uR_{\bar v})$。十六个矩阵 $I$、$L_a$、$R_{a'}$、$L_aR_{a'}$（$a,a'\in\{i,j,k\}$）在迹内积下两两正交，范数的平方都是 $4$，张成全部 $4\times4$ 实矩阵（$1+3+3+9$）；$L_a$、$R_{a'}$ 反对称且互相交换，$L_aR_{a'}$ 对称，所以实对称矩阵恰由 $I$ 与九个 $L_aR_{a'}$ 张成。$R_{\bar v}(\cdot)R_{\bar v}^{\!\top}$ 不动 $I$ 与 $L_a$，把 $R_{a'}$ 换成 $R_{va'\bar v}$；$S$ 的八个转动之和为零（第 5 条的两组各自为零），所以对 $v$ 平均保留 $I$ 与 $L_a$ 两项，抹掉 $R_{a'}$ 与 $L_aR_{a'}$ 两项。对角块对称，平均后只剩 $\tfrac14\operatorname{Tr}(\cdot)I_4$，$L_u$ 与 $J$ 的共轭保持它。换叶之后右上的跨叶块是 $GB^{\!\top}G^{\!\top}$；$B^{\!\top}$ 的左乘分量是 $L_{\bar b}$，平均后经 $L_u$ 共轭成 $L_{u\bar b\bar u}$，再由方阵第 4 条的 $JL_xJ^{\!\top}=R_{\bar i\bar xi}$ 成为 $R_\beta$，$\beta=\bar i\,ub\bar u\,i$，模与实部同 $b$。平均之后的态是 $\bigl(\begin{smallmatrix}\frac{1-a}4I_4&R_\beta\\R_\beta^{\top}&\frac a4I_4\end{smallmatrix}\bigr)$，仍是态，而 $R_\beta$ 是 $\lvert b\rvert$ 乘以一个正交矩阵，所以半正定等价于 $\lvert b\rvert^2\le a(1-a)/16$，即 $x^2+y^2\le4a(1-a)=1-s^2$。$D_\eta$ 不动标量块，把跨叶块乘以 $c$。平方时 $R_\beta R_\beta^{\!\top}=\lvert b\rvert^2I_4$，两个对角块是 $\bigl(\tfrac{(1-a)^2}{16}+c^2\lvert b\rvert^2\bigr)I_4$ 与 $\bigl(\tfrac{a^2}{16}+c^2\lvert b\rvert^2\bigr)I_4$，跨叶块是 $\tfrac c4R_\beta$；迹是 $\tfrac18(1+s^2+c^2x^2+c^2y^2)$，两个对角块的迹之差是 $-\tfrac s4$，跨叶块的迹是 $c\operatorname{Re}b=\tfrac{cg}4$，归一即得第 2 条。第 3 条：$\rho_1$ 的对角块是标量块，跨叶块是右乘型；下一拍里它的转置也是右乘型，$R_{\bar v}R_\gamma R_{\bar v}^{\!\top}=R_{v\gamma\bar v}$ 对 $v$ 平均只剩实部，那个纯虚部分在这次平均里消失，不再进入任何量。于是对 $v$ 的平均已与对全部 $64$ 个门的平均相同，$\rho_2=\bar{\mathcal T}(\rho_1)$，此后态在 $M\otimes I_4/4$ 这一族里，门标签不起作用。第 4 条直接比较两个式子。第 5 条：$L_uR_{\bar v}\,L_aR_{a'}\,(L_uR_{\bar v})^{\!\top}=L_{ua\bar u}R_{va'\bar v}$，格是乘积，两半分别平均，得 $\bar r(F_u)\,\zeta^{LR}\,\bar r(F_v)^{\!\top}$；$JL_aR_{a'}J^{\!\top}=(JL_aJ^{\!\top})(JR_{a'}J^{\!\top})$ 用方阵第 4 条的符号。克莱因四元群的三个半周转动是 $\operatorname{diag}(1,-1,-1)$ 等，四个之和为零，陪集 $gV$ 之和是 $g$ 乘以零。$\bar r(F_v)=0$ 时，对角块与跨叶块里带右指标的部分都被抹掉，跨叶块的左乘部分是 $L$ 共轭下的平均，纯虚部分乘以 $\bar r(F_u)$，以下与只留 $u$ 时逐字相同；下一拍的 $\bar r(F_v)=0$ 又把右乘型的跨叶块抹到只剩实部。

## 一般的初态（`NUM`）

下面是浮点检验。“落定”指 $\max_i\lvert\lambda_i-\tfrac14\rvert<10^{-10}$，迭代按 $\delta=\lambda-\tfrac14$ 或九个系数的形式做，以免舍入误差停在 $10^{-16}$ 附近，也免得当拍那一行方向上的舍入误差每拍翻倍。

- 根标架上对角的一般的态（本征值取狄利克雷分布，四个两两不同）落定要多久，只迭代本征值与标号的配对：越靠近分界越慢。$c=0.30$ 的 $8$ 个样本在 $270$ 到 $490$ 拍之间落定；$c=0.32$ 的 $16$ 个在 $964$ 到 $22348$ 拍之间；$c=0.33$ 的 $5$ 个里 $4$ 个在 $6.0\times10^4$ 到 $1.6\times10^6$ 拍之间落定，$1$ 个在三百万拍内没有落定；$c=0.345$ 的 $5$ 个在三百万拍内都没有落定。它们几乎必然落定（结论 4）；慢的原因见结论 6 后的解释。
- 随机取的叶内 $4\times4$ 初态（权重在一叶）：$c=0.4$、$0.5$ 各 $12$ 个样本，四千拍后离每个样本最近的标架都是某个根标架，即系数集中到方阵的一列上；在那个标架上的非对角部分与偏离平谱之比，大多数拍里在舍入误差的量级，间歇地被放大到 $10^{-3}$ 左右后又回落（$c=0.4$ 时另取 $4$ 个样本迭代两万拍，这个比低于 $10^{-6}$ 的拍占 $93\%$ 到 $98\%$）。在分界以上，根标架也吸引随机的初态，只是要更长的迭代。判据取“到那一拍为止的最后一千拍里，系数平方和落在方阵的某一条线（一行或一列）之外的份额一直低于 $10^{-6}$”。$c=0.6$ 的 $12$ 个样本两万拍时都贴近某个根标架（这个份额在舍入误差的量级），四千拍时只有 $8$ 个；$c=0.8$ 的 $12$ 个两万拍时有 $10$ 个、六万拍时全部如此，四千拍还不够；$c=0.9$ 的 $12$ 个六万拍时有 $6$ 个贴近某个根标架，其余没有贴近任何标架，其中 $2$ 个两万拍时贴近某个顶点标架（份额低于 $10^{-8}$），六万拍时份额已回升到 $10^{-5}$ 以上。$c<2^{-3/2}$ 时这些态最终落定（结论 4），所以这条观察只对 $c\ge2^{-3/2}$ 有意义。
- 随机取的八维初态（两叶都有权重，带跨叶相干）：$c=0.3,\ 0.5,\ 0.625,\ 0.8,\ 0.95$ 各 $8$ 个样本，三千拍后较轻一叶的权重都低于 $10^{-64}$，权重落到单独一叶；领先足够多之后的部分已由结论 8 证明。
- 横向李雅普诺夫指数：在随动坐标里按转移概率抽取当拍的行，底轨道取根标架或顶点标架上本征值服从狄利克雷分布的态（根标架上取在正区里），横向的 $6\times6$ 雅可比矩阵的乘积用 QR 分解，每个 $c$ 各四次独立运行，每次二十万拍。最大的一个指数，根标架上 $c=0.36,\ 0.45,\ 0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9$ 时是 $-0.096,\ -0.061,\ -0.046,\ -0.024,\ -0.011,\ -0.0040,\ -0.0007$，四次运行的标准差从 $0.001$ 降到 $6\times10^{-5}$，与上面乘子的对数的时间平均一致（QR 给出的最大指数是三个相等的指数的有限时间估计里最大的一个，略偏高）。直接算三行较大乘子的对数的时间平均（每次一百万拍）：$c=0.5$ 时八次运行里每一行都在 $-0.0486$ 与 $-0.0462$ 之间，三行之和是 $-0.1426\pm0.0002$；三行之和在 $c=2^{-3/2},\ 0.36,\ 0.6,\ 0.8,\ 0.9,\ 0.95$ 时是 $-0.302,\ -0.295,\ -0.0747,\ -0.0132,\ -0.0029,\ -0.0007$。$c>2^{-3/2}$ 的这些运行里每一拍都是远拍，结论 6 的份额下界很松。顶点标架上最大的一个指数是 $+0.051,\ +0.064,\ +0.047,\ +0.025,\ +0.012,\ +0.0037,\ +0.0012$，标准差从 $0.003$ 降到 $9\times10^{-5}$。
- 分界处的顶点族（结论 5 第 4 条）：$p$ 会低到任何浮点下界以下再回来，直接迭代 $p$ 会被误判为落定，所以在对数域里迭代 $\ln p$。四条轨道各三百万拍，$\ln p$ 最低到 $-940$ 至 $-1722$，其间仍反复回到 $p>\tfrac13$。
- 结论 4 第 3 条的旁证：$c=0.4,\ 0.6,\ 0.9$ 各 $6$ 个随机的单叶初态，第两万到四万拍之间，最大本征值在 $c=0.4$ 时于 $0.38$–$0.43$ 与 $0.79$–$0.80$ 之间来回，在 $c=0.6$ 时于 $0.873$ 与 $0.937$ 之间来回，在 $c=0.9$ 时的变动幅度是 $3\times10^{-4}$ 到 $3\times10^{-3}$，没有一个收敛。
- 结论 3 的指数：九维随机乘积（每拍投影掉迹，否则舍入误差里的迹分量按 $2^n$ 增长），二十万拍的估计在 $c=0.2,\ 0.5,\ 0.8$ 是 $-0.3766,\ 0.2311,\ 0.5447$，$\ln2+\tfrac23\ln c$ 是 $-0.3798,\ 0.2310,\ 0.5444$。
- 只留一半标签（结论 9）：$c=0,\ 0.2,\ 0.5,\ 2^{-1/2},\ 0.9,\ 1$ 各 $200$ 个随机的八维初态（一半是纯态），只留 $u$，第一拍的式子误差不超过 $9\times10^{-16}$，$s^2+x^2+y^2-1$ 不超过 $7\times10^{-16}$（纯态取等），第二到第六拍与丢掉标签的一拍逐元之差不超过 $5\times10^{-16}$。只留 $v$、$F_u$ 取一组而 $v$ 全留、$F_v$ 取一组而 $u$ 全留各 $100$ 个样本，$F_v$ 取一组而 $F_u$ 随机分组 $200$ 个样本，误差都不超过 $9\times10^{-16}$。
- 永远分不出胜负的族（结论 7 第 5 条与结论 8 第 3 条）：$c=0.3,\ 0.7,\ 0.95$，$Q$ 在 $\mathcal W$ 里随机取，有无跨叶相干各 $40$ 个样本，二十拍内两叶权重之差不超过 $2\times10^{-10}$，$D=QAQ^{\!\top}$ 与 $QB$ 的对称性按 $Q\mapsto GQ^{\!\top}G^{\!\top}$ 逐拍保持到同样的精度。这些态在权重方向上不稳定，没有相干时舍入误差每拍翻倍，所以浮点检验只能做到二十拍左右。$Q$ 取负号个数为奇数的带符号置换、没有跨叶块时，三拍之内两叶权重之差的最大值在这三个 $c$ 上是 $0.96,\ 0.62,\ 0.12$。从 $10^{-9}$ 的权重偏差出发，十五拍里每拍的几何平均倍率没有相干时是 $2$；带相干时 $40$ 个样本的中位数在 $c=0.3,\ 0.5,\ 0.7,\ 0.9$ 是 $2.00,\ 1.75,\ 1.34,\ 1.15$，$c$ 接近一时远小于 $2$。丢掉标签时，闭合帧处权重方向的乘子是 $-1/c$（结论 2 第 3 条）。

## 尚未证明的部分

- $c=2^{-3/2}$ 时，根标架正区与顶点族以外的单叶的态是趋于平谱，还是本征值不收敛（由结论 4 第 3 条，几乎必然二者必居其一），没有判定。
- $c>2^{-3/2}$ 时长时间的分布：根标架是否几乎必然吸引随机的单叶的态，没有证明（已有的是正区里三行较大的横向乘子之积按指数衰减，以及浮点检验；每一行各自的指数为负没有证明）；顶点标架的横向不稳定只有浮点检验；顶点族极化的平稳分布没有封闭式。
- 带跨叶相干、领先不够（$u_0\ge u_*$，且不满足结论 8 第 3 条的第二个条件）的态谁胜出没有证明，只有一拍的夹逼与浮点检验，最好的领先常数没有求出；$c>2^{-3/2}$ 时带相干的态是否几乎必然不趋于平谱，没有证明；没有跨叶相干时，已知不分胜负的初始权重之比至多可数个（结论 7 第 6 条），但不分胜负的态（有无跨叶相干）是否只有结论 7 第 5 条与结论 8 第 3 条里那些对称的族，没有证明。
- 只留一半标签的读法，以及一半标签的每一格都是一组或整个 $S$ 的乘积型读法，已经归结为丢掉标签（结论 9）；其余的部分读法（不满足这一条件的乘积型，例如两半都只读到组内的部分信息（格是组的真子集而不是单点）、或一些格只在 $u$ 上取整组而另一些格只在 $v$ 上取整组，以及不是乘积型的分组）没有讨论。

[推导与复核记录](https://github.com/the-omega-institute/trureturing-books/issues/7381)
