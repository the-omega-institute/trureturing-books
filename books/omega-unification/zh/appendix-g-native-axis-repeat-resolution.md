# 原生轴的相位分辨率与首次重复

`MODEL / ARGUED` 同一个相位制备的两条记录能相差多少？细时钟每次更新都换轴，粗时钟每两次更新读出一次射影乘积。两个连续的回返决策恰好使粗时钟重复上一轴。我们给出重复概率的精确范围，并在每个整数分辨率尺度上求出两条完整记录的最坏总变差。到首次重复通常出现的时间尺度，能保留多少重复信号取决于此前积累的相位信息。

## 相位制备

沿用[原生轴时钟](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks)。取 $0<r<1$、$s=1-r$、$m\ge2$，记 $n=m-2$。把圆周分成六个等长半开格，按字典序选择有序的不同初始轴对 $(a,b)$。每次决策把当前格左侧比例 $r$ 分给回返 $R$，即使用前两位的轴，右侧比例 $s$ 分给切换 $S$，即使用第三轴。$d$ 次决策中有 $j$ 次回返的词占据长度 $r^j s^{d-j}/6$ 的区间。

记各轴为 $A_i$，射影坐标射线的乘积为 $C_i=A_{2i-1}\oplus A_{2i}$，其中三轴对应 克莱因四元群的三个非零元。用同一相位律 $\nu$ 制备 $(A_1,\ldots,A_m)$ 和 $(C_1,\ldots,C_m)$，记两记录律的总变差为 $V_m^\nu$。给定 $0\le D\le1$，要求每个半开圆周区间 $I$ 都满足 $|\nu(I)-|I||\le D$。记 $W=\sup_\nu V_m^\nu$，并以 $L,U$ 分别记粗记录至少一次相邻重复的概率下确界和上确界。均匀相位下该概率为 $H=1-(1-r^2)^{n+1}$。

## 精确有限界

