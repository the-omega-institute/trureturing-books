# 联合正交时钟回放的相干切点预算 {#sec-ou-checkpoint-query-budget}

只知道相位律的区间差异度上界时，需要读取多少次相干提升，才能保留均匀相位的回放成功率？我们给出固定排程的最小间距代价，以及同一预算下适用于自适应查询和独立随机化的尖锐渐近判据。下界用同一个相位律预先把质量移到成对变号的词上。只要预算不足，每一种查询策略都必然漏掉足够多的这类变号。

## 观测模型与主结论

沿用[联合回放模型](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/zh/appendix-g-joint-clock-replay.md#sec-ou-joint-clock-replay)和[相干提升的观测定义](https://github.com/the-omega-institute/trureturing-books/blob/74ac07c2b5a5e5d784b0f6722de186c5075e56c4/books/omega-unification/zh/appendix-g-spin-checkpoint-resolution.md#sec-ou-coherent-clock-checkpoints)。相位先在六个等长半开区间中选取有序初始轴对。之后每次决策把当前区间最前的比例 $r$ 分给回返 $R$，剩余比例 $1-r$ 分给切换 $S$。从 $2m$ 个细轴中给定前 $m$ 个细轴及全部 $m$ 个无符号配对标签。令 $n=m-2$、$L=2m-2$，固定分母素数预算 $p\ge2$ 并令 $k=p-1$。两个射影记录使用同一张固定规则表，各自可以选择不同的整数输入倍数。设 $a=\lceil m/2\rceil$。给定记录含有第 $1,\ldots,a$ 对的各首轴，因此确定这些配对的顺序。初始提升 $Q_0$ 已知，查询位置 $j$ 即读取 $Q_j$。

策略在查询前得到两个给定记录。每次查询的位置及何时停止由给定记录、先前查询的回答以及可选的私有随机种子决定，种子与相位独立。策略只接收这些输入。每个输入和种子至多读取 $K=K_m\ge1$ 个不同的正位置，其中包括 $m$。重复查询可沿用上次读数。查询顺序任意。若两个射影记录均可回放，且存在一个至多有 $k$ 次回返的合法词，在同一种子下产生相同的给定记录和完整查询过程，则输入可获认证。随机策略的成功率对相位和种子取平均。

::: {.theorem #thm-ou-checkpoint-query-budget title="联合正交时钟回放的相干切点预算" status="written-proof" proof="pf-ou-checkpoint-query-budget" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4837"}

令 $N=m-1-a=\lfloor m/2\rfloor-1$ 为保留的未知配对 $a+1,\ldots,m-1$ 的数目。设 $J_*=(N-2K)_+$、$\delta=n^kD$，其中 $D$ 是圆周区间差异度的上界。假定 $r\to0$ 且 $nr\to\lambda\in(0,\infty)$。均匀相位下，最优认证概率的极限为 $F_k=\Pr\{\operatorname{Pois}(2\lambda)\le k\}$。存在预算为 $K$ 的策略和一张固定规则表，对每个差异度至多为 $D$ 的相位律序列都达到 $F_k$，当且仅当

$$
\delta+J_*\min(\delta,1/n)\longrightarrow0.
$$

一套固定排程配合已知的 $11p-8$ 条规则即可达到该极限。在同一排程下，每张固定规则表的概率上极限至多为 $F_k$。在有限的 $m\ge3$ 下，[固定排程定理](https://github.com/the-omega-institute/trureturing-books/blob/0499f1ca61d7c9d46164d274e1f818983859bab7/books/omega-unification/zh/appendix-g-phase-resolution-checkpoint-spacing.md#thm-ou-checkpoint-spacing-phase-resolution)中的最小间距代价为

$$
S_n^{\min}(\delta)=
\begin{cases}
0,&J_*=0,\\
(J_*-1)\min(\delta,2/n)+\min(\delta,8/n),&J_*>0.
\end{cases}
$$

当 $J_*=o(n)$ 时，判据化为 $D=o(r^k)$。沿 $J_*=\Omega(n)$ 的子序列，它化为 $D=o(r^{k+1})$。对于按解析重数计数的实际零点，由[冻结经典 RH 所用的相位估计](https://github.com/the-omega-institute/trureturing-books/blob/0499f1ca61d7c9d46164d274e1f818983859bab7/books/omega-unification/zh/ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks)可取素数 $2$ 相位的差异度上界 $D=C/\log T$。代入这个固定正数 $C$ 给出实际样本的充分条件

$$
\frac{n^k}{\log T}+\frac{J_*}{n}\min\!\left(1,\frac{n^{k+1}}{\log T}\right)\longrightarrow0.
$$

:::

::: {.proof #pf-ou-checkpoint-query-budget}

**固定排程达到预算界。**

在位置 $0$ 后依次排列正切点。把相邻切点之间左开右闭的各间隔与保留的未知配对相交，所得间隔大小记为 $v_1,\ldots,v_b$，其中 $b\le K$。若 $q,q+1,q+2$ 都在同一保留间隔内，则 $q$ 是一个合格起点，对应细决策位置 $t=2q-3$。保留尾段排除了第 $m$ 对，因此恰好满足固定排程定理中的 $q+2<m$。合格位置的数目满足

$$
J=\sum_{j=1}^b(v_j-2)_+\ge (N-2K)_+.
$$

相邻合格位置至少相距 $2$。若 $J>0$，最后一个合格起点至多为 $m-3$，所以 $L+1-t_J\ge8$。这逐项给出间距和的下界。当 $N\le2K$ 时，每段放至多两对保留配对，最后一段止于 $m$。若 $N=0$，只读 $m$ 即可。当 $N>2K$ 时，前 $K-1$ 段各放两对保留配对，其余全部放入止于 $m$ 的末段。此时 $J_*$ 个合格起点在保留尾段末端连续排列，细决策位置的间距为 $2$，最后一个位置到 $L+1$ 的距离为 $8$。这达到最小值，并覆盖空和及仅有一个起点的情形。最小值介于 $J_*\min(\delta,1/n)$ 和 $8J_*\min(\delta,1/n)$ 之间。应用固定排程定理即得充分性，以及同一排程下对其他固定规则表的上界。

**对自适应和随机查询都适用的同一相位律。**

在均匀相位下，每个至多有 $k$ 次回返的良好词都能由显式规则表回放，并可在任意策略下以自身作为见证。依联合回放定理，良好词避开两个被省略位置的回返，且任一块或任意相邻两块中至多出现一次回返。对任何固定规则表，回返次数多于 $k$ 且能联合回放的词，其均匀相位总质量为 $O(n^{-1})$。坏词的质量为 $O(r+mr^2)=O(n^{-1})$。在良好输入上，修复后的粗词与细词的回返数相等。均匀相位下，修复词的初始轴对均匀，并与参数为 $2r-r^2$ 的独立伯努利决策相独立。规则表能回放的合法粗词至多有 $O(n^k)$ 种，多于 $k$ 次回返的每个粗词概率至多为 $O(r^{k+1})$。所以任意策略的认证概率至多为二项分布到 $k$ 的累计概率加 $O(n^{-1})$。结合良好词的自证性，即得均匀相位的最优极限。

若 $\delta$ 不趋于零，则可取子序列和固定 $\rho>0$，使允许的差异度大于 $\rho r^k$。[临界差异度下的共同不利相位律](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/zh/appendix-g-joint-clock-replay.md#thm-ou-joint-clock-critical)使每张固定规则表的回放上极限在该子序列上严格低于 $F_k$。认证要求射影回放，因此这一损失适用于每种策略。

现设 $\delta\to0$，并且 $J_*\min(\delta,1/n)$ 在某个子序列上有正下界。固定一个有序初始轴对。在前 $\lfloor n/2\rfloor$ 次决策内，每隔一个完整块取各块的首决策作为候选，从这些候选中选 $k$ 个回返。每种选择都令最后一次回返之前其余决策为切换，由此得到 $\Theta(n^k)$ 个互不相交的早期停止前缀。每个前缀接上全切换续段得到一个恰有 $k$ 次回返的良好词 $w$。其区间长度 $\ell_k=r^k(1-r)^{L-k}/6$ 至少为正常数倍的 $n^{-k}$。

对每个前缀及每个满足 $a<q\le m-3$ 的 $q$，把转移块 $q-1,q$ 中的全切换改为 $RSSR$，在转移块 $q+1,q+2$ 中也做同一替换。由[两块变号计算](https://github.com/the-omega-institute/trureturing-books/blob/74ac07c2b5a5e5d784b0f6722de186c5075e56c4/books/omega-unification/zh/appendix-g-spin-checkpoint-resolution.md#pf-ou-coherent-clock-checkpoint-resolution)，两次替换恰好反转第 $q$ 和 $q+2$ 对的轴序，其余各对保持不变。首个改动决策 $2q-3$ 在可见细前缀以后。修改词保留两个给定记录，且其相干提升恰在位置 $q,q+1$ 相差一个中心负号。令其相位区间为 $U_q$，位于早期前缀之后首次在 $2q-3$ 回返的停止区间内。在同一停止区间内，令 $V_q$ 为末端全切换续段，其长度为 $\ell_{k+1}=r^{k+1}(1-r)^{L-k-1}/6$。两词首次发生不同的续段决策时，接受词回返，供给词切换，因此 $U_q$ 位于 $V_q$ 之前。

在每个这样的停止区间内，从 $V_q$ 向 $U_q$ 移动 $d=\min(D,\ell_{k+1})$ 的均匀质量，在两个区间内分别作常密度调整。不同早期前缀或不同首次晚回返位置的停止区间互不相交。相对于均匀长度的累计质量差一直落在 $[0,d]$ 内，并在每个停止区间的末端归零。区间质量差等于两个端点的累计差值之差，因此圆周区间差异度至多为 $D$，跨原点的区间也一样。所得密度非负且积分为一。至多有 $k$ 次回返的词的质量始终不变。这个绝对连续相位律的构造独立于规则表、策略及种子。

固定种子，在 $w$ 上运行策略，将实际查询位置排序。由计数不等式，保留间隔内至少有 $J_*$ 个合格起点。对每个这样的 $q$，策略都未查询 $q,q+1$。按查询次序归纳可知，修改词产生相同的完整查询过程。两者的给定记录相同，相同的先前回答选出相同的下一个位置，而该位置的回答相同。停止决定因此也相同。若给定规则表能回放 $w$，则对应的 $U_q$ 全部由 $w$ 见证而获认证。每个种子均可对同一个相位律作此论证。

能普遍转移 $F_k$ 的规则表在均匀相位下也必须达到 $F_k$。由于少回返的可回放词均能自证，且均匀相位下多于 $k$ 次回返的回放质量为 $O(n^{-1})$，少回返的可回放质量趋于 $F_k$。少回返词的漏失质量因而趋于零。根据各 $w$ 的统一区间长度下界，不能回放的 $w$ 只有 $o(n^k)$ 个。其余每个 $w$ 对每个种子至少认证 $J_*$ 个接收区间。在新相位律下，少回返的可回放质量不变。多于 $k$ 次回返的新增认证质量至少为下式的一个正常数倍

$$
n^k J_*\min(D,n^{-(k+1)})=J_*\min(\delta,1/n).
$$

对种子取平均后仍有这个下界。在所取子序列上，概率上极限严格超过 $F_k$。其余尺度取均匀相位，即能构成满足差异度上界而无法转移极限的相位律序列。

:::
