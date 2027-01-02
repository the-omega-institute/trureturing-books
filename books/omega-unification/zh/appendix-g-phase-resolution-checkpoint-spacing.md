# 固定相干切点安排的尖锐相位分辨率 {#sec-ou-checkpoint-spacing-phase-resolution}

相干旋子切点的位置决定有见证联合时钟回放所需的相位分辨率。两种安排即使有相同数量的长间隔，也可能需要回返概率的不同幂次。差别由能够在一个切点间隔中做两次换序并抵消符号的位置之间的距离决定。

沿用[相干切点模型及其书面证明](https://github.com/the-omega-institute/trureturing-books/blob/74ac07c2b5a5e5d784b0f6722de186c5075e56c4/books/omega-unification/zh/appendix-g-spin-checkpoint-resolution.md#thm-ou-coherent-clock-checkpoint-resolution)。比较前 $m$ 个逐拍轴与用 $2m$ 个细轴配对所得的 $m$ 个射影粗轴。记 $n=m-2$、$L=2m-2$，固定分母素数数目 $p\ge2$，置 $k=p-1$。设 $r\to0$ 且 $nr\to\lambda\in(0,\infty)$。切点允许随 $m$ 变化，但独立于相位选定。各切点的带符号读数相干。有见证回放要求用同一固定表分别选择尺度来实现两个射影回放，且存在至多含 $k$ 次回返的合法词，匹配细前缀、全部粗轴标签和全部相干读数。六种初始有序轴对分别对应等长半开相位区间，回返占当前区间的前 $r$ 部分，其余对应切换。

## 切点安排的精确判据

细前缀和配对标签共同确定前 $\lceil m/2\rceil$ 个轴对的双轴次序，称余下轴对为未知。在第 $a$ 个切点间隔中记未知轴对数为 $u_a$，令 $E=\sum_a(u_a-2)_+$。如果三个未知轴对 $q,q+1,q+2$ 同在一个间隔内且 $q+2<m$，就取决策位置 $t=2q-3$。把这些位置按递增次序列为 $t_1,\dots,t_J$。这里 $t$ 对应两决策块 $(x_{q-1},y_{q-1})$ 的第一位置 $x_{q-1}$，因此 $t>n$。设 $t_{J+1}=L+1$。对任意圆周差异度界 $D$，置

$$
\delta=n^kD,
\qquad S_n(\delta)=\sum_{i=1}^J\min\left(\delta,\frac{t_{i+1}-t_i}{n}\right).
$$

::: {.theorem #thm-ou-checkpoint-spacing-phase-resolution title="固定相干切点安排的尖锐相位分辨率" status="written-proof" proof="pf-ou-checkpoint-spacing-phase-resolution" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4836"}

有见证回放的均匀相位最优极限 $F_k=\Pr\{\operatorname{Pois}(2\lambda)\le k\}$ 能普适转移的充要条件是 $\delta+S_n(\delta)\to0$。具体地，该条件下，固定的 $11p-8$ 条规则表对每个允许的相位律序列都有趋于 $F_k$ 的成功率，任一固定表的上极限至多为 $F_k$。若条件不成立，则存在差异度至多为 $D$ 的绝对连续相位律，使显式表的成功率不趋于 $F_k$。空和取零。对实际素数 2 相位，取已有上界 $C/\log T$ 代入 $D$，所得判据为充分条件。

:::

::: {.proof #pf-ou-checkpoint-spacing-phase-resolution}

**标记决策的短窗口上界。**

若 $A_i,A_{i+2}$ 至少有一项位于含 $u_a\ge3$ 个未知轴对的间隔中的未知轴对，就标记决策 $i$，其中 $1\le i\le L$。对未标记位置，固定见证及短间隔的轴序后，其回返位已确定，因为只需比较两根轴是否相同。按前引相干切点定理的相干奇偶约束和相邻轴约束，每个见证在全部短间隔中合计至多有 $2^k$ 种选法。见证总数为 $O(n^k)$。因此把标记位都改为切换后，每个见证及其短间隔选法给出一条参考决策序列。

沿用[联合回放的停止分类](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/zh/appendix-g-joint-clock-replay.md#pf-ou-joint-clock-resolution)。至多有 $k$ 次回返的词，以上述均匀二项累积概率加 $O(n^kD)$ 为上界。在回返更多的词中，前 $p=k+1$ 次回返可能含略去位置，或两次发生在同一块或相邻块。此类可用 $O(n^k)$ 个停止区间覆盖，每个的均匀质量至多为 $r^p/6$。若前 $p$ 次回返相隔，检查第 $p$ 次回返所在块的余段及后一个块，必要时到时长末端为止。若没有额外回返，由停止的粗回放及其有界逆像解码，得到第二组 $O(n^k)$ 个覆盖区间，每个的均匀质量亦至多为 $r^p/6$。对剩下一类，在所查的至多三个决策中的额外回返处停止。此时已有 $p+1$ 次回返。若没有一处被标记，则它的前缀直至第 $p+1$ 次回返都和一条参考序列一致。因此又有至多 $O(n^k)$ 个停止区间，每个的均匀质量至多为 $r^{p+1}/6$。

现用 $B$ 个决策窗口覆盖所有标记位置。每个窗口是连续的决策位置集，总宽度记作 $W$。对剩余的有标记回返的一类，选一个在额外回返停止时或之前含有标记回返的窗口，记其首位置为 $b$。若 $b$ 之前至多有 $k$ 次回返，则计入六种初始轴对，共有 $O(n^k)$ 个可能前缀。若已经有 $p$ 次回返，则第 $p$ 次必在 $b$ 之前的最后三个位置之一，因为额外回返在窗口中且与前一次相距至多三个位置。这仍只给出 $O(n^k)$ 个前缀。由于选定窗口中含停止时或之前的标记回返，$b$ 前不可能已经有 $p+1$ 次回返。在任一这种前缀内，窗口中至少发生一次回返是一个区间。其补集是窗口划分中的末端全切换区间。因此每个窗口额外产生 $O(n^kD)$ 的质量误差，而均匀相位下各窗口事件的总质量至多为并合界 $Wr$。计入其他类，超出均匀二项累计下尾的量至多为

$$
O\big(n^{-1}+\delta+Wr+B\delta\big).
$$

选择窗口时，除了末间隔恰含三个未知轴对带来的有界数目标记外，每个标记位置与某个 $t_i$ 相距至多七。确实，轴对 $j$ 参与的比较位置介于 $2j-3$ 与 $2j$ 之间，其中只计有效位置。长间隔中的三对连续未知轴对的起点，从第一个未知轴对一直到倒数第三个。若末间隔的最后一个三对组合终止于 $m$ 并被删去，只要该间隔有多于三个未知轴对，每个未知轴对离某个仍保留的起点就不超过三对。恰有三个的例外标记放在一个宽度有界的窗口即可。并且 $E-J$ 为零或一。

若 $\delta\ge1/n$，把相继相距不超过 $n\delta$ 的 $t_i$ 归并为一组。每组使用一个窗口，覆盖首末位置，并向两侧各扩七个位置后截到 $[1,L]$ 内。需要时补上例外窗口。组内每个间距以实际长度除以 $n$ 计入 $S_n$，组间每个间距贡献 $\delta$。每个窗口扩展的代价为 $O(1/n)$，所以 $W/n+B\delta=O(\delta+S_n(\delta))$。若 $\delta<1/n$，合格位置之间及到 $L+1$ 的每个间距都大于 $n\delta$，所以 $S_n=J\delta$。在这种情况下，[任意切点安排的标记位置上界](https://github.com/the-omega-institute/trureturing-books/blob/74ac07c2b5a5e5d784b0f6722de186c5075e56c4/books/omega-unification/zh/appendix-g-spin-checkpoint-resolution.md#thm-ou-coherent-clock-checkpoint-resolution)在 $n^k(1+E)D=(1+E)\delta\to0$ 时给出趋零的超出量。这证明了所述上极限。至多有 $k$ 次回返的合格词自身就是见证，在 $\delta\to0$ 时其允许质量趋于 $F_k$，故固定表达到该极限。

**转移区间质量的匹配下界。**

若 $\delta$ 不趋零，应用[临界差异度定理](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/zh/appendix-g-joint-clock-replay.md#thm-ou-joint-clock-critical)。在一个子序列上，允许差异度至少为 $\rho r^k$，其中 $\rho>0$。该定理在这个较小的界下构造绝对连续相位律，使射影回放的上极限严格低于 $F_k$。有见证回放事件包含于射影回放事件。

若在某个子序列上 $S_n(\delta)$ 有正下界，固定一种初始轴对，并在前 $\lfloor n/2\rfloor$ 个细决策中选 $k$ 个早回返，位置只取隔一块的完整转移块的第一位置。共有 $\Theta(n^k)$ 种选择，在第 $k$ 次回返停止所得前缀两两不交。全切换续段是显式表的合格见证。在一种这样的前缀内，记 $I_t$ 为后来第一次回返发生在位置 $t$、其后续段任意的区间。按 $t$ 递增，这些区间连续相接，直到末端的全切换区间。每个区间的均匀质量为 $r^{k+1}(1-r)^{t-k-1}/6$，对整个时长统一有下界 $c n^{-(k+1)}$，其中 $c>0$。

对各 $t_i$，相干切点定理中的双 $RSSR$ 替换给出 $I_{t_i}$ 中、含 $k+4$ 次回返的有见证区间 $U_i$，它与合格见证的观察完全相同。供质量集合 $V_i=\bigcup_{t_i<t<t_{i+1}} I_t$ 在 $U_i$ 之后。相继的合格位置至少相隔二，且由合格性，$L+1-t_J\ge2$。所以 $|V_i|\ge c'(t_{i+1}-t_i)n^{-(k+1)}$，其中 $c'>0$。从 $V_i$ 向 $U_i$ 转移 $\min(D,|V_i|)$ 单位质量，在两集合中各施以常密度增减。所得密度非负，所有接收与供给的成对区段有序且不交。相对均匀的累计差异始终在 $[0,D]$ 内，并在各区段末端恢复为零，故圆周差异度至多为 $D$。

低回返区间的质量均不变。有见证的接收区间互异，各获得至少 $c''n^{-k}\min(\delta,(t_{i+1}-t_i)/n)$ 的质量，其中 $c''>0$。对 $\Theta(n^k)$ 个早前缀求和，在原有合格低回返质量之上至少新增 $S_n(\delta)$ 乘一个正常数。后者原有质量趋于 $F_k$，所以成功率沿所取子序列的上极限严格超过 $F_k$。两种反例在其余时长均可取均匀律。

**相同超出量下的不同间距。**

令 $E\asymp n^\alpha$，其中 $0<\alpha<1$。在未知尾段内部放置 $E$ 个三对间隔，其余用一对或两对的间隔填齐。若这些三对间隔集中相邻，$S_n$ 除最后一项外的总量为 $O(E/n)$，所以尖锐条件是 $\delta\to0$，即 $D=o(r^{p-1})$。若同样的三对间隔均匀分散，间距为 $n/E$ 的数量级并有同量级的右端余量，则 $S_n$ 的上下界分别为 $E\min(\delta,1/E)$ 乘正常数。尖锐条件是 $D=o(r^{p-1+\alpha})$。这给出了超出量相同、差异度幂次不同的两个固定切点安排。

:::