::: {.theorem #thm-ou-native-axis-repeat-extrema title="共同原生轴相位的有限重复极值" status="written-proof" proof="pf-ou-native-axis-repeat-extrema" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4795"}
在每个初始格中取所有由 $RS,SR,SS$ 组成、长度为 $n$ 块的前缀。在每个前缀内取相对长度 $1-r^2$ 的末段。将这些末段按圆周顺序记为 $I_i$，长度为 $l_i$，到下一段的间隙长为 $g_i$，包括跨越零点的间隙。记 $x_+=\max(x,0)$。则
$$
 L=\sum_i(g_i-D)_+,\qquad
 U=1-\sum_i(l_i-D)_+
 =1-6\sum_{j=0}^n {n\choose j}2^j
 \left(\frac{(1-r^2)r^j s^{2n-j}}6-D\right)_+ .
$$
两个端点都由绝对连续相位律达到。任一允许的 $\nu$ 下，重复概率介于 $L,U$ 之间且不超过 $V_m^\nu$，所以 $W\ge U$。 使重复概率能够为零的最小差异度预算为 $r^2\sum_{i=0}^n(rs)^i/6$。
:::

::: {.proof #pf-ou-native-axis-repeat-extrema}
从轴对 $(a,b)$ 开始一块，令 $z=a\oplus b$。依次取 $RR,RS,SR,SS$ 时，新轴对为 $(a,b),(a,z),(z,b),(z,a)$，乘积为 $z,b,a,b$。因此只有 $RR$ 使粗轴重复。均匀相位下 $n+1$ 块使用互不重叠的独立决策，给出 $H$。若前 $n$ 块均无重复，末块后三个子格正好合成 $I_i$。右端点之后的前缀要么已有重复，要么以末块 $RR$ 开始。跨初始格及跨零点时同理。因此 $I_i$ 是最大无重复区间，间隙正是最大重复区间。前缀中有 $j$ 次回返的无重复区间共 $6{n\choose j}2^j$ 个。

沿用[圆周区间的质量估计](https://github.com/the-omega-institute/trureturing-experiments/blob/2ba228875a8b5ecd17f3e1a711a8d6dca0d2ef1b/experiments/ch39-omega-research/replay/native-axis-order/phase-word-horizon.md)。对于由正间隙隔开的最大半开区间之并，最小质量为各段长度 $p$ 对应的 $(p-D)_+$ 之和。下界来自逐段估计。为取等，从每段均匀移走 $\min(D,p)$，均匀补入紧接着的间隙。从第一段开始，累积质量与长度之差始终在 $[-D,0]$ 内，每个间隙结束时回到零。任一圆周区间的误差就是两端累积差之差。分别对重复集与其补集应用此构造，得到两个公式。细记录中这一事件概率为零，故两条记录的事件概率差就是粗记录的重复概率。

间隙长度也有简短公式。令 $q_0=rs$、$F_h=\sum_{i=0}^h q_0^i$。跨初始格边界的六个间隙长 $r^2 F_n/6$。对每个 $0\le t<n$、$0\le j\le t$ 和列表 $(rs,s^2)$ 中的每个 $w$，其余间隙的长度和重数为
$$
 g(t,j,w)=\frac{r^2}{6} r^j s^{2t-j}w F_{n-t-1},
 \qquad 6\binom tj2^j .
$$
列表两项相等时仍分别计数。给定一个无重复前缀，再读 $h$ 个前缀块和最后一块，开头的间隙相对长度为 $r^2 F_h$。当 $h=0$ 时它是 $RR$ 子格。当 $h>0$ 时，它由 $RR$ 子格和 $RS$ 内开头的间隙组成，递推式为 $r^2+rs\,r^2 F_{h-1}$。一直切换即可使最后一个无重复区间抵达父格右端点。因此初始格内每个间隙都由 $t$ 个无重复块组成的公共前缀以及从前一个无重复子格转入 $SR$ 或 $SS$ 的分叉确定。这就给出全部间隙。特别地，
$$
 L=0\quad\Longleftrightarrow\quad D\ge \frac{r^2}{6}F_n .
$$
最大间隙出现在初始格边界，因为其他间隙中乘在 $F_{n-t-1}$ 前的各因子都至多为一。
:::

## 回返次数有界的尺度

::: {.theorem #thm-ou-native-axis-full-record-resolution title="一次与两次原生轴记录的整数尺度极值" status="written-proof" proof="pf-ou-native-axis-full-record-resolution" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4796"}
设 $r\downarrow0$、$mr\to\lambda\in(0,\infty)$、$D/r^k\to c\in(0,\infty)$，其中 $k\ge1$ 为固定整数。令 $f=e^{-\lambda}$、$b=e^{-2\lambda}$、$d_j=6c\,\mathbf 1_{\{j=k\}}$。则 $L\to0$、$U\to E$，且
$$
 E=1-\sum_{j=0}^k \frac{(2\lambda)^j}{j!}(b-d_j)_+,
 \qquad \lim W=
 1-\sum_{j=0}^k\frac{\lambda^j}{j!}
 \min\{(f-d_j)_+,2^j(b-d_j)_+\}.
$$
仅用重复事件即可达到完整记录的极限最大值，当且仅当
$$
 \lambda\ge(k-1)\log 2,\qquad
 (f-6c)_+\ge 2^k(b-6c)_+ .
$$
这包括所有 $\lambda\ge k\log 2$。若 $k=1$，还包括所有 $6c\ge b$ 的情形，此时完整记录的最坏极限为 $1-e^{-2\lambda}$。例如 $mr\to1$、$D/r\to c$ 时，最大值趋于 $1-e^{-2}(1+2(1-6e^2c)_+)$，而均匀相位的重复概率趋于零。

进一步，有限间隙决定下端点的首阶行为。$k=1$ 时最终有 $L=0$。$k\ge2$ 时，
$$
 \frac{L}{r}\longrightarrow
 \int_0^\lambda
 \sum_{j=0}^{k-2}\frac{(2x)^j}{j!}
 \big(e^{-2x}-6c\,\mathbf 1_{\{j=k-2\}}\big)_+\,dx .
$$
:::

::: {.proof #pf-ou-native-axis-full-record-resolution}
由 $L\le H\to0$ 得第一项。在 $1-U$ 的和中，$r<1/2$ 时长度随 $j$ 递减，且第 $k+1$ 层长度为 $o(D)$，故超过 $k$ 的各项最终都为零。固定 $j\le k$ 时，长度除以 $r^j$ 趋于 $b/6$，且 $\binom nj r^j\to\lambda^j/j!$。这给出 $E$。

六个边界间隙的贡献为 $O(r^2)$。对每个深度求前缀长度之和，可知 $w=rs$ 的间隙总长至多 $nr^2rs/(1-rs)=O(r^2)$。对 $w=s^2$，若 $j>k-2$，则一致有 $g(t,j,w)=O(r^{k+1})=o(D)$。对其余每个 $j$，在 $0\le t<n$ 上令 $x=tr$，一致有
$$
 6g(t,j,s^2)/r^{j+2}=e^{-2x}+o(1),\qquad
 \binom tj(2r)^j=(2x)^j/j!+o(1)
$$
其中 $t<j$ 时取 $\binom tj=0$。第一个估计使用一致的 $F_h=1+O(r)$ 和 $\log s=-r+O(r^2)$，第二个由固定 $j$ 的下降阶乘展开得到。乘以重数，除以 $r$ 并求和，就得到网格宽度为 $r$、$nr\to\lambda$ 的黎曼和。$k=1$ 的情形由最大间隙判据直接得到。

先证 $W$ 的上界。一减去总变差等于逐条记录取两律较小质量再求和。考虑 $n$ 次决策中有 $j$ 个回返位置、相邻位置至少相隔三位的细记录。其细质量至少为 $(r^j s^{n-j}/6-D)_+$。它还有至少 $2^j$ 个粗记录原像，每个原像的 $2n+2$ 次决策中恰有 $j$ 次回返。

对每个位置 $t$，在长词中二选一，取第 $t$ 块第一位或第 $t+1$ 块第二位回返，其余位置全部切换。任意两个回返既不在同一块也不在相邻块，因此没有粗轴重复。两相邻块合计至多一次回返时，五种可能 $SSSS,RSSS,SRSS,SSRS,SSSR$ 中，只有 $RSSS,SSSR$ 使粗三元组首尾相等。这由前面的轴对表直接算出。因此粗回返位置恰好是指定位置。固定决策后，初始细轴对到初始粗轴对的映射与三轴置换交换，像集非空且在六个不同轴对上置换不变，故映射为双射。初始轴对与回返位置决定整条记录，空选择也成立。[均匀相位比较](https://github.com/the-omega-institute/trureturing-experiments/blob/b3129a201144976bb4c7156e0ded26a6da74418a/experiments/ch39-omega-research/replay/native-axis-order/time-decimation.md)使用同一局部计算。

因此每条这样的记录有粗质量至少 $2^j(r^j s^{2n+2-j}/6-D)_+$。固定 $j$ 时，允许的位置集数渐近于 $n^j/j!$。$j=0,1$ 直接成立，$j\ge2$ 时先选一对距离一或二的位置，再选其余位置，排除的集合数为 $O_j(n^{j-1})$。对这些位置集与六个初始轴对的较小质量求和，得到所述上界。比较每个最小值中的两项即可得到与 $E$ 相等的条件。$j<k$ 时要求 $e^\lambda\ge2^j$，$j=k$ 时要求第二个不等式。

为以同一相位律达到完整记录的界，取充分小的 $r$ 使 $r<1/2$、$n>k$。记
$$
 P_j=r^j s^{n-j}/6,\qquad Q_j=r^j s^{2n-j}/6,\qquad
 q=P_{k+1},\quad d=D-q,\quad h=\min(d,P_k).
$$
其中 $q=o(D)$，故 $d>0$。再记 $\ell=(1-r^2)Q_k$。细记录用深度 $n$ 的划分，每个区间继续细分到最后一个粗块之前的深度 $2n$。无论之前作何选择，每个深度 $2n$ 区间末块中的首个子格 $RR$ 都迫使粗轴重复。以下用累积质量差 $e$ 规定各格质量，使 $e$ 始终在 $[0,D]$ 内，圆周起点和终点都为零。

标记以 $S$ 结束且有 $k$ 次回返的深度 $n$ 区间。其直接前驱以 $R$ 结束且有 $k+1$ 次回返，各个前驱互不相同。在每个前驱与标记区间的交界处令 $e=h$，其余深度 $n$ 边界令 $e=0$。以下把配置到每个子格的质量均匀铺在该子格上。

1. 深度 $n$ 区间若有超过 $k$ 次回返，把全区间的质量放进第一个深度 $2n$ 后代的 $RR$ 子格。若该区间是指定前驱，质量为其长度加 $h$，否则等于长度。该子格从左端点开始，整个区间长度至多 $q$，故 $e$ 至多上升到 $q+h\le D$，随后下降到规定端值。

2. 未标记区间若至多有 $k$ 次回返，对回返少于 $k$ 次的深度 $2n$ 后代保留均匀质量。对恰有 $k$ 次回返的后代，从长度 $\ell$ 的非 $RR$ 段均匀移走 $\min(d,\ell)$，补到自己的 $RR$ 子格。$e$ 从零开始和结束，中途至多为 $d$。若后代超过 $k$ 次回返，其长度至多 $q$，把整个质量放到自己的 $RR$ 子格。

3. 标记区间的最后一个后代新增的决策都是切换，故仍有 $k$ 次回返，之前的后代都超过 $k$ 次。令 $u=\min(h,\ell)$。从最后的非 $RR$ 段之前的部分由左往右移走 $h-u$ 的长度，该部分长 $P_k-\ell\ge h-u$。把之前各后代的剩余质量放入各自的 $RR$ 子格。后代边界的 $e$ 依照移除量递减，在后代之内仍至多为 $h+q\le D$。此前移走的总量至多为 $h-u$，所以 $e$ 非负。如果移除进入最后一个后代，仅用它开头的 $RR$ 子格。保留该子格其余质量，并从末尾非 $RR$ 段均匀移走 $u$。此时 $e$ 回到零，细记录质量为 $P_k-h$。

粗记录的无重复质量只可能来自最多 $k$ 次回返的深度 $2n$ 前缀。第 $j<k$ 层保留均匀质量，第 $k$ 层每个前缀的非 $RR$ 段质量至多 $(\ell-d)_+$，因为 $P_k\ge Q_k\ge\ell$。各前缀最后取 $RS$ 或 $SR$ 的质量合计至多为其均匀质量，因而为 $O(r)$。第一块有回返，或者两次回返处在同一或相邻块的例外，也至多保留均匀的无重复质量。用并集界可知该例外质量至多 $2r+6nr^2$。

其余粗记录的末块为 $SS$，每次回返必在上面对应于某个粗三元组的两个位置之一。第一块第二位已排除，末块第一位为切换。因此有 $j$ 个回返位置的每条粗记录至多有 $2^j$ 个这种原像，因为指定决策后初始轴对唯一。第 $j<k$ 层的重叠至多 $6\binom nj2^jQ_j$。第 $k$ 层重叠至多
$$
 6\binom nk\min\{P_k-h,\,2^k(\ell-d)_+\}+o(1).
$$
这是因为第 $k$ 层以 $R$ 结束的未标记细记录总质量为 $6\binom{n-1}{k-1}P_k=O(r)$，其余标记记录各有质量 $P_k-h$。例外粗质量对重叠的改变量至多为其自身质量。对 $j<k$ 还可用细质量 $6\binom njP_j$ 作上界，逐层取较小值。这些估计收敛到前述逐层最小值之和，证明 $W$ 的反向界。两条时钟读数一直使用同一个相位律。
:::

## 首次重复的尺度

::: {.theorem #thm-ou-native-axis-first-repeat-lower title="首次原生轴重复的下端点" status="written-proof" proof="pf-ou-native-axis-first-repeat-lower" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4797"}
设 $r\downarrow0$、$mr^2\to\lambda\in(0,\infty)$，并且
$$
 \frac{r\log(1/D)}{\log(1/r)}\to a\in[0,\infty]
 \qquad(0<D\le1).
$$
则
$$
 L\longrightarrow 1-\exp(-\min\{\lambda,a/2\}).
$$
若 $a\ge2\lambda$，均匀相位的重复概率成为所有允许相位律的极限下界。若 $a<2\lambda$，最小可能概率严格较低。即使整条记录太长而无法逐格转移，也可以比较这一首次重复事件。
:::

::: {.proof #pf-ou-native-axis-first-repeat-lower}
在均匀相位下无限细分，记首次 $RR$ 的块号为 $J$，故 $\Pr(J=j)=(1-r^2)^{j-1}r^2$。当 $J=j\le n+1$ 时，首次命中区间结束于第 $j$ 块，其长度为 $p=r^{B+2}s^{2(j-1)-B}/6$，其中 $B$ 是之前的回返数。这些区间互不相交，逐区间的质量下界之和为
$$
 M=\mathbb E\left[\mathbf 1_{\{J\le n+1\}}(1-D/p)_+\right].
$$
故 $L\ge M$。若 $j>1$ 且上一块为 $SS$，这个首次命中区间从一个新间隙的左端起始。紧邻其左边的是将上一块替换为 $SR$、余下全部切换所得的无重复词。这些选中的区间因此属于互不相同的最大间隙。给定 $J=j$，之前各块独立服从排除 $RR$ 的条件律，上一块为 $RS$ 或 $SR$ 的概率为 $2r/(1+r)$，所以其余首次命中区间总长度至多 $r^2+2r/(1+r)$。在含有一个选中区间的间隙中，$(g_i-D)_+$ 比 $(p-D)_+$ 至多多 $g_i-p$。其余间隙的贡献至多为其长度。于是 $0\le L-M\le r^2+2r/(1+r)$。

给定 $J=j$，$B$ 服从 $\operatorname{Bin}(j-1,2r/(1+r))$。在 $j\le n+1$ 上一致地，$rB$ 的条件均值与 $2r^2j$ 相差 $O(r)$，方差为 $O(r)$。由于 $-\log s=O(r)$ 且 $j=O(r^{-2})$，切换对 $r\log(1/p)/\log(1/r)$ 的贡献一致为 $O(1/\log(1/r))$。初始轴对与最后两次回返贡献 $o(1)$。切比雪夫不等式给出
$$
 \mathbf 1_{\{J\le n+1\}}
 \left(\frac{r\log(1/p)}{\log(1/r)}-2r^2J\right)\ \longrightarrow\ 0
 \quad\text{依概率}.
$$
几何分布的尾部给出 $r^2J\Rightarrow Z$，其中 $Z$ 是均值一的指数变量。在截断事件上，远离 $2r^2J=a$ 时，$(1-D/p)_+$ 依概率趋近于 $2r^2J<a$ 的指示函数。因为缩放对数有固定正间隔，$D/p$ 就趋于零或无穷。对有限 $a$，极限律连续，边界缩小邻域的极限概率为零，包含 $a=0$。若 $a=\infty$，截断事件上的区间缩放对数依概率有界，该因子依概率趋于一。因子一致有界且 $(n+1)r^2\to\lambda$，故 $M\to\Pr(Z\le\lambda,\,2Z<a)$，$a=\infty$ 时第二项自动满足。由此得到极限。
:::

::: {.theorem #thm-ou-native-axis-first-repeat-upper title="重复概率上端点的正态过渡" status="written-proof" proof="pf-ou-native-axis-first-repeat-upper" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/4798"}
在定理 3 的尺度下，上端点有另一种过渡。令 $\theta=2r/(1+r)$，并记
$$
 \mu=\log\frac{6}{1-r^2}-2n\log s+n\theta\log(s/r),
 \qquad \sigma=\sqrt{n\theta(1-\theta)}\log(s/r).
$$
当 $r$ 充分小时，$\sigma>0$。若 $(\log(1/D)-\mu)/\sigma\to z\in[-\infty,\infty]$，则
$$
 U\longrightarrow 1-e^{-\lambda}\Phi(z),
$$
其中 $\Phi$ 为标准正态分布函数，包含两端点值。特别地，$a<2\lambda$ 时 $U\to1$，$a>2\lambda$ 时 $U\to1-e^{-\lambda}$。在 $a=2\lambda$ 处，仅凭一阶尺度无法确定上端点。
:::

::: {.proof #pf-ou-native-axis-first-repeat-upper}
在均匀相位下以全部 $n+1$ 块均无重复为条件。前 $n$ 块的回返数 $B_0$ 服从 $\operatorname{Bin}(n,\theta)$，因为各块独立地以排除 $RR$ 为条件。相位所在区间的长度为 $(1-r^2)r^{B_0}s^{2n-B_0}/6$。记其倒数的对数为 $I$，均值为 $\mu$，标准差为 $\sigma$。在有限公式中按各区间条件概率加权，得到
$$
 1-U=(1-r^2)^{n+1}\mathbb E\big[(1-\exp(I-\log(1/D)))_+\big].
$$
此处 $n\theta(1-\theta)\sim2\lambda/r\to\infty$。各中心化伯努利项除以计数的标准差后，绝对值一致不超过 $1/\sqrt{n\theta(1-\theta)}$，故满足 Lindeberg 条件。于是 $(I-\mu)/\sigma$ 依分布收敛到标准正态。对任意 $\eta>0$，置 $y=\log(1/D)$，上述期望介于 $(1-e^{-\eta\sigma})\Pr(I\le y-\eta\sigma)$ 与 $\Pr(I<y)$ 之间。由于 $\sigma\to\infty$，先取极限再令 $\eta\downarrow0$，得到 $\Phi(z)$。$z$ 为无穷时由紧性得到同一结论。最后 $r\mu/\log(1/r)\to2\lambda$ 且 $r\sigma/\log(1/r)\to0$，从而得到边界两侧的结论。在等号情形，对任意固定实数 $z$ 取 $D=\exp(-\mu-z\sigma)$，所得 $a$ 相同，上端点极限随 $z$ 改变。
:::

## 所有观测时长共用的首次重复分布

::: {.theorem #thm-ou-native-axis-first-repeat-laws title="原生轴首次重复时间的全部弱极限" status="written-proof" proof="pf-ou-native-axis-first-repeat-laws" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/4799"}
可以让所有观测时长共用一个相位律。沿用 $D$ 随 $r$ 的尺度，记 $A=a/2$，若从未重复则取 $J=\infty$。在 $[0,\infty]$ 上，$r^2J$ 的所有可能弱极限恰为
$$
 \mathbf 1_{\{0\le x<A\}}e^{-x}\,dx+e^{-A}\pi ,
$$
其中 $\pi$ 是 $[A,\infty]$ 上任意概率律。当 $A=\infty$ 时第二项消失。早期分布由差异度确定，剩余质量可以延迟出现、集中在阈值或分散到不同时间。
:::

::: {.proof #pf-ou-native-axis-first-repeat-laws}
对 $0<t<A$，取 $n+1=\lfloor t/r^2\rfloor$。$\Pr_\nu(r^2J\le t)$ 的两个端点都趋于 $1-e^{-t}$。这确定了任意弱极限在 $A$ 以下各连续点的分布值，右连续性给出整个 $[0,A)$ 的公式。剩余质量为 $e^{-A}$。当 $A=\infty$ 时，均匀相位实现唯一极限。

对有限 $A$，令 $b_r=r\log(1/D)/\log(1/r)$、$\epsilon_r=(\log(1/r))^{-1/2}$，取 $N=\lceil (b_r/2+\epsilon_r)/r^2\rceil$。则 $Nr^2\to A$。保持每个 $N$ 块前缀的质量。在这些块都无重复的条件下，回返数 $B$ 服从 $\operatorname{Bin}(N,2r/(1+r))$。前缀长度 $p=r^B s^{2N-B}/6$ 满足 $r\log(1/p)/\log(1/r)\ge rB$。$rB$ 的均值至少为 $b_r+2\epsilon_r-O(r)$，方差为 $O(r)$。由切比雪夫不等式，$p>D$ 的条件概率趋于零。

将 $D$ 替换为 $D/2$ 仍有同样的集中估计，因为缩放对数阈值只增加 $r\log 2/\log(1/r)=o(\epsilon_r)$。在每个 $p\le D/2$ 的无重复前缀内，按 $\pi$ 抽取 $Y$。若 $Y$ 有限，规定首次重复在第
$$
 \max\{N+1,\lceil Y/r^2\rceil\}
$$
块。此前一直切换，该块取 $RR$，在所得区间内均匀分配质量。若 $Y=\infty$，用 $1/r$ 代替 $Y$ 执行同一规则。其余前缀保持均匀。这给出一个绝对连续相位律。每个前缀边界的累积质量差都是零。在改变过的前缀内，其绝对值至多为前缀长度，故整体值域在 $[-D/2,D/2]$ 中，跨不同前缀的区间也满足所需差异度。

截至第 $N$ 块已有重复的质量保持不变。由几何尾概率及 $Nr^2\to A$，这一部分在极限中给出限制在 $[0,A)$ 上的指数律。无重复质量趋于 $e^{-A}$，其中未改变的部分趋于零。对每个有限 $Y\ge A$，指定的缩放时间趋于 $Y$，对 $Y=\infty$ 则发散。用有界连续函数检验并应用支配收敛定理，即得充分性。
:::

对于按解析重数计入的素数 2 相位样本，使用[冻结经典 RH 与圆周区间估计](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks)。在首次重复结论中代入 $D=C/\log T$。若 $r_T\log\log T/\log(1/r_T)\to a$ 且 $m_T r_T^2\to\lambda>0$，经验重复概率的下极限至少为 $1-\exp(-\min\{\lambda,a/2\})$，经验完整记录距离同样满足该下界。若 $a>2\lambda$，由两个端点界可知经验重复概率收敛到 $1-e^{-\lambda}$。 若 $a=\infty$，整个缩放首次重复时间律收敛到均值一的指数律。极值构造中的取等对象是满足区间差异度约束的抽象相位律。

## 每拍一个霍普夫标量读出首次重复

只用端点即可读出重复事件。沿用[原生门址与有符号乘积](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-axis-order-bit)。给出同一粗轴的两个有序轴对，要么同序，要么逆序。逆序会让跨配对边界的细轴相邻重复，所以相邻相同粗轴必来自同序轴对。两个有符号乘积相等，其积为 $-1$。因此射影记录两拍返回，在有符号旋子上对应到达对跖点。

令 $Q$ 为已知的初始单位旋子，$Q_t$ 为第 $t$ 拍的旋子，$G=\{0,i,j,k\}$ 为单位元记作 $0$ 的射影坐标群。粗时钟的端点标签 $X_t\in G$ 满足 $X_0=0$、$X_t=X_{t-1}\oplus C_t$。细时钟把 $C_t$ 换成 $A_t$。每个非单位元的阶都是二，故第 $t\ge2$ 拍重复增量当且仅当 $X_t=X_{t-2}$。相邻标签互异的任意粗端点路径都可能出现。第一个增量有两个初始有序轴对可选。从任一当前轴对，块表允许三种下一增量。$0<r<1$ 时选定的每个有限词都有正相位长度。

::: {.theorem #thm-ou-native-axis-hopf-scalar-repeat title="首次重复的霍普夫标量读数锐阈值" status="written-proof" proof="pf-ou-native-axis-hopf-scalar-repeat" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 6" request="https://github.com/the-omega-institute/trureturing-requests/issues/4800"}
允许选择单位虚轴 $p$ 作极点，令 $v=Qp\bar Q$。$g\in G$ 对应的端点霍普夫向量 $v_g$ 为 $v$ 及其三个翻转两坐标符号的像。第 $t$ 拍观测者只收到
$$
 y_t=w_t\cdot v_{X_t}+e_t,\qquad |e_t|\le\eta,\qquad \|w_t\|=1.
$$
误差任意且允许取闭区间两端。极点全程固定，通过 $p=\bar Q v Q$ 可选任意 $v$。接收方向可以预先固定，也可由之前报告确定性地决定。目标是判定截至第 $m$ 拍的首次增量重复，也允许回答从未重复。存在使所有路径和所有允许误差均可正确判定的极点与接收策略，精确条件为
$$
 \begin{array}{c|cc}
 &\text{预定接收方向}&\text{按已有报告选择方向}\\ \hline
 m=2&\eta<2/3&\eta<2/3\\
 m\ge3&\eta<1/3&\eta<1/2
 \end{array}
$$
$m\ge3$ 时，充分性构造在两个时钟上都能恢复整个无符号记录。即使只求首次重复时间，也有相同的必要条件。
:::

::: {.proof #pf-ou-native-axis-hopf-scalar-repeat}
$m=2$ 时，事件为 $X_2=0$。取 $v=w_2=(i+j+k)/\sqrt3$，该端点的标量为 $1$，其余三个为 $-1/3$。当 $\eta<2/3$，阈值 $1/3$ 可分两类。为证必要性，设 $\eta\ge2/3$。第一拍的三个可能端点的标量在 $[-1,1]$ 内，故其中两个不同端点 $a,b$ 的标量距离至多为 $1$。取这两个读数的中点作为第一份报告。它对两者都合法，即使采用自适应策略也已确定 $w_2$。记 $\alpha_i,\alpha_j,\alpha_k$ 为 $v,w_2$ 对应坐标的乘积。其余三个端点的读数与端点 $0$ 的读数之差，是这些乘积的两两和的两倍。由三角不等式和柯西–施瓦茨不等式，两两和的绝对值之和至多为 $2\sum|\alpha_g|\le2$。因此某个非零端点 $c$ 与端点 $0$ 的标量距离至多为 $4/3$。取 $x\in\{a,b\}$ 且 $x\ne c$。路径 $(0,x,0)$ 和 $(0,x,c)$ 均合法，能给出已选的第一份报告。第二拍也可给出共同中点报告。只有第一条路径发生重复。

固定方向且 $m\ge3$ 时，每拍取 $v=w_t=(\sqrt2\,i+j)/\sqrt3$。四个值为 $1,1/3,-1/3,-1$。$\eta$ 严格小于 $1/3$ 时选最近值即可。为证必要性，第三拍的四个标量位于 $[-1,1]$，故有两个不同端点 $x,y$ 的距离至多 $2/3$。取其中非零者为 $x$，再取 $u\notin\{0,x,y\}$，四个标签中总能选到。两条路径
$$
 (0,x,u,x),\qquad (0,x,u,y)
$$
前两拍报告相同，若 $\eta\ge1/3$，第三拍允许相同中点报告。仅第一条在第三拍重复。若还需更多拍，取 $\{x,y,u\}$ 以外的同一下一端点，此后每拍避开最近两个端点而继续共用路径，不再产生重复。于是整个观测时长的报告一致。

自适应接收取 $v=(i+j)/\sqrt2$。四个像组成两对正交的对跖点。给定上一端点，三个可能的下一端点包含一个对跖对及一个与之垂直的向量。沿对跖对的轴接收，读数为 $-1,0,1$。从已知起点递推，当 $\eta<1/2$ 即能解码。反之，三个可能的第一端点其标量在 $[-1,1]$ 内，故存在距离至多 $1$ 的不同端点 $x,y$。给出共同中点报告。取与 $0,x,y$ 不同的 $u$，则两条路径
$$
 (0,x,u,x),\qquad (0,y,u,x)
$$
从第二拍起有相同端点。它们之后可给相同的报告，因而自适应选择也相同。第一条在第三拍重复，第二条不重复。它们可以共用后续路径而不再重复。这就证明严格的上限。
:::

这些构造逐条路径成立。低于相应门槛，上述重复概率和极限律直接适用于带噪标量读数，无须增加相位误差。若 $0<r\le1/2$ 且有限相位样本的区间差异度严格小于 $r^2s^2/6$，三拍决策的不可行例也可转移到该样本。事实上，各三拍反例的第一、第二增量不同。选择使全切换延续给出这两个增量的初始轴对。在初始 $SS$ 之后的轴对上续以 $SS,SR,RR$ 之一，即实现任意第三增量，分别使用零次、一次或两次回返。区间长至少为 $r^2s^2/6$，因此各反例区间都含样本。两拍反例使用 $SS$ 和 $RR$，选择使备选端点对应 $SS$ 的初始朝向。当差异度严格小于 $r^2/6$ 时两词都出现。对于计解析重数的素数 2 相位样本，若 $r_T\downarrow0$ 且 $r_T^2\log T\to\infty$，这些条件最终成立。这些有限样本反例适用于在指定拍数时作出的决定。若解码者知道实际样本的精确支撑，之后的报告可能给出更多信息。
